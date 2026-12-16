// Requires Playwright and the requested browser. The URL may point to a deployed build.
const assert = require("node:assert/strict");
const playwright = require("playwright");
const { observeFactory } = require("./factory.cjs");
const [, , url = "http://127.0.0.1:8014/", engine = "chromium"] = process.argv;
const order = [
  "cover", "agenda", "streams", "raw", "event", "inference", "route", "copies",
  "access", "compare", "proof", "boundary", "record", "defend"
];
const sizes = [[1920, 1080], [1280, 720], [1024, 768], [768, 1024], [390, 844], [320, 640], [844, 390]];
const normal = new Map();
const errors = [];
const slide = ".slide:visible";
// WebKit reports native MP4 range requests as "other".
const isFilm = request => request.resourceType() === "media" ||
  /\.mp4$/.test(new URL(request.url()).pathname);

// Check the meaning in the projected content, without consulting scripts or hidden descriptions.
const evidence = {
  cover: [/factory/i, /zone b/i, /raw video/i, /transfer held/i],
  streams: [/camera/i, /lidar/i, /vibration/i, /notes/i, /defect/i],
  raw: [/zone b/i, /worker|operator|technician/i, /equipment|machin/i, /layout|floor/i],
  event: [/zone b occupied/i, /local/i, /held|hold/i],
  inference: [/07:58/, /08:01/, /07:59/, /08:00/, /shift|pattern|routine/i, /identif|identity|who|person/i],
  route: [/local/i, /recipient|destination/i, /unknown|unresolved|unverified/i],
  copies: [/log/i, /support/i, /backup/i, /possible|might|could/i, /unverif|unknown|unconfirmed/i],
  access: [/access/i, /retention/i, /delet/i],
  compare: [/video|footage/i, /zone b occupied/i, /pattern|routine/i],
  proof: [/prohibited/i, /general external service/i, /continuous/i, /held|hold/i, /evidence|unverified/i],
  boundary: [/edge.only/i, /controlled cloud/i, /restricted/i, /prohibited/i],
  record: [/owner|accountable/i, /unnamed|unassigned|unknown|unconfirmed/i, /open|undecided|unresolved/i, /held|hold/i],
  defend: [/support/i, /delet/i, /decision/i, /risk/i, /safeguard/i, /evidence/i, /slide 16/i]
};

async function openDemo(context) {
  const page = await context.newPage();
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", response => {
    if (response.status() >= 400) errors.push(response.status() + " " + response.url());
  });
  page.on("requestfailed", request => {
    const reason = request.failure().errorText;
    // The media stack can cancel a byte range to seek or abandon a preload.
    if (isFilm(request) && /aborted|cancel(l)?ed/i.test(reason)) return;
    errors.push(request.url() + " " + reason);
  });
  page.on("request", request => {
    const resource = new URL(request.url());
    if (resource.protocol.startsWith("http") && resource.origin !== new URL(url).origin) {
      errors.push("Unexpected remote resource " + resource);
    }
  });
  page.on("popup", () => errors.push("Unexpected popup"));
  page.on("dialog", dialog => { errors.push(dialog.message()); return dialog.dismiss(); });
  return page;
}

async function at(page, id) {
  const index = order.indexOf(id);
  assert.equal(await page.locator("#lesson-main").getAttribute("data-page"), id, "One action should move one stop");
  assert.match(await page.locator("#position").innerText(),
    new RegExp("^\\s*0?" + (index + 1) + "\\s+of\\s+14\\s*$", "i"), id);
  assert.equal(await page.locator("#previous").isDisabled(), index === 0, id);
  assert.equal(await page.locator("#next").isDisabled(), index === order.length - 1, id);
  if (index > 0) {
    assert.equal(await page.locator("#lesson-main").getAttribute("data-factory"), "off", id);
    assert.ok(await page.locator(".cover video, .slide[hidden] video").evaluateAll(videos => videos.every(v => v.paused && !v.getClientRects().length)),
      id + " must hide and pause the factory");
  }
}

