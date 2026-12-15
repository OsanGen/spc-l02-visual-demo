import { assets, cards, categories } from "./scene-data.js?v=14";

const icon = name => `<svg aria-hidden="true" class="icon"><use href="#i-${name}"/></svg>`;
export function art(id) {
  const asset = assets[id];
  return `<div class="art"><img draggable="false" src="./${asset.path}" alt="${asset.alt_text}"></div>`;
}

// All diagrams use the same 500 × 575 drawing space. Labels stay real text and controls.
const wires = content => `<svg class="traces" aria-hidden="true" viewBox="0 0 500 575" preserveAspectRatio="none">${content}</svg>`;
function trace(path, x, y, delay = 0, tone = "blue") {
  return `<g class="${tone}" style="--delay:${delay}ms"><path pathLength="1" d="${path}"/>
    <circle class="appear" cx="${x}" cy="${y}" r="3.3"/></g>`;
}
const machine = `<div class="machine-platform"></div><div class="front-machine">${art("A001")}</div>`;
function pin(content, x, y, tone, delay, extra = "") {
  return `<div class="pin ${tone} appear ${extra}" style="left:${x}%;top:${y}%;--delay:${delay}ms">${content}</div>`;
}

function streams() {
  const locations = [
    [24,15,"blue"], [75,15,"mint"], [73,85,"gold"], [29,85,"pink"], [50,68,"blue"]
  ];
  return machine + wires(
    trace("M120 103V124L213 205",213,205,200) +
    trace("M375 103V120L304 171",304,171,410,"mint") +
    trace("M365 470V403L337 322",337,322,625,"gold") +
    trace("M145 470V401L164 324",164,324,835,"pink") +
    trace("M250 379V256",250,256,1045)
  ) + Object.entries(cards).map(([key, card], i) => {
    const [x,y,tone] = locations[i];
    return pin(`<button data-stream="${key}" aria-haspopup="dialog" aria-controls="reading-panel" aria-expanded="false">
      ${icon(key)}${card.name}<span aria-hidden="true">+</span></button>`, x,y,tone, i*210,"stream");
  }).join("");
}

function camera() {
  return `<div class="camera-frame">${art("A003")}<i class="scan"></i></div>` +
    wires(trace("M105 126V151L160 218",160,218,400) +
      trace("M380 126V160L355 253",355,253,610,"mint") +
      trace("M145 451V423L197 350",197,350,830,"pink")) +
    pin("Layout",21,19,"blue",200) + pin("Equipment",76,19,"mint",420) +
    pin("Movement",29,82,"pink",630);
}

function event() {
  return `<div class="camera-frame">${art("A004")}<div class="before" aria-hidden="true">${art("A003")}</div></div>` +
    wires(trace("M250 448V323",250,323,1170,"mint")) +
    pin("Derived event",50,19,"mint",730) + pin("Zone occupied",50,82,"mint",1340);
}

function inference() {
  return `<div class="camera-frame">${art("A004")}</div>` +
    wires(trace("M136 100V120L221 183",221,183,470,"pink") +
          trace("M365 100V120L279 183",279,183,680,"mint")) +
    pin(icon("clock")+"Time",27,15,"pink",300) + pin(icon("pin")+"Zone A",73,15,"mint",510) +
    `<div class="timeline">
        ${["07:58","08:01","07:59"].map((time,i) =>
          `<div class="sample appear" style="--delay:${1040+i*300}ms"><span>Day ${i+1}</span><i></i><strong>${time}</strong></div>`).join("")}
      </div><p class="example appear" style="--delay:2s">Illustrative occupancy events</p>`;
}

function route(copies) {
  return `<div class="route-core">
    <div class="perimeter"><b>Local processing</b>${art("A001")}</div>
    <div class="crossing"><div class="gate">${icon("lock")}</div></div>
    <div class="unknown">${icon("cloud")}<b>?</b></div>
    <div class="route-label">Destination unknown</div>
    </div>` + (copies ?
    `${wires(`<g class="gold branches">
      <path d="M153 245V305Q153 315 143 315H103Q93 315 93 325V369"/>
      <path d="M153 245V305Q153 315 163 315H240Q250 315 250 325V369"/>
      <path d="M153 245V305Q153 315 163 315H397Q407 315 407 325V369"/>
    </g>`)}
    <div class="branches-list">${[["log","Logs"],["copies","Support copies"],["backups","Backups"]].map(([name,label],i) =>
      `<div class="appear" style="--delay:${520+i*340}ms">${icon(name)}<b>${label}</b></div>`).join("")}</div>
    <p class="example appear" style="--delay:1.6s">Existence and location unverified</p>` :
    pin(icon("lock")+"Transfer held",50,81,"gold",1040));
}

function access() {
  const steps = [["person","Access","Who can see it?"],["clock","Retention","How long does it stay?"],
    ["trash","Deletion","How do we prove it’s gone?"]];
  return `<ol class="agenda-route checks">${steps.map(([name,label,q]) =>
    `<li class="route-station"><span class="station-glyph">${icon(name)}</span><div>${label}<small>${q}</small></div></li>`).join("")}</ol>
    <div class="foot-icons">${icon("log")} Logs ${icon("copies")} Support ${icon("backups")} Backups</div>`;
}

