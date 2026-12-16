// node qa/notes.cjs [site URL] [chromium|webkit]
// Exercise real demo tabs and compare the visible script with this checkout.
const assert = require("node:assert/strict");
const playwright = require("playwright");
const [,,url="http://127.0.0.1:8014/",engine="chromium"] = process.argv;
const clean = text => text.replace(/\s+/g," ").trim();

async function openNotes(demo) {
  const [notes] = await Promise.all([
    demo.waitForEvent("popup"),
    demo.getByRole("link",{name:/Speaker Notes/i}).click()
  ]);
  await notes.waitForSelector("#link-status");
  assert.equal(new URL(notes.url()).pathname,new URL("speaker-notes.html",url).pathname);
  return notes;
}

async function check(demo,notes,slides,i) {
  const {id,script} = slides[i];
  const position = (i+1)+" of "+slides.length;
  assert.equal(await demo.getAttribute("#lesson-main","data-page"),id);
  assert.equal(await demo.innerText("#position"),position);
  await notes.waitForFunction(key =>
    document.querySelector("#link-status")?.textContent==="Following" &&
    document.querySelector(".stop[aria-current]")?.id===key,id);
  assert.equal(await notes.innerText("#position"),position);
  assert.equal(await notes.locator(".stop:visible").count(),1);
  assert.equal(await notes.locator(".reference:visible").count(),0);
  assert.equal(clean(await notes.innerText("main")),clean(script.join(" ")),id);
  assert.equal(await notes.locator(".stop:visible .cue").textContent(),script.at(-1));
  const audience = clean(await demo.innerText("body"));
  assert.ok(!script.some(line=>audience.includes(clean(line))),"Narration exposed on "+id);
}

async function readerTools(demo,notes,slides) {
  const size = () => notes.locator(".stop:visible p").first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  const initial = await size();
  await notes.click("#larger");
  assert.ok(await size()>initial);
  // Re-announcing the same stop must not reset the presenter's reading position.
  await notes.setViewportSize({width:460,height:420});
  const scroll = await notes.evaluate(async()=>{
    await document.fonts.ready;
    window.scrollTo(0,120);
    return window.scrollY;
  });
  assert.ok(scroll>0);
  await demo.evaluate(()=>window.dispatchEvent(new Event("pageshow")));
  await notes.waitForTimeout(200);
  assert.equal(await notes.evaluate(()=>window.scrollY),scroll);
  for (const width of [320,390,540,768,900,1280]) {
    for (const page of [demo,notes]) {
      await page.setViewportSize({width,height:750});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),
        "Overflow at "+width+" on "+page.url());
    }
  }
  await notes.click("#normal");
  assert.equal(await size(),initial);
  await notes.click("#smaller");
  assert.ok(await size()<initial);
  await notes.click("#normal");

  await notes.selectOption("#jump","event");
  await demo.keyboard.press("PageUp");
  assert.equal(await notes.innerText("#link-status"),"Manual");
  assert.equal(await notes.locator(".stop:visible").getAttribute("id"),"event");
  assert.equal(await demo.getAttribute("#lesson-main","data-page"),"record");
  await notes.click("#reconnect");
  await check(demo,notes,slides,12);

  await notes.selectOption("#jump","reference");
  assert.equal(await notes.locator(".stop:visible").count(),0);
  for(const [selector,count] of [["#streams-reference article",5],["#categories dt",4],["#record-fields dt",16]]) {
    assert.equal(await notes.locator(selector+":visible").count(),count);
  }
  await notes.emulateMedia({media:"print"});
  assert.equal(await notes.locator(".stop:visible").count(),14);
  assert.equal(clean(await notes.innerText("body")),clean(slides.flatMap(s=>s.script).join(" ")));
  await notes.emulateMedia({media:"screen"});
  await notes.click("#reconnect");
  await check(demo,notes,slides,12);
}

async function run() {
  assert.ok(["chromium","webkit"].includes(engine));
  const {slides} = await import("../scene-data.js");
  assert.equal(slides.length,14);
  const browser = await playwright[engine].launch();
  try {
    const ctx = await browser.newContext();
    ctx.setDefaultTimeout(15000);
    const errors = [];
    ctx.on("page",page=>page.on("pageerror",e=>errors.push(e.message)));
    const demo = await ctx.newPage();
    await demo.goto(url,{waitUntil:"domcontentloaded"});
    for(let i=0;i<4;i++) await demo.keyboard.press("ArrowRight");
    assert.equal(ctx.pages().length,1,"Unrequested popup");
    const notes = await openNotes(demo);
    await check(demo,notes,slides,4);
    await notes.reload();
    await check(demo,notes,slides,4);
    for(let i=3;i>=0;i--) {
      await demo.click("#previous");
      await check(demo,notes,slides,i);
    }
    assert.ok(await demo.isDisabled("#previous"));
    for(let i=1;i<14;i++) {
      await demo.click("#next");
      await check(demo,notes,slides,i);
    }
    assert.ok(await demo.isDisabled("#next"));
    assert.equal(ctx.pages().length,2);
    await readerTools(demo,notes,slides);

    const other = await ctx.newPage();
    await other.goto(url,{waitUntil:"domcontentloaded"});
    const second = await openNotes(other);
    await other.click("#next");
    await check(other,second,slides,1);
    await check(demo,notes,slides,12);
    for(let i=11;i>=0;i--) {
      await demo.click("#previous");
      await check(demo,notes,slides,i);
    }
    await check(other,second,slides,1);
    assert.equal(ctx.pages().length,4);
    await second.close();
    await other.close();
    for(let i=0;i<8;i++) await demo.keyboard.press("PageDown");
    await check(demo,notes,slides,8);
    await demo.reload({waitUntil:"domcontentloaded"});
    await check(demo,notes,slides,0);
    await demo.click("#next");
    await check(demo,notes,slides,1);
    await demo.close();
    await notes.waitForFunction(()=>document.querySelector("#link-status").textContent==="Waiting for demo");
    // The standalone link remains usable even if the browser lacks cross-tab messaging.
    const fallback = await ctx.newPage();
    await fallback.addInitScript(()=>{ delete window.BroadcastChannel; });
    await fallback.goto(new URL("speaker-notes.html",url).href);
    await fallback.waitForSelector("#jump option[value=defend]",{state:"attached"});
    assert.equal(await fallback.innerText("#link-status"),"Manual");
    await fallback.selectOption("#jump","defend");
    assert.equal(clean(await fallback.innerText("main")),clean(slides[13].script.join(" ")));
    assert.deepEqual(errors,[]);
    console.log(engine+" passed Speaker Notes popup, 14 passages, bidirectional navigation, reloads, isolated sessions, manual/reconnect, six widths, text sizes, scroll, reference, print, disconnect and manual fallback without BroadcastChannel.");
  } finally {
    await browser.close();
  }
}
run().catch(error=>{console.error(error);process.exitCode=1;});