// Run in the browser after each resting frame. Check actual text rectangles even in
// a clipped container, where document.scrollWidth alone can miss an invisible line.
function inspectFrame() {
  const shown = el => el.getClientRects().length > 0 && getComputedStyle(el).visibility === "visible";
  const active = [...document.querySelectorAll(".slide")].filter(shown);
  const issues = [];
  if (active.length !== 1) return { issues: ["Visible slides: " + active.length] };
  const current = active[0];
  if (current.closest("[aria-hidden=true], [inert]")) issues.push("Presentation is hidden from assistive technology");
  const heading = current.querySelector("h1,h2,[role=heading]");
  if (!heading?.textContent.trim() || !shown(heading)) issues.push("Missing heading");
  const actions = document.querySelectorAll(
    "a[href],button,input,select,textarea,summary,video[controls],audio[controls],[onclick],[contenteditable=true],[role=button],[role=link],[role=switch],[role=tab],[role=radio],[role=slider],[tabindex]"
  );
  const buttons = [...actions].filter(el => el.matches("button"));
  if (buttons.map(el => el.id).join(",") !== "previous,next") issues.push("Unexpected button set");
  const links = [...actions].filter(el => el.matches("a[href]"));
  const reader = links[0];
  if (links.length !== 1 || reader.id !== "open-notes" || !reader.closest("nav") ||
      reader.innerText.trim() !== "Speaker Notes" || !reader.target || reader.target === "_self" ||
      new URL(reader.href).searchParams.get("slide") !== current.dataset.stop) {
    issues.push("Expected one Speaker Notes link paired to this slide");
  }
  const controls = [...links,...buttons];
  if (controls.some(el => !shown(el) || el.tabIndex < 0 || el.closest("[aria-hidden=true], [inert]"))) {
    issues.push("Unreachable navigation control");
  }
  for (const el of actions) {
    if (controls.includes(el) || (el.matches("[tabindex]") && el.tabIndex < 0 && !el.matches("[onclick]"))) continue;
    issues.push("Stray control " + el.outerHTML.slice(0, 100));
  }
  for (const el of current.querySelectorAll("*")) {
    if (getComputedStyle(el).cursor === "pointer" && shown(el)) issues.push("Clickable-looking artwork " + el.tagName);
  }
  if ([...current.querySelectorAll("video")].some(v => !v.muted || v.controls || !v.playsInline || !v.inert)) issues.push("Unexpected media behavior");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches && (current.querySelector(".exhibit video") || document.getAnimations().some(a => a.playState==="running"))) issues.push("Motion under reduced preference");
  if (current.classList.contains("cover") && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (document.querySelector("#lesson-main").dataset.factory !== "still" ||
        [...document.querySelectorAll("video")].some(v => !v.paused)) issues.push("Playing under reduced motion");
  }
  for (const el of [document.documentElement, document.querySelector("#lesson-main")]) {
    if (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2) issues.push("Overflow in " + (el.id || el.tagName));
  }
  if (scrollX || scrollY || document.querySelector("#lesson-main").scrollTop) issues.push("Page scrolled");
  const boxes = controls.map(b => b.getBoundingClientRect());
  if (boxes.some((b, i) => i && b.left < boxes[i-1].right)) issues.push("Overlapping controls");
  if (boxes.some(b => b.width < 42 || b.height < 42 || b.top < 0 || b.bottom > innerHeight + 1 ||
    b.left < 0 || b.right > innerWidth + 1)) issues.push("Control too small or offscreen");
  const walker = document.createTreeWalker(current, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const el = node.parentElement;
    if (!node.textContent.trim() || !shown(el) || el.closest("svg, .sr, .sr-only, [hidden]")) continue;
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (!rect.width || !rect.height) continue;
      const outside = rect.left < -2 || rect.right > innerWidth + 2 || rect.top < -2 || rect.bottom > innerHeight + 2;
      const obscured = boxes.some(b => rect.left < b.right && rect.right > b.left && rect.bottom > b.top && rect.top < b.bottom);
      if (outside || obscured) issues.push("Text outside stage: " + node.textContent.trim().slice(0, 70));
    }
  }
  const box = el => {
    const { x, y, width, height } = el.getBoundingClientRect();
    return { x, y, width, height };
  };
  const gate = current.querySelector(".gate");
  const signature = [...document.querySelectorAll("header .signature i")];
  if (signature.filter(shown).length !== 4 || new Set(signature.map(i=>getComputedStyle(i).backgroundColor)).size !== 4) {
    issues.push("Missing course signature");
  }
  const pair = current.querySelector(".factory-pair");
  const axis = current.querySelector("[data-time-axis]");
  if (axis) {
    const rail = box(axis);
    const minutes = [...current.querySelectorAll("[data-minute]")];
    if (minutes.map(el => el.dataset.minute).sort().join(",") !== "478,479,481") issues.push("Incorrect time marks");
    for (const marker of minutes) {
      const mark = box(marker);
      const expected = rail.x + rail.width * (Number(marker.dataset.minute) - 470) / 20;
      if (!rail.width || Math.abs(mark.x + mark.width / 2 - expected) > 2) issues.push("Time plot scale at " + marker.dataset.minute);
    }
  }
  return {
    text: current.innerText.replace(/\s+/g, " ").trim(), boxes: controls.map(box),
    chart: Boolean(axis), gate: gate && box(gate), cell: pair && box(pair),
    lanes: [...current.querySelectorAll("[data-lane] .sample")].map(box),
    moving: document.getAnimations().some(a => a.playState === "running" && a.effect.getTiming().duration > 10 &&
      !(a.effect.getTiming().iterations === Infinity && ["optical-reflection","metal-reflection"].includes(a.animationName))),
    issues
  };
}

