// The diagrams use native type and exact geometry. Motion only enhances these resting views.
const glyphs = {
  video: '<rect x="2" y="5.5" width="13.5" height="13" rx="2"/><path d="M15.5 10L22 6.5V17.5L15.5 14"/>',
  event: '<path d="M3 8V3H8M16 3H21V8M21 16V21H16M8 21H3V16M7 17C7 12 17 12 17 17"/><circle cx="12" cy="9" r="2.8"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="11" rx="2"/><path d="M7.5 10.5V7a4.5 4.5 0 0 1 9 0v3.5M12 15v2"/>',
  proof: '<path d="M9 5H4v16h16V5h-5M9 3h6v4H9zM8 12h8M8 16h5"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
  route: '<path d="M3 5h11a3 3 0 0 1 0 6H8a4 4 0 0 0 0 8h12m-3-3 3 3-3 3"/>',
  arrow: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  owner: '<circle cx="12" cy="7" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>'
};
function icon(key) {
  return `<svg class="icon ${key}" viewBox="0 0 24 24" aria-hidden="true">${glyphs[key]}</svg>`;
}
const art = (key,alt,cls="") => `<img class="art ${cls}" src="assets/${key}.webp" alt="${alt}" draggable="false">`;
// Every animated exhibit has a complete, dimensionally identical still.
// Clips are mounted only on the current stop by exhibits.js.
function exhibit(key,alt,cls="",entrance="") {
  const opening = entrance ? ` data-entrance="${entrance}"` : "";
  return `<span class="exhibit ${cls}" data-model="${key}"${opening}>${art("models/"+key,alt)}</span>`;
}
const cameraAlt = "Illustrative camera view of the operator at the gear inspection console";
const frame = () => exhibit("footage",cameraAlt,"frame");
const machine = () => exhibit("cell","Technician at Meridian’s robotic inspection cell","machine");
const edge = (open=false) => exhibit("edge","Local computer with processor and cooling fan","edge",open?"edge-open":"");
const event = () => `<span class="event-label">${icon("event")}<span class="phrase"><span>Zone B&nbsp;</span><span>occupied</span></span></span>`;
const hold = () => `<span class="hold">${icon("lock")}Transfer held</span>`;
const gate = '<i class="gate" aria-hidden="true"></i>';
const prompt = (message) => `<p class="prompt">${message}</p>`;

function raw() {
  return `<figure class="capture">
    ${exhibit("observe",cameraAlt,"frame","observe")}
    <i class="optic" aria-hidden="true"></i>
    <svg class="leaders" viewBox="0 0 1672 941" aria-hidden="true">
      <g><path d="M490 288L373 161H214"/><circle cx="490" cy="288" r="11"/></g>
      <g><path d="M1377 540L1470 412V132H1358"/><circle cx="1377" cy="540" r="11"/></g>
      <g><path d="M877 904L812 740H764"/><circle cx="877" cy="904" r="11"/></g>
    </svg>
    <span class="label equipment">Equipment</span><span class="label worker">Worker</span>
    <span class="label floor">Floor layout</span>
  </figure>
  <div class="predict">
    <p class="eyebrow">Meridian · Zone B</p>
    <p>We need to know if someone is in the work zone.</p>
    <p class="ask">What’s the smallest useful record?</p>
  </div>
  <p class="caption raw-caption">Illustrative camera view · Exact placement unspecified</p>`;
}

function derive() {
  return `<div class="derive">
    <figure>${art("models/observe",cameraAlt,"frame")}<figcaption>${icon("video")}Raw video</figcaption></figure>
    <div class="local-link">${icon("arrow")}</div>
    <figure class="edge-unit">${edge(true)}<figcaption>Derive occupancy</figcaption></figure>
    <div class="local-link output-link">${icon("arrow")}</div>
    <div class="output">${event()}<span>Derived event</span></div>
    ${gate}
  </div>
  <div class="local-rule"><span>Local processing proposed near the camera</span>${hold()}</div>
  <div class="event-footer"><p>The original video stays at the factory.</p><p>Event accuracy is unverified.</p></div>`;
}

function inference() {
  const times = [478,481,479];
  const rows = times.map((minute,i) => {
    const time = [Math.floor(minute/60),minute%60].map(n => String(n).padStart(2,"0")).join(":");
    return `<div class="day"><span>Day ${i+1}</span><b>${time}</b>
      <div class="rail" data-time-axis><i data-minute="${minute}" style="left:${(minute-470)*5}%"></i></div></div>`;
  }).join("");
  return `<div class="context">${event()}<span>Three illustrative days with time recorded</span></div>
    <figure class="plot" aria-label="Three events cluster near 08:00 on a common scale from 07:50 to 08:10">
      <div class="plot-area" aria-hidden="true"><div class="cluster"></div>
        <div class="ticks"><span>07:50</span><span>07:55</span><strong>08:00</strong><span>08:05</span><span>08:10</span></div>
      </div>${rows}
    </figure>
    <div class="insight"><strong>A shift may start near 08:00.</strong><span>These events don’t identify a person.</span></div>
    ${prompt("Do we need this history to report occupancy now?")}`;
}

