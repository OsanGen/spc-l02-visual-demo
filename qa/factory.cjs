// node qa/factory.cjs [URL] [chromium|webkit] [seconds on the loop, default 300]
// Use real time. Advancing the JS clock would not exercise the decoder or the seam.
const assert = require("node:assert/strict");
const playwright = require("playwright");

async function observeFactory(page, seconds = 1) {
  await page.waitForFunction(() => {
    const phase = document.querySelector("#lesson-main")?.dataset.factory;
    return phase === "still" || phase === "loop" ||
      (phase === "intro" && document.querySelector(".factory-intro")?.readyState >= 2);
  }, null, { timeout: 20000 });
  return page.evaluate(async seconds => {
    const main = document.querySelector("#lesson-main");
    const intro = main.querySelector(".factory-intro");
    const cycle = main.querySelector(".factory-cycle");
    const sample = main.querySelector(".cover .sample");
    const lane = main.querySelector(".cover .transfer .video");
    const label = document.createRange();
    label.selectNodeContents(lane.nextSibling);
    const gate = main.querySelector(".cover .gate");
    const dots = [...main.querySelectorAll(".cover [data-payload]")];
    function check(condition, reason) {
      if (!condition) throw new Error(reason + " at " + main.dataset.factory + " " +
        [intro, cycle].map(v => v?.currentTime.toFixed(3)).join("/") + "s");
    }
    check(main.dataset.factory === "intro", "Expected the opening shot on fresh load");
    check(gate && dots.length, "Missing transfer indicator");
    for (const video of [intro, cycle]) {
      check(video?.muted && video.playsInline && !video.controls, "Expected a silent inline film without controls");
    }
    check(!intro.loop && cycle.loop, "Only the full factory shot should repeat");
    // Sample decoded pixels too. A moving playback clock can hide a frozen export.
    const canvas = document.createElement("canvas");
    canvas.width = 96;
    canvas.height = 64;
    const ctx = canvas.getContext("2d", {willReadFrequently: true});
    const start = performance.now();
    let nearest = Infinity, farthest = 0, startedAt = Infinity, stoppedAt = 0;
    let frames = 0, wraps = 0, samples = 0, minGap = Infinity, loopStart;
    let previous, lastSample = -Infinity, lastChange = start, lastTime = 0;
    let maxStillMs = 0, joinDelta = 0, wrapDelta = 0, openingTime = 0;
    while (!loopStart || performance.now() - loopStart < seconds * 1000) {
      await new Promise(requestAnimationFrame);
      const now = performance.now();
      const phase = main.dataset.factory;
      check(main.dataset.page === "cover" && ["intro", "loop"].includes(phase), "Unexpected page or state");
      check(now - start < (seconds + 15) * 1000, "Opening did not finish");
      const edge = gate.getBoundingClientRect();
      for (const dot of dots) {
        const rect = dot.getBoundingClientRect();
        check(rect.width && edge.width && rect.right <= edge.left, "Missing or breached gate");
        minGap = Math.min(minGap, edge.left - rect.right);
      }
      if (phase === "intro") {
        if (Number(getComputedStyle(sample).opacity) > 0.05) {
          const r = sample.getBoundingClientRect(), dest = lane.getBoundingClientRect();
          const text = label.getBoundingClientRect();
          check(r.bottom <= text.top || r.right <= text.left || r.left >= text.right, "Thumbnail covers the raw video label");
          const d = Math.hypot(r.x+r.width/2-dest.x-dest.width/2,r.y+r.height/2-dest.y-dest.height/2);
          nearest = Math.min(nearest,d);
          farthest = Math.max(farthest,d);
        }
        const x = dots[0].getBoundingClientRect().x;
        if (intro.currentTime < 4.2) startedAt = Math.min(startedAt,x);
        if (intro.currentTime > 5.8) stoppedAt = Math.max(stoppedAt,x);
      } else {
        check(Number(getComputedStyle(sample).opacity) === 0, "Observation replayed inside loop");
        check(Math.abs(dots[0].getBoundingClientRect().x-stoppedAt) < 1, "Held record moved");
      }
      frames++;
      const video = phase === "intro" ? intro : cycle;
      const join = video === cycle && !loopStart;
      if (join) {
        loopStart = now;
        check(farthest > lane.getBoundingClientRect().width*3 && nearest < farthest*.12,
          "Thumbnail did not reach the video icon");
        check(stoppedAt - startedAt > 20, "Record did not approach the gate");
        check(openingTime > 5.5 && cycle.currentTime < 0.5, "Skipped part of the opening or loop");
        check(Math.abs(intro.duration - 6) < 0.1 && Math.abs(cycle.duration - 24) < 0.1, "Unexpected film lengths");
      }
      if (video === intro) openingTime = video.currentTime;
      if (loopStart) check(video === cycle && intro.paused, "Opening restarted");
      const wrap = video === cycle && !join && lastTime - video.currentTime > cycle.duration / 2;
      if (wrap) wraps++;
      lastTime = video.currentTime;
      if (!join && !wrap && now - lastSample < 100) continue;
      check(!video.error && video.videoWidth && video.getBoundingClientRect().width, "Missing film");
      for (let el = video; el; el = el.parentElement) {
        const style = getComputedStyle(el);
        check(style.visibility === "visible" && Number(style.opacity) > 0, "Hidden film");
      }
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let delta = 0, low = 255, high = 0;
      for (let i = 0; i < pixels.length; i++) {
        if (i % 4 === 3) continue;
        low = Math.min(low, pixels[i]);
        high = Math.max(high, pixels[i]);
        if (previous) delta += Math.abs(pixels[i] - previous[i]);
      }
      check(high - low > 32, "Blank frame");
      maxStillMs = Math.max(maxStillMs, now - lastChange);
      check(maxStillMs < 1000, "No decoded movement for a second");
      if (delta > 48) lastChange = now;
      const mean = delta / (canvas.width * canvas.height * 3);
      if (join || wrap) {
        check(mean < 8, "Visible jump across the cut, mean RGB change " + mean);
        if (join) joinDelta = mean;
        if (wrap) wrapDelta = Math.max(wrapDelta, mean);
      }
      previous = pixels;
      lastSample = now;
      samples++;
    }
    const played = wraps * cycle.duration + cycle.currentTime;
    check(Math.abs(played - seconds) < Math.max(0.5, seconds * 0.01), "Loop playback drift " + played);
    check(!cycle.paused, "Loop stopped");
    return { seconds, frames, samples, minGap, wraps, maxStillMs, joinDelta, wrapDelta };
  }, seconds);
}

async function endurance() {
  const [, , url = "http://127.0.0.1:8014/", engine = "chromium", length = "300"] = process.argv;
  const seconds = Number(length);
  assert.ok(["chromium","webkit"].includes(engine) && Number.isFinite(seconds) && seconds >= 1);
  const browser = await playwright[engine].launch();
  const errors = [];
  const timeout = setTimeout(() => browser.close(), (seconds + 75) * 1000);
  try {
    const page = await browser.newPage({viewport: {width:1280, height:720}});
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await page.goto(url, { waitUntil: "domcontentloaded" });
    const report = await observeFactory(page, seconds);
    assert.deepEqual(errors, [], "Page or console errors");
    console.log(engine + " living factory passed", report);
  } finally {
    clearTimeout(timeout);
    await browser.close();
  }
}

module.exports = { observeFactory };
if (require.main === module) endurance().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