function aligned(before, after, label) {
  assert.ok(before?.width && after?.width, label + " missing");
  for (const prop of ["x", "y", "width", "height"]) {
    assert.ok(Math.abs(before[prop] - after[prop]) <= 1, label + " moved: " + JSON.stringify({ before, after }));
  }
}

async function rest(page, id, instant = false) {
  await at(page, id);
  const { width, height } = page.viewportSize();
  const label = engine + " " + width + "×" + height + " " + id;
  const frame = await page.evaluate(inspectFrame);
  assert.deepEqual(frame.issues, [], label);
  if (instant) assert.ok(!frame.moving, label + " should be settled immediately");
  for (const claim of evidence[id] || []) assert.match(frame.text, claim, label + " " + frame.text);
  assert.doesNotMatch(frame.text, /zone a\b|you (chose|selected)|tap to|click to/i, label);
  if (id === "inference") assert.ok(frame.chart, label + " needs a time axis");
  if (id === "compare" || id === "proof") assert.equal(frame.lanes.length, 2, label);
  return frame;
}

// Track rendered geometry while the record moves as well as in the final view.
async function settle(page, id) {
  if (id === "cover") return observeFactory(page);
  const sample = await page.evaluate(async id => {
    const start = performance.now();
    let frames = 0, gap = Infinity, idle = 0;
    while (idle < 3) {
      await new Promise(requestAnimationFrame);
      const active = [...document.querySelectorAll(".slide")].find(el => el.getClientRects().length);
      if (["route","copies"].includes(id)) {
        const dot = active?.querySelector("[data-payload]");
        const gate = active?.querySelector(".gate");
        if (dot && gate) {
          const d = dot.getBoundingClientRect(), g = gate.getBoundingClientRect();
          if (d.width && g.width) {
            frames++;
            gap = Math.min(gap, g.left - d.right);
          }
        }
      }
      idle = document.getAnimations().some(a =>
        !["optical-reflection","metal-reflection"].includes(a.animationName) &&
        (a.playState === "running" || a.pending)) ? 0 : idle + 1;
      if (performance.now() - start > 6000) throw new Error("Unsettled animation at " + id);
    }
    return { frames, gap };
  }, id);
  if (["route", "copies"].includes(id)) {
    assert.ok(sample.frames && sample.gap >= 0, id + " payload/gate geometry " + JSON.stringify(sample));
  }
}

async function verifyArt(page) {
  await page.waitForFunction(() => [...document.images].every(image => image.complete));
  const failed = await page.evaluate(() => [...document.images].filter(image => !image.naturalWidth).map(image => image.src));
  assert.deepEqual(failed, [], "Missing artwork");
}