const selection = `<div class="selected-art">${art("A003")}${art("A004")}</div>`;
function compare() {
  return `<div class="comparison">
    <div class="compare-item">${art("A003")}<div><small>Local source</small>Raw video</div></div>
    <div class="processing">${icon("factory")}<span id="processing"></span></div>
    <div class="compare-item proposed">${selection}<div><small>Proposed for transfer</small><b data-item></b></div></div>
    </div>` + pin(icon("lock")+'<span data-hold></span>',50,85,"gold",780);
}
function proof() {
  return `<div class="checkpoint">${selection}<div class="crossing"><div class="gate">${icon("lock")}</div></div>
    <div class="unknown">?</div></div>
    <ul class="questions">${["Does it work for the task?", "Who would receive it?", "What controls are proven?"].map((q,i) =>
      `<li class="appear" style="--delay:${720+i*240}ms"><i></i>${q}</li>`).join("")}</ul>` +
    pin('<span data-hold></span>',50,85,"gold",1460);
}

function boundary() {
  const options = [
    ["edge_only","factory","Keep this item local."],
    ["controlled_cloud","cloud","Require a justified route and verified controls."],
    ["restricted","lock","Add review or access limits."],
    ["prohibited","ban","Block this specific use."]
  ];
  return `<div class="agenda-route options" role="group" aria-label="Propose a boundary">
    ${options.map(([key,name,description]) => `<button class="route-station" data-boundary="${key}" aria-pressed="false">
      <span class="station-glyph">${icon(name)}</span>
      <span>${categories[key].label}<small>${description}</small></span>
    </button>`).join("")}</div>`;
}

function record() {
  const rows = [
    ["camera","Data and purpose",`<span data-item></span> for worker awareness`],
    ["paths","Proposed route","Local processing, recipient unknown"],
    ["lock","Required controls","Verify access, retention and deletion"],
    ["person","Evidence and owner","Copies unverified, owner unnamed"],
    ["table","Proposed category",`<span data-category></span>`]
  ];
  return `<dl class="matrix">${rows.map(([name,label,detail],i) =>
    `<div class="appear" style="--delay:${180*i}ms"><dt>${icon(name)}${label}</dt><dd>${detail}</dd></div>`).join("")}</dl>`;
}

function defend() {
  return machine + wires(
    trace("M125 130V152L187 233",187,233,180) +
    trace("M375 130V150L324 221",324,221,420,"pink") +
    trace("M125 442V424L170 363",170,363,660,"mint") +
    trace("M375 442V424L326 364",326,364,900,"gold")
  ) + pin("Decision",25,19,"blue",0) + pin("Risk",75,19,"pink",240) +
    pin("Safeguard",25,81,"mint",480) + pin("Evidence",75,81,"gold",720);
}

const switcher = `<fieldset class="radio-pair"><legend class="sr-only">Proposed outbound item</legend>
  <label><input type="radio" name="representation" value="raw"><span>Raw video</span></label>
  <label><input type="radio" name="representation" value="minimized_proposal" checked><span>Candidate event</span></label>
  </fieldset><p class="detail" id="rep-feedback" role="status"></p>`;

// The visible lesson is deliberately shorter than the corresponding spoken script.
const pages = {
  streams: [streams,"What information does Meridian need for quality inspection and worker awareness?",
    `<p class="detail">Select a stream to explore it.</p>`],
  raw: [camera,"Meridian needs to know if someone is in a work zone. Raw video can reveal much more.",
    `<p class="detail">What else could the camera capture?</p>`],
  event: [event,"A local system could turn video into a simple signal that someone is in a work zone.",
    `<p class="detail">Would that be enough for the task?</p>`],
  inference: [inference,"Even without the image, repeated times and locations can reveal a work pattern.",
    `<p class="detail">Do we need both details?</p>`],
  route: [() => route(false),"Follow the record to the factory boundary. We still need to know who would receive it and why."],
  copies: [() => route(true),"The main route is only part of the review. Check what else the system might store.",
    `<p class="detail">Transfer remains on hold.</p>`],
  access: [access,"Ask these three questions about every copy, including anything the system logs."],
  compare: [compare,"Keep the original at the factory. What’s the least information we could send and still do the job?",switcher],
  proof: [proof,`We still need evidence for the <span data-item></span>.`,
    `<p class="detail rule"><b>Course rule</b> This scenario prohibits sending continuous raw worker-facing video to a general external service.</p>`],
  boundary: [boundary,`Propose a boundary for the <span data-item></span>.`,
    `<p class="detail" id="proposal-feedback" role="status"></p>`],
  record: [record,"Which evidence would support your proposal, and who will verify it?",
    `<button id="full-record" aria-haspopup="dialog" aria-controls="reading-panel" aria-expanded="false">${icon("table")}View full record</button>
     <p class="detail" data-status></p>`],
  defend: [defend,"What did you choose? Explain the risk, how you’d reduce it and what would prove it works.",
    `<p class="detail recap"><span data-item></span> · <span data-category></span><br><span data-status></span></p>
     <p class="return">Return to Slide 16 ${icon("right")}</p>`]
};

export function lessonPage({id, title}) {
  const [draw, subtitle, extra = ""] = pages[id];
  return `<section class="front-page teaching" id="${id}-page" aria-labelledby="${id}-title" hidden>
    <div class="front-copy">
      <div class="front-accents" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <h1 id="${id}-title" tabindex="-1">${title}</h1>
      <p class="front-subtitle">${subtitle}</p>${extra}
    </div>
    <div class="front-stage"><div class="front-grid" aria-hidden="true"></div>
      <div class="drawing">${draw()}</div>
    </div>
  </section>`;
}
