// Run with Playwright available to Node. Pass a hosted demo URL to check a release.
const assert = require("node:assert/strict");
const playwright = require("playwright");
const [, , url = "http://127.0.0.1:8014/", engine = "chromium"] = process.argv;
const order = [
  "cover", "agenda", "streams", "raw", "event", "inference", "route", "copies",
  "access", "compare", "proof", "boundary", "record", "defend"
];
const streams = ["camera", "lidar", "vibration", "notes", "defect_images"];
const boundaries = ["edge_only", "restricted", "prohibited", "controlled_cloud"];

async function atSlide(page, id, notes) {
  await page.locator(`#lesson-main[data-page="${id}"]`).waitFor();
  const slide = page.locator(".front-page:visible");
  assert.equal(await slide.count(), 1, id);
  const title = (await slide.locator("h1").textContent()).trim();
  assert.ok(title, `Missing title on ${id}`);
  if (!notes) return;
  const position = `Slide ${order.indexOf(id) + 1} of ${order.length}`;
  await notes.locator("#speaker-position").filter({ hasText: position }).waitFor();
  assert.equal(await notes.locator("#speaker-title").textContent(), title);
  await notes.locator("#speaker-script p").first().waitFor();
}

async function checkStreams(page, notes) {
  const original = await notes.locator("#speaker-script").textContent();
  for (const id of streams) {
    const button = page.locator(`button[data-stream="${id}"]`);
    await button.focus();
    await button.press("Enter");
    await page.locator("#reading-panel").waitFor();
    const name = await page.locator("#panel-title").textContent();
    await notes.locator("#speaker-context").waitFor();
    assert.equal(await notes.locator("#speaker-context").textContent(), name);
    assert.notEqual(await notes.locator("#speaker-script").textContent(), original);
    await page.keyboard.press("Escape");
    await page.locator("#reading-panel").waitFor({ state: "hidden" });
    assert.ok(await button.evaluate(el => el === document.activeElement), `Restore focus to ${id}`);
    await notes.locator("#speaker-context").waitFor({ state: "hidden" });
    assert.equal(await notes.locator("#speaker-script").textContent(), original);
  }
}

async function choose(page, notes, selector, representation, boundary) {
  const before = await notes.locator("#speaker-script").textContent();
  await page.locator(selector).click();
  await page.locator(`#lesson-main[data-representation="${representation}"][data-proposed-boundary="${boundary}"]`).waitFor();
  await notes.waitForFunction(old => document.querySelector("#speaker-script").textContent !== old,
    before, { polling: 50 });
}

async function checkRecord(page, notes, item, category) {
  await page.locator("#full-record").click();
  const panel = page.locator("#reading-panel");
  await panel.waitFor();
  assert.equal(await panel.locator("[data-field]").count(), 16);
  assert.match(await panel.locator('[data-field="data_item"]').textContent(), item);
  assert.match(await panel.locator('[data-field="boundary_category"]').textContent(), category);
  assert.match(await panel.locator('[data-field="transfer_path"]').textContent(), /no authorized transfer/i);
  await notes.locator("#speaker-context").waitFor();
  assert.match(await notes.locator("#speaker-context").textContent(), /full camera record/i);
  await page.locator("#close-panel").click();
  await notes.locator("#speaker-context").waitFor({ state: "hidden" });
}

