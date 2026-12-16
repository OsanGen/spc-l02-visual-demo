// Cross-slide continuity and one-time teaching actions in a real deck.
// node qa/scenes.cjs [site URL] [chromium|webkit]
const assert = require("node:assert/strict");
const engines = require("playwright");
const [,,url="http://127.0.0.1:8014/",engine="chromium"] = process.argv;
const models = [
  [],["cell","lens","edge","footage","briefing"],["lens","lidar","vibration","notes","defects"],
  [],["edge"],[],["cell","edge"],["cell","edge","drawer"],["access","retention","deletion"],
  ["footage"],["footage"],["local","cloud","restricted","ban"],[],["table"]
];

async function exercise(browser) {
  const page = await browser.newPage({viewport:{width:1360,height:850}});
  page.setDefaultTimeout(11000);
  const errors=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.addInitScript(()=>{
    window.takes = {};
    // "playing" also fires after buffering. Count actual starts and
    // completions, and fail a rewind even if the film kept playing.
    for (const type of ["play","playing","timeupdate","ended"]) {
      document.addEventListener(type,e=>{
        const name=e.target.dataset.clip;
        if (!name || e.target.loop) return;
        const take=window.takes[name] ||= {starts:0,ends:0,ready:false,time:0,rewound:false};
        if (type==="play") take.starts++;
        if (type==="ended") take.ends++;
        if (type==="playing") take.ready=true;
        if (type==="timeupdate" && !e.target.ended && e.target.readyState>=2) {
          if (take.time > e.target.currentTime+.03) take.rewound=true;
          take.time=e.target.currentTime;
        }
      },true);
    }
  });
  await page.goto(url,{waitUntil:"domcontentloaded"});
  await page.waitForSelector(".factory-intro.showing");
  for(let i=1;i<14;i++){
    // Real navigation. Preserve object identity across the shots which share a machine.
    const shared=({2:["lens"],7:["cell","edge"],10:["footage"]})[i] || [];
    await page.evaluate(keys=>{
      window.before=keys.map(key=>{
        const film=document.querySelector(`video[data-clip="${key}"]`);
        return {key,film,time:film.currentTime};
      });
    },shared);
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(expected => {
      const clips=[...document.querySelectorAll(".slide:not([hidden]) video.showing")];
      return document.getAnimations().every(a=>a.effect.getTiming().iterations===Infinity||a.playState==="finished") &&
        !document.querySelector('.exhibit:is([data-state="ready"],[data-state="entrance"])') &&
        clips.length===expected.length && expected.every(key=>clips.some(v=>v.dataset.clip===key && v.loop &&
          !v.paused && v.readyState>=2 && v.currentTime>.08 && v.getBoundingClientRect().width && getComputedStyle(v).opacity==="1"));
    },models[i]);
    const report=await page.evaluate(()=>{
      const problems=[];
      for (const {key,film,time} of window.before) {
        const current=document.querySelector(`video[data-clip="${key}"]`);
        if (film!==current || current.currentTime < time+.05) problems.push(key+" restarted");
      }
      if (document.querySelector(".slide[hidden] .exhibit video")) problems.push("Hidden model player");
      if (document.querySelectorAll("button").length!==2 || document.querySelector("video[controls]")) problems.push("Control count");
      if ([...document.querySelectorAll(".exhibit video")].some(f=>!f.inert||!f.muted||!f.playsInline||!f.disablePictureInPicture)) problems.push("Media controls");
      const clip=document.querySelector(".slide:not([hidden]) .frame");
      return {problems,frame:clip?.currentSrc || clip?.querySelector("img")?.currentSrc};
    });
    assert.deepEqual(report.problems,[],engine+" slide "+(i+1));
    if (i===3||i===4) assert.match(report.frame,/models\/observe.webp$/);
    if (i===7) {
      await page.emulateMedia({reducedMotion:"reduce"});
      await page.waitForFunction(()=>!document.querySelector(".exhibit video"));
      await page.emulateMedia({reducedMotion:"no-preference"});
      await page.waitForFunction(()=>document.querySelectorAll(".copies video.showing").length===3);
    }
  }
  for(let i=13;i>0;i--) await page.keyboard.press("ArrowLeft");
  await page.waitForFunction(()=>document.querySelector(".factory-cycle.showing"));
  const takes=await page.evaluate(()=>window.takes);
  assert.deepEqual(Object.keys(takes).sort(),["drawer-open","edge-open","observe"]);
  for (const [key,take] of Object.entries(takes)) {
    assert.equal(take.starts,1,key+" restarted");
    assert.equal(take.ends,1,key+" never completed");
    assert.ok(take.ready && take.time>.6 && !take.rewound,key+" failed to advance continuously");
  }
  assert.deepEqual(errors,[]);
  await page.close();
}

async function failOne(browser, failure) {
  const page=await browser.newPage();
  let fault=0;
  await page.route("**/models/lens.mp4*",async route=>{
    fault++;
    if (failure==="delay") await new Promise(resolve=>setTimeout(resolve,4800));
    if (failure==="delay") return route.continue().catch(()=>{});
    return route.fulfill({contentType:"video/mp4",body:"invalid"});
  });
  await page.goto(url,{waitUntil:"domcontentloaded"});
  await page.click("#next");
  await page.waitForFunction(()=>document.querySelectorAll(".agenda video.showing").length===4);
  await page.waitForFunction(()=>!document.querySelector(".agenda .lens video"));
  if (failure==="delay") await page.waitForTimeout(1300);
  assert.ok(fault);
  const result=await page.evaluate(()=>[
    document.querySelector(".agenda .lens img").naturalWidth>0,
    document.querySelectorAll(".agenda video.showing").length,
    document.querySelectorAll(".agenda .lens video").length
  ]);
  assert.deepEqual(result,[true,4,0]);
  await page.click("#previous");
  await page.waitForSelector(".factory-cycle.showing");
  await page.close();
}

(async()=>{
 const browser=await engines[engine].launch();
 try {
   await Promise.all([exercise(browser),failOne(browser,"invalid"),failOne(browser,"delay")]);
   console.log(engine+" passed shared playback, three single-shot entrances, static frame match, navigation and single-player fault isolation.");
 } finally {await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