async function walkthrough(context) {
  const page = await openDemo(context);
  const images = [];
  page.on("request", req => {
    if (req.resourceType() === "image" && req.url().startsWith("http")) images.push(req.url());
  });
  await page.goto(url, {waitUntil: "domcontentloaded"});
  await page.locator("#next").waitFor();
  for (const [selector, name] of [["#previous","Previous"], ["#next","Next"]]) {
    assert.equal(await page.getByRole("button", {name, exact: true}).getAttribute("id"), selector.slice(1));
  }
  const buttons = await page.evaluateHandle(() => [...document.querySelectorAll("button")]);
  for (const id of order) {
    if (id !== "cover") await page.click("#next");
    await at(page, id);
    await settle(page, id);
    if (id === "cover") await page.evaluate(() => document.fonts.ready);
    if (id !== "cover") {
      await page.waitForFunction(() => [...document.querySelectorAll(".slide:not([hidden]) [data-model]")].every(host => {
        if (host.dataset.model === "observe") return host.dataset.state === "still";
        const film = host.querySelector("video.showing");
        return host.dataset.state === "loop" && film && film.loop && !film.paused && film.videoWidth && film.currentTime > 0;
      }),null,{timeout:8000});
    }
    const frame = await rest(page, id);
    normal.set(id, frame);
    if (id === "copies") {
      aligned(normal.get("route").gate, frame.gate, "Cutaway gate");
      aligned(normal.get("route").cell, frame.cell, "Cutaway cell");
    }
    if (id === "proof") frame.lanes.forEach((lane, i) => aligned(normal.get("compare").lanes[i], lane, "Payload " + i));
    assert.deepEqual(frame.boxes, normal.get("cover").boxes, "Navigation shifted at " + id);
    assert.ok(await buttons.evaluate(controls => controls.every(el => el.isConnected)), "Buttons replaced at " + id);
    await page.mouse.click(640, 360);
    await at(page, id);
  }
  await verifyArt(page);
  assert.ok(images.length, "No illustrations requested");
  assert.equal(new Set(images).size, images.length, "Repeated image request on cold load");
  await page.keyboard.press("ArrowRight");
  await at(page, "defend");
  for (const id of order.slice(0, -1).reverse()) {
    await page.click("#previous");
    assert.equal((await rest(page, id, true)).text, normal.get(id).text, "Backtrack " + id);
  }
  await page.keyboard.press("ArrowLeft");
  await at(page, "cover");
  await buttons.dispose();
  await page.reload();
  await at(page, "cover");
  await page.close();
}

async function reducedAndTouch(context) {
  const page = await openDemo(context);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    let gate, cell;
    for (const id of order) {
      if (id !== "cover") {
        if (width < 1000) await page.tap("#next");
        else await page.keyboard.press("ArrowRight");
      }
      const frame = await rest(page, id, true);
      if (width === 1280) assert.equal(frame.text, normal.get(id).text, "Reduced motion " + id);
      if (id === "route") { gate = frame.gate; cell = frame.cell; }
      if (id === "copies") {
        aligned(gate, frame.gate, width + " cutaway");
        aligned(cell, frame.cell, width + " cutaway cell");
      }
    }
    await verifyArt(page);
    if (width < 1000) {
      for (const id of order.slice(0,-1).reverse()) {
        await page.tap("#previous");
        await at(page, id);
      }
    }
  }
  await page.close();
}

async function stillFactory(page) {
  await page.waitForFunction(() => document.querySelector("#lesson-main").dataset.factory === "still");
  await page.locator(".cover img").first().waitFor();
  assert.ok(await page.evaluate(() => {
    const img = document.querySelector(".cover img");
    return img.naturalWidth && getComputedStyle(img).opacity !== "0" &&
      [...document.querySelectorAll("video")].every(v => v.paused);
  }), "Expected a visible full factory still with both films stopped");
  assert.equal((await rest(page, "cover", true)).text, normal.get("cover").text);
}

