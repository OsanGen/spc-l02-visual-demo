// node qa/loops.cjs [site URL] [chromium|webkit] [seconds] [optional model names...]
// This deliberately decodes the models simultaneously in an isolated, visible
// page. Run verify.cjs separately to check slide playback and navigation.
const assert = require("node:assert/strict");
const playwright = require("playwright");

const models = [
  "cell", "lens", "edge", "footage", "briefing", "lidar", "vibration", "notes", "defects",
  "drawer", "access", "retention", "deletion", "local", "cloud", "restricted", "ban", "table"
];

async function monitor({name, seconds, duration, fps}) {
  const video = document.createElement("video");
  video.style.cssText = "width:192px;height:128px;object-fit:contain";
  video.muted = video.playsInline = video.loop = true;
  document.body.append(video);
  video.src = "assets/models/" + name + ".mp4";
  const canvas = document.createElement("canvas");
  const w = canvas.width = 120, h = canvas.height = 80;
  const ctx = canvas.getContext("2d", {willReadFrequently:true});
  const errors = new Set();
  const check = (ok, problem) => { if (!ok) errors.add(problem); };
  let previous, lastSample = -1e6, lastTime = 0, lastChange = 0, lastFrame = 0;
  let frames = 0, wraps = 0, samples = 0, moving = 0;
  let worstGap = 0, worstStill = 0, seam = 0, peak = 0;
  await video.play();
  const start = performance.now();
  check(Math.abs(video.duration - duration) < .04, "unexpected film length");
  check(video.videoWidth > 0 && video.videoHeight > 0, "missing dimensions");
  check(!video.audioTracks?.length, "unexpected audio track");
  const bounds = video.getBoundingClientRect();
  check(bounds.right <= innerWidth && bounds.bottom <= innerHeight, "outside viewport");

  // Timestamp progression and decoded pixel changes are independent tests.
  // Sample sparsely during the cycle and at frame resolution across each join.
  function frame(now, {mediaTime}) {
    const elapsed = performance.now() - start;
    worstGap = Math.max(worstGap, elapsed-lastFrame);
    lastFrame = elapsed;
    frames++;
    const wrap = mediaTime < lastTime - duration/2;
    if (wrap) wraps++;
    else check(mediaTime >= lastTime, "unexpected rewind");
    lastTime = mediaTime;
    if (wrap || mediaTime < .18 || mediaTime > duration-.18 || elapsed-lastSample >= 170) {
      ctx.drawImage(video, 0, 0, w, h);
      const pixels = ctx.getImageData(0, 0, w, h).data;
      let delta = 0, lo = 255, hi = 0;
      for (let i = 0; i < pixels.length; i++) {
        if (i % 4 === 3) continue;
        lo = Math.min(lo, pixels[i]);
        hi = Math.max(hi, pixels[i]);
        if (previous) delta += Math.abs(previous[i] - pixels[i]);
      }
      check(hi-lo > 32, "blank frame");
      const mean = delta/(w*h*3);
      if (wrap) seam = Math.max(seam, mean);
      else peak = Math.max(peak, mean);
      worstStill = Math.max(worstStill, elapsed-lastChange);
      if (delta > 48) {
        moving++;
        lastChange = elapsed;
      }
      previous = pixels;
      lastSample = elapsed;
      samples++;
    }
    video.requestVideoFrameCallback(frame);
  }
  video.requestVideoFrameCallback(frame);
  await new Promise(resolve => setTimeout(resolve, seconds*1000));
  const elapsed = (performance.now()-start)/1000;
  const played = wraps*duration + lastTime;
  const drift = Math.abs(played-elapsed);
  worstGap = Math.max(worstGap, elapsed*1000-lastFrame);
  worstStill = Math.max(worstStill, elapsed*1000-lastChange);
  check(!video.error && !video.paused && !video.ended, "playback stopped");
  check(!video.webkitAudioDecodedByteCount, "audio decoded");
  check(wraps >= Math.floor((seconds-.5)/duration), "missed loop");
  check(drift < Math.max(.5, seconds*.01), "playback drift");
  // Chromium can deliver one callback for several decoded frames when a
  // page shows many films. Use its media counters for frame rate and drops.
  // Keep measuring frame callback gaps and pixels independently.
  const quality = video.getVideoPlaybackQuality?.();
  const dropped = quality?.droppedVideoFrames ?? 0;
  const delivered = (quality?.totalVideoFrames ?? frames) - dropped;
  check(delivered >= elapsed*fps*.8, "low decoded frame rate");
  check(!quality || dropped <= quality.totalVideoFrames*.05, "excessive frame drops");
  check(worstGap < 750, "video callbacks stalled");
  check(worstStill < 3000 && moving > 0, "frozen imagery");
  check(seam < 8 && seam < Math.max(1.5, peak*2), "visible seam");
  video.pause();
  return {name,delivered,dropped,callbacks:frames,samples,moving,wraps,drift: +drift.toFixed(3),
    gapMs:Math.round(worstGap),stillMs:Math.round(worstStill),seam:+seam.toFixed(3),
    peak:+peak.toFixed(3),errors:[...errors].join(", ")};
}

async function main() {
  const [, , url="http://127.0.0.1:8014/", engine="chromium", length="300", ...subset] = process.argv;
  const seconds = Number(length), selection = subset.length ? subset : models;
  assert.ok(["chromium","webkit"].includes(engine) && Number.isFinite(seconds) && seconds >= 1);
  assert.ok(selection.every(name => models.includes(name)) && new Set(selection).size === selection.length);
  const browser = await playwright[engine].launch();
  const timeout = setTimeout(() => browser.close(), (seconds+60)*1000);
  try {
    const page = await browser.newPage({viewport:{width:1280,height:800}});
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    const probe = new URL("loops-probe.html",url).href;
    await page.route(probe, route => route.fulfill({contentType:"text/html",
      body:'<!doctype html><style>body { display:grid; grid-template-columns:repeat(6,192px) }</style><body></body>'}));
    await page.goto(probe);
    console.log(engine, seconds + "s", new Date().toISOString(), selection.join(", "));
    const reports = await Promise.all(selection.map(name => page.evaluate(monitor, {
      name, seconds, fps:name === "cell" ? 30 : 24,
      duration:["cell","footage","briefing","table"].includes(name) ? 24 : 16
    })));
    console.table(reports);
    assert.deepEqual(errors, [], "Browser errors");
    assert.deepEqual(reports.filter(report => report.errors), [], "Loop checks failed");
    console.log(engine + " passed " + selection.length + " model loops at " + seconds + "s.");
  } finally {
    clearTimeout(timeout);
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode=1; });