function pathReview(copies) {
  return `<div class="route-scene">
    <div class="factory-pair">${machine()}${edge()}
      <strong>Raw video stays local</strong></div>
    <div class="outbound">${event()}
      <div class="track"><i data-payload></i></div>
      <span>Proposed path</span>
    </div>
    ${gate}
    <div class="recipient">${hold()}<span>Recipient unknown</span></div>
  </div>
  <div class="seam"></div>${copies ? `<div class="review">
    <div class="tray">
      ${exhibit("drawer","A conceptual review tray with examples of a log, a support copy and a backup","","drawer-open")}
    </div>
    <div class="review-copy">
      <p class="eyebrow">Review scope</p><h2>Possible copies</h2>
      <p>Existence and location unverified.</p>
    </div>
    <div class="specimens">${[["Operational log","Timestamp"],["Support copy","Camera frame"],["Backup","Earlier record"]].map(([name,value]) =>
      `<div><strong>${name}</strong><span>${value}</span></div>`).join("")}</div>
  </div>` : `<div class="route-question"><p>Local processing is proposed.</p><strong>If nothing leaves, what else could be stored?</strong></div>`}`;
}


function cover() {
  return `<div class="intro">
      <p>Meridian needs to know whether someone is in Zone B.</p>
      <span class="eyebrow">Fictional case</span>
    </div>
    <div class="bay">
      ${art("meridian-still","Technician at Meridian’s robotic gear inspection cell","machine")}
      <video class="factory-intro" aria-hidden="true" inert muted playsinline disablepictureinpicture disableremoteplayback preload="none"></video>
      <video class="factory-cycle" aria-hidden="true" inert muted playsinline disablepictureinpicture disableremoteplayback preload="none" loop></video>
      <svg class="camera-view" viewBox="0 0 1152 768" aria-hidden="true">
        <defs>
          <path id="op-brackets" d="M866 223H833V256M945 223H978V256M833 574V607H866M945 607H978V574"/>
          <linearGradient id="sight" x2="0" y2="1">
            <stop stop-color="#89d3ff" stop-opacity=".62"/><stop offset="1" stop-color="#dceffd" stop-opacity=".5"/>
          </linearGradient>
        </defs>
        <g class="camera-beam">
          <path d="M900 118L833 223H978Z" fill="url(#sight)"/>
          <path d="M833 223L900 118L978 223" fill="none" stroke="#235C7A" stroke-width="2.3" stroke-dasharray="7 8"/>
          <circle cx="900" cy="118" r="9" fill="#DCEFFD" stroke="#235C7A" stroke-width="3"/>
        </g>
        <g class="camera-focus" stroke-linejoin="round" fill="none">
          <use href="#op-brackets" stroke="#fff" stroke-width="10"/>
          <use href="#op-brackets" stroke="#235C7A" stroke-width="5"/>
          <g class="camera-scan">
            <path d="M833 227H978" stroke="#fff" stroke-width="8"/>
            <path d="M833 227H978" stroke="#235C7A" stroke-width="4"/>
          </g>
        </g>
      </svg>
      <canvas class="sample" width="384" height="216" aria-hidden="true"></canvas>
    </div>
    <div class="transfer">${icon("video")}Raw video<div class="track"><i data-payload></i></div>${gate}${hold()}</div>`;
}

// Each composition has its own reading order. The title is always the catalog title.
export function compose({id,title}) {
  const lead = {cover:"Leaves",inference:"still",access:"prove"};
  const headline = lead[id] ? title.replace(lead[id], `<mark>${lead[id]}</mark>`) : title;
  const content = {
    cover,agenda,streams,access,compare:()=>comparison(false),proof:()=>comparison(true),boundary,record,defend,
    raw,event:derive,inference,route:()=>pathReview(false),copies:()=>pathReview(true)
  }[id]();
  return `<h1 id="${id}-title">${headline}</h1>${content}`;
}

function agenda() {
  const stations = [
    [machine(),"Find the streams"],
    [exhibit("lens","Inspection camera","lens"),"Inspect the frame"],
    [edge(),"Trace the copies"],
    [`<div class="mini-route">${frame()}${icon("event")}${gate}</div>`,"Compare the routes"],
    [exhibit("briefing","Two engineers at a review display"),"Defend the decision"]
  ];
  return `<ol class="stations">${stations.map(([picture,text],i) =>
    `<li><div class="object">${picture}</div><div class="sequence"><span>0${i+1}</span>${i<4?'<i></i>':""}</div>
      <strong>${text}</strong></li>`).join("")}</ol>`;
}