// Neither an interrupted pullback nor a return from another tab should replay the opener.
async function factoryInterruptions(context) {
  const page = await openDemo(context);
  await page.addInitScript(() => {
    window.openings = 0;
    document.addEventListener("play", event => {
      if (event.target.matches(".factory-intro")) window.openings++;
    }, true);
  });
  await page.goto(url, {waitUntil: "domcontentloaded"});
  await page.waitForFunction(() => {
    const video = document.querySelector(".factory-intro");
    return video?.currentTime > 0.35 && video.currentTime < 5 && !video.paused;
  });
  const loop = async () => {
    await page.waitForFunction(() => document.querySelector("#lesson-main").dataset.factory === "loop");
    const time = await page.locator(".factory-cycle").evaluate(v => v.currentTime);
    await page.waitForFunction(time => {
      const video = document.querySelector(".factory-cycle");
      return !video.paused && video.currentTime > time + 0.25;
    }, time);
    assert.equal(await page.evaluate(() => window.openings), 1, "Replayed the opening");
    await rest(page, "cover", true);
  };
  for (const phase of ["intro", "loop"]) {
    assert.equal(await page.locator("#lesson-main").getAttribute("data-factory"), phase);
    await page.click("#next");
    await at(page, "agenda");
    assert.ok(await page.evaluate(phase => {
      const frame = document.querySelector("#transition canvas");
      const film = document.querySelector(phase === "intro" ? ".factory-intro" : ".factory-cycle");
      if (!frame || frame.width !== film.videoWidth || frame.height !== film.videoHeight) return false;
      const pixel = frame.getContext("2d").getImageData(frame.width/2,frame.height/2,1,1).data;
      return pixel[3] === 255 && Math.min(...pixel) < 246;
    },phase), "Agenda must carry a frame of the moving cell");
    await page.click("#previous");
    assert.equal(await page.locator("#transition canvas").count(), 0, "Stale frame after Previous");
    await rest(page, "cover", true);
    await loop();
  }
  for (const [width, height] of [[390,844], [844,390], [1280,720]]) {
    await page.setViewportSize({width, height});
    await loop();
    const onStage = await page.locator(".factory-cycle").boundingBox();
    assert.ok(onStage && onStage.width > 0 && onStage.x >= -1 && onStage.y >= -1 &&
      onStage.x + onStage.width <= width + 1 && onStage.y + onStage.height <= height + 1,
      "Factory outside viewport at " + width);
  }
  // Headless engines don't always change visibility when another tab is raised.
  const visibility = hidden => page.evaluate(hidden => {
    Object.defineProperties(document, {
      hidden: { configurable: true, value: hidden },
      visibilityState: { configurable: true, value: hidden ? "hidden" : "visible" }
    });
    document.dispatchEvent(new Event("visibilitychange"));
  }, hidden);
  await visibility(true);
  assert.ok(await page.locator("video").evaluateAll(videos => videos.every(v => v.paused)), "Playing in a hidden tab");
  await visibility(false);
  await loop();
  await page.emulateMedia({reducedMotion: "reduce"});
  await stillFactory(page);
  await page.emulateMedia({reducedMotion: "no-preference"});
  await loop();
  await page.close();
}

async function unavailableFilm(context) {
  for (const fault of ["invalid film", "blocked autoplay"]) {
    const page = await openDemo(context);
    let badRequests = 0;
    if (fault === "invalid film") {
      await page.route("**/*", route => {
        if (!isFilm(route.request())) return route.continue();
        badRequests++;
        return route.fulfill({ contentType: "video/mp4", body: "invalid mp4" });
      });
    } else {
      await page.addInitScript(() => {
        HTMLMediaElement.prototype.play = function() {
          window.blocked = true;
          return Promise.reject(new DOMException("Playback denied", "NotAllowedError"));
        };
      });
    }
    await page.goto(url);
    await stillFactory(page);
    assert.ok(badRequests || await page.evaluate(() => window.blocked), "Fault not exercised: " + fault);
    await page.click("#next");
    await at(page, "agenda");
    await page.click("#previous");
    await stillFactory(page);
    await page.close();
  }
}