async function walkthrough(context) {
  const page = await context.newPage();
  await page.goto(url);
  const opened = page.waitForEvent("popup");
  await page.locator("#notes").click();
  const notes = await opened;
  await atSlide(page, "cover", notes);
  await notes.reload();
  await atSlide(page, "cover", notes);
  await page.bringToFront();
  assert.ok(await page.locator("#previous").isDisabled());
  const advance = () => page.locator("#next").click();
  const representation = value => choose(page, notes,
    `label:has(input[name="representation"][value="${value}"])`, value, "unset");
  for (const id of order.slice(1)) {
    await advance();
    await atSlide(page, id, notes);
    if (id === "streams") await checkStreams(page, notes);
    if (id === "copies") {
      // Wait for the presenter cue that accompanies the final animated branch.
      await notes.locator("#speaker-script p").nth(2).waitFor();
      await page.locator("#previous").click();
      await atSlide(page, "route", notes);
      await advance();
      await atSlide(page, id, notes);
      await advance();
      await atSlide(page, "access", notes);
      await page.locator("#previous").click();
      await atSlide(page, id, notes);
      assert.equal(await notes.locator("#speaker-script p").count(), 3);
      assert.equal(await page.locator("#copies-page").evaluate(el => el.getAnimations({subtree:true}).length), 0);
    }
    if (id === "compare") {
      assert.ok(await page.locator('input[value="minimized_proposal"]').isChecked());
      await representation("raw");
      await representation("minimized_proposal");
    }
    if (id === "boundary") {
      for (const value of boundaries) {
        await choose(page, notes, `button[data-boundary="${value}"]`, "minimized_proposal", value);
        assert.equal(await page.locator('[data-boundary][aria-pressed="true"]').count(), 1);
        const status = value === "prohibited" ? /do not transfer/i : /transfer held/i;
        assert.match(await page.locator("#record-page [data-status]").textContent(), status);
        assert.match(await page.locator("#defend-page [data-status]").textContent(), status);
      }
    }
    if (id === "record") await checkRecord(page, notes, /occupancy event/i, /controlled cloud/i);
  }
  assert.ok(await page.locator("#next").isDisabled());
  for (const id of ["record", "boundary", "proof", "compare"]) {
    await page.locator("#previous").click();
    await atSlide(page, id, notes);
  }
  assert.equal(await page.locator("#lesson-main").getAttribute("data-proposed-boundary"), "controlled_cloud");
  await representation("raw");
  for (const id of ["proof", "boundary", "record"]) {
    await advance();
    await atSlide(page, id, notes);
  }
  await checkRecord(page, notes, /raw camera/i, /not selected/i);
  await advance();
  await atSlide(page, "defend", notes);
  assert.match(await page.locator(".recap").textContent(), /raw camera record.*not selected/i);
  await notes.close();
  await page.close();
}

// With reduced motion, inspect every slide in its settled state immediately.
async function viewportChecks(context) {
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768], [768, 1024], [390, 844], [320, 640]]) {
    await page.setViewportSize({ width, height });
    await page.goto(url);
    for (const id of order) {
      if (id !== "cover") await page.keyboard.press("ArrowRight");
      await atSlide(page, id);
      const failures = await page.locator(".front-page:visible").evaluate(slide => {
        const main = document.getElementById("lesson-main");
        const issues = [];
        for (const frame of [document.documentElement, main, slide]) {
          if (frame.scrollWidth > frame.clientWidth + 1) issues.push(`horizontal overflow in ${frame.id || frame.tagName}`);
        }
        if (innerWidth >= 390 && main.scrollHeight > main.clientHeight + 2) issues.push("presentation requires scrolling");
        if (slide.getAnimations({ subtree: true }).some(a => a.playState === "running" && a.effect.getTiming().duration > 10)) {
          issues.push("motion still running");
        }
        return issues;
      });
      assert.deepEqual(failures, [], `${width}×${height} ${id}: ${failures.join(", ")}`);
    }
    await page.keyboard.press("ArrowLeft");
    await atSlide(page, "record");
  }
  await page.close();
}

async function main() {
  assert.ok(["chromium", "webkit"].includes(engine), "Expected chromium or webkit");
  const browser = await playwright[engine].launch();
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    context.setDefaultTimeout(8000);
    const errors = [];
    context.on("page", page => page.on("pageerror", error => errors.push(error.message)));
    context.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
    context.on("response", res => { if (res.status() >= 400) errors.push(`${res.status()} ${res.url()}`); });
    await walkthrough(context);
    await viewportChecks(context);
    assert.deepEqual(errors, [], "Browser or resource errors");
    console.log(`${engine}: all 14 slides, notes, 5 streams, both representations, 4 boundaries, record, keyboard and 6 reduced-motion layouts passed.`);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