function streams() {
  const examples = [
    ["lens","Camera","People and layout","What would you keep?"],
    ["lidar","LiDAR","Positions and routes","Zone count"],
    ["vibration","Vibration","Machine cycles","Health indicator"],
    ["notes","Maintenance notes","Names and failures","Reviewed, redacted extract"],
    ["defects","Defect images","Product and batch details","Essential crop and metadata"]
  ];
  return `<div class="bench">${examples.map(([image,name,exposure,proposal]) =>
    `<figure><div class="object">${exhibit(image,name,image==="lens"?"lens":"")}</div>
    <figcaption><h2>${name}</h2><p>${exposure}</p><p>${proposal}</p></figcaption></figure>`).join("")}
    <div class="row-titles"><span>Could reveal</span><span>Smaller proposal</span></div></div>`;
}

function access() {
  const checks = [
    ["access","Access","Who can see it, including support staff?"],
    ["retention","Retention","How long does each record remain?"],
    ["deletion","Deletion","Which copies does deletion cover?"]
  ];
  return `<div class="checks">${checks.map(([image,label,q])=>
    `<figure>${exhibit(image,label)}<figcaption><h2>${label}</h2><p>${q}</p></figcaption></figure>`).join("")}</div>
    <p class="scope">Answers are unknown for raw video, events, other outputs, logs, support copies and backups.</p>`;
}

function comparison(proof) {
  const lane = (raw,description,question,status,reason) => `<div class="lane" data-lane>
    <div class="sample">${raw ? frame() : event()}${raw?"":`<span class="time-echo" aria-hidden="true"><i></i><i></i><i></i></span>`}</div>
    <div class="exposure"><h2>${raw?"Continuous raw video":"Locally derived event"}</h2><p>${description}</p></div>
    <span class="line-terminal"></span>${proof && raw ? '<i class="gate" aria-hidden="true"><i class="sleeve"></i></i>' : gate}
    <div class="verdict">${proof ? `<strong>${icon(raw?"ban":"lock")}${status}</strong><p>${reason}</p>` :
      `<p>${question}</p>`}</div>
  </div>`;
  return `<div class="routes">
    ${lane(true,"Worker activity, equipment and layout","Who needs the full scene?","Prohibited for this use","Worker-facing footage sent to a general external service.")}
    ${lane(false,"Presence and, with repeated times, activity patterns","Could presence alone be enough?","Held pending evidence","Recipient unknown. Task fit and controls unverified.")}
  </div>
  ${prompt(proof?"Keep video local. Consider only a justified event or count.":"Two alternatives. Which route would you defend?")}`;
}

function boundary() {
  const cases = [
    ["Edge-only","Keep this item local. Check local controls."],
    ["Controlled cloud","Justify the remote route and verify controls."],
    ["Restricted","Require review, redaction, isolation or role limits."],
    ["Prohibited","Block the specified use or movement."]
  ];
  return `<div class="positions">${cases.map(([name,detail],i) =>
    `<figure>${exhibit(["local","cloud","restricted","ban"][i],name,"model")}
      <figcaption><h2>${name}</h2><p>${detail}</p></figcaption></figure>`).join("")}</div>
    <div class="debate">${event()}${gate}<p>Which category would you propose, and why?</p></div>`;
}

function record() {
  const rows = [
    ["event","Data and purpose","“Zone B occupied” for worker awareness. Fit unverified."],
    ["route","Proposed route","Raw video stays local. Event recipient unknown."],
    ["proof","Required controls","Justify context, access, retention and deletion. No reuse beyond this purpose."],
    ["owner","Evidence and owner","Verify storage, support access and deletion. <mark>No owner named.</mark>"],
    ["lock","Boundary category",`<b>Open for review.</b>${gate}<span>Transfer held.</span>`]
  ];
  return `<div class="entry">
    <p class="eyebrow">Edge-vs-Cloud Telemetry Triage Matrix</p>
    <dl>${rows.map(([name,group,answer])=>
      `<div><dt>${icon(name)}<span>${group}</span></dt><dd>${answer}</dd></div>`).join("")}</dl>
    </div>`;
}

function defend() {
  return `<div class="closing-art">${exhibit("table","Two engineers reviewing the running cell and its unresolved record")}</div>
    <div class="challenge"><p>Could a support log keep a camera frame after deletion?</p>
      <strong>What evidence would settle it?</strong></div>
    <div class="final-hold">${event()}${gate}${hold()}</div>
    <div class="handoff"><strong>Decision · Risk · Safeguard · Evidence</strong><span>Continue on Class 2, Slide 16</span></div>`;
}