async function interruptions(context) {
  const page = await openDemo(context);
  await page.addInitScript(() => {
    document.startViewTransition = undefined;
    window.open = () => { throw new Error("The presentation cannot require another window"); };
  });
  await page.goto(url);
  const key = name => page.keyboard.press(name);
  await page.focus("#next");
  await key("Enter");
  await at(page, "agenda");
  assert.ok(await page.locator("#next").evaluate(el => el === document.activeElement), "Next lost keyboard focus");
  await key("Space");
  await at(page, "streams");
  await page.keyboard.down("ArrowRight");
  await page.keyboard.down("ArrowRight");
  await page.keyboard.up("ArrowRight");
  await at(page, "raw");
  // Return to a stationary raw frame, start derivation, then cancel it.
  await key("PageUp");
  await key("PageDown");
  await key("PageDown");
  await key("PageUp");
  await key("PageDown");
  assert.ok((await page.evaluate(inspectFrame)).moving, "Derivation must start");
  await key("PageUp");
  await rest(page, "raw", true);
  for (const id of ["event", "inference", "route", "copies", "access"]) {
    await key("ArrowRight");
    await at(page, id);
  }
  await key("ArrowLeft");
  await rest(page, "copies", true);
  await key("ArrowLeft");
  await rest(page, "route", true);
  await key("ArrowRight");
  assert.ok((await page.evaluate(inspectFrame)).moving, "Tray entrance must start");
  await key("ArrowRight");
  await rest(page, "access", true);
  await key("ArrowLeft");
  const frame = await rest(page, "copies", true);
  const background = await context.newPage();
  await background.bringToFront();
  await page.waitForTimeout(3200); // Exceed the longest entrance and catch stale callbacks.
  await page.bringToFront();
  await background.close();
  assert.equal((await rest(page, "copies", true)).text, frame.text);
  await key("ArrowRight");
  await page.setViewportSize({width:1024, height:768});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.waitForFunction(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  // Media and resize events dispatch on the next rendering update.
  await page.evaluate(() => new Promise(requestAnimationFrame));
  await rest(page, "access", true);
  await page.reload();
  await at(page, "cover");
  await page.close();
}

// Fail one decoded image and hold a font request open. Check the controls before load.
async function slowAssets(context) {
  const page = await openDemo(context);
  let image, release, held = 0;
  const pending = new Promise(resolve => { release = resolve; });
  await page.route("**/*", async route => {
    const request = route.request();
    if (request.resourceType() === "font") {
      held++;
      await pending;
    } else if (request.resourceType() === "image" && new URL(request.url()).pathname.endsWith("/models/cell.webp")) {
      image = request.url();
      await route.fulfill({ contentType:"image/webp", body:"invalid webp" });
      return;
    }
    await route.continue();
  });
  try {
    await page.goto(url, {waitUntil:"domcontentloaded"});
    await page.waitForFunction(() => document.getElementById("next") && document.fonts.status === "loading");
    await page.keyboard.press("ArrowRight");
    await at(page, "agenda");
    await page.keyboard.press("ArrowLeft");
    await at(page, "cover");
  } finally {
    release();
  }
  await page.waitForLoadState("load");
  assert.ok(image && held, "Asset faults must actually run");
  await rest(page, "cover", true);
  await page.keyboard.press("ArrowRight");
  await at(page, "agenda");
  const replacement = page.locator(".slide:visible .fallback").first();
  await replacement.waitFor();
  assert.ok((await replacement.textContent()).trim(), "Missing image must have a labeled fallback");
  await page.close();
}

// This independent reference page must work before a presenter is connected.
// Open it separately in the test, never via an action on a slide.
async function instructorReference(context) {
  const notes = await openDemo(context);
  await notes.goto(new URL("speaker-notes.html", url).href);
  assert.deepEqual(await notes.locator("#scripts .stop").evaluateAll(els => els.map(el => el.id)), order);
  assert.equal(await notes.locator("#scripts .cue").count(), order.length);
  assert.equal(await notes.locator("#streams-reference article").count(), 5);
  assert.equal(await notes.locator("#record-fields dt").count(), 16);
  assert.doesNotMatch(await notes.locator("body").innerText(), /zone a\b/i);
  const page = await openDemo(context);
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto(url);
  for (const id of order) {
    if (id !== "cover") await page.keyboard.press("ArrowRight");
    await notes.locator("#" + id + '[aria-current="step"]').waitFor({state:"attached"});
  }
  await verifyArt(page);
  await notes.reload();
  await notes.locator('#defend[aria-current="step"]').waitFor({state:"attached"});
  await page.keyboard.press("ArrowLeft");
  await notes.locator('#record[aria-current="step"]').waitFor({state:"attached"});
  await page.close();
  await notes.close();
}

async function main() {
  assert.ok(["chromium","webkit"].includes(engine), "Expected chromium or webkit");
  const browser = await playwright[engine].launch();
  try {
    const context = await browser.newContext({ viewport: {width:1280, height:720} });
    const touch = await browser.newContext({ hasTouch:true });
    context.setDefaultTimeout(20000);
    touch.setDefaultTimeout(20000);
    await walkthrough(context);
    await factoryInterruptions(context);
    await unavailableFilm(context);
    await instructorReference(context);
    await slowAssets(context);
    await Promise.all([reducedAndTouch(touch), interruptions(context)]);
    assert.deepEqual(errors, [], "Page, popup or resource errors");
    console.log(engine + " passed. Living factory, autoplay and decode fallback, all 14 stops forward and back, Speaker Notes plus Previous and Next only, gate clearance, chart, routes, notes, keyboard, rapid interrupts, failed image, delayed font, reload and " + sizes.length + " reduced-motion layouts.");
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
