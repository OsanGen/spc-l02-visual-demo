import {
  introPages, scenes, beats, assets, cards, categories, matrixGroups, fullRecord, copy,
  notesChannelName, notesSchemaVersion, notesText, notesVersion
} from "./scene-data.js?v=6";

const $ = id => document.getElementById(id);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const order = scenes.map(scene => scene.scene_id);
const introOrder = Object.keys(introPages);
const pageOrder = [...introOrder, ...order];
const narrow = matchMedia("(max-width: 1099px)");
const systemMotion = matchMedia("(prefers-reduced-motion: reduce)");
const state = {
  page: "cover", phase: "initial", elapsed_ms: 0, motion: "paused", scene_epoch: 0,
  representation: "raw", proposed_boundary: "unset", inspection_card: "none",
  reduced_motion: systemMotion.matches, worked_case: "camera", execution_state: "NO_TRANSFER",
  evidence_status: "unverified"
};
const boards = ["orientation", "inspection", "review", "comparison", "record"];
const paths = [
  { name: "Logs", icon: "log", label: "Possible path: verify" },
  { name: "Support copies", icon: "copies", label: "Possible copy: verify" },
  { name: "Backups", icon: "backups", label: "Possible copy: verify" }
];
const pageIndex = () => pageOrder.indexOf(state.page);
const sceneIndex = () => order.indexOf(state.page);
const scene = () => scenes[sceneIndex()];
const duration = () => beats[scene().animation_beats[0]].duration_ms;
const candidate = () => state.representation === "minimized_proposal";
const representationLabel = () => candidate() ? "Proposed occupancy event" : "Raw camera record";
const stopLabel = () => state.proposed_boundary === "prohibited" ? copy.prohibited : copy.held;
const clamp = n => Math.min(1, Math.max(0, n));
const interval = (t, start, end) => clamp((t - start) / (end - start));
const smooth = n => n * n * (3 - 2 * n);
const mix = (a, b, proportion) => a + (b - a) * proportion;
const secondaryPathsVisible = () => state.page === "S004" || state.page === "S005" ||
  (state.page === "S003" && (state.phase === "final" || state.elapsed_ms >= 2400));

function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}
function svg(tag, attributes = {}, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  if (parent) parent.append(node);
  return node;
}
function icon(name) {
  const node = svg("svg", { class: "icon", "aria-hidden": "true" });
  svg("use", { href: "#i-" + name }, node);
  return node;
}
function show(id, visible) { $(id).hidden = !visible; }
function text(id, content) { $(id).textContent = content; }
function announce(content) { text("announcement", content); }

function illustration(id, fallbackLabel) {
  const holder = el("div", "art");
  holder.dataset.asset = id;
  const img = new Image();
  img.alt = assets[id].alt_text;
  img.draggable = false;
  const fallback = el("span", "art-fallback", fallbackLabel);
  fallback.hidden = true;
  img.addEventListener("error", () => {
    img.hidden = true;
    fallback.hidden = false;
  }, { once: true });
  img.src = "./" + assets[id].path;
  holder.append(img, fallback);
  return holder;
}
const factory = illustration("A001", "Fictional production environment");
const component = illustration("A002", "Illustrated industrial component");
const rawTile = illustration("A003", "Raw camera record");
const pair = el("div", "art pair-art");
const pairRaw = illustration("A003", "Raw camera record");
const pairEvent = illustration("A004", "Proposed occupancy event");
pair.append(pairRaw, pairEvent);
const stop = el("span", "stop-label");
const stopText = el("span");
stop.append(icon("gate"), stopText);
let fadeFrom = 0;
let matrixGeometry = null;
let closeupOffset = { x: 0, y: 0 };
let clockHandle = null;
let startTime = 0;
let panel = null;
let comparisonVisited = false;

for (const [key, value] of Object.entries(cards)) {
  const label = el("li", "source-label");
  label.dataset.stream = key;
  label.append(icon(key), value.name);
  $("source-labels").append(label);
  const button = el("button", "stream-button");
  button.type = "button";
  button.dataset.stream = key;
  button.setAttribute("aria-controls", "reading-panel");
  button.setAttribute("aria-expanded", "false");
  button.append(icon(key), value.name);
  button.addEventListener("click", () => openPanel("stream", button, key));
  $("stream-buttons").append(button);
}
for (const [key, category] of Object.entries(categories)) {
  $("boundary").add(new Option(category.label, key));
}
for (const path of paths) {
  const node = el("div", "path-node");
  node.append(icon(path.icon), el("h3", "", path.name), el("p", "", "Existence and location unverified."));
  $("path-nodes").append(node);
  const summary = el("span", "summary-node");
  summary.append(icon(path.icon), path.name);
  document.querySelector(".summary-paths").append(summary);
}
const matrixRows = matrixGroups.map(group => {
  const row = el("section", "matrix-group");
  row.dataset.fields = group.fields.join(" ");
  row.append(el("h3", "", group.label), el("p", "matrix-tags"), el("p", "matrix-value"));
  $("matrix-board").append(row);
  return row;
});
text("compare-gaps", scenes[3].object_labels.unresolved);
text("reference-item", copy.referenceItem + ".");
text("reference-rule", copy.referenceRule);

function updateChoices() {
  const category = categories[state.proposed_boundary];
  stopText.textContent = stopLabel();
  for (const node of all("[data-rep]")) node.textContent = representationLabel();
  for (const input of all('[name="representation"]')) input.checked = input.value === state.representation;
  $("boundary").value = state.proposed_boundary;
  text("proposal-feedback", category.feedback);
  if (panel?.kind === "record") {
    $("panel-body").querySelector('[data-field="boundary_category"] dd').textContent = category.label;
  }
  const sourceLabels = [
    representationLabel() + " · Worker awareness", "Local preprocessing · Destination unresolved",
    "Context · Access · Retention · Deletion", "Possible copies · Owner unnamed",
    category.label + " · " + stopLabel()
  ];
  for (const [i, row] of matrixRows.entries()) {
    row.querySelector(".matrix-tags").textContent = sourceLabels[i];
    let value = matrixGroups[i].values[0];
    if (i === 0 && candidate()) value = matrixGroups[i].values[1];
    if (i === 4) value = category.label + " · " + stopLabel();
    row.querySelector(".matrix-value").textContent = value;
  }
}

const wireLayer = svg("svg", { class: "wires", "aria-hidden": "true" });
const defs = svg("defs", {}, wireLayer);
const groups = Object.fromEntries(boards.map(name => [name, svg("g", { "data-wires": name }, wireLayer)]));
const streamWires = Object.keys(cards).map(key => {
  const g = svg("g", { class: "orient-link" }, groups.orientation);
  return { key, line: svg("path", { class: "wire" }, g), end: svg("circle", { class: "wire-dot", r: 3.3 }, g) };
});
const scan = svg("rect", { class: "scan-strip", width: 4, rx: 2 }, groups.orientation);
const beltTicks = Array.from({length: 6}, () => svg("path", { class: "belt-tick" }, groups.orientation));
const packet = svg("rect", { class: "packet", width: 11, height: 8, rx: 2 }, groups.orientation);
const derivation = svg("path", { class: "wire" }, groups.inspection);
const comparisonLink = svg("path", { class: "wire" }, groups.comparison);
const routeLine = svg("path", { class: "wire", id: "main-route" }, groups.review);
const bracket = svg("path", { class: "scope-bracket", id: "review-bracket" }, groups.review);
const branches = paths.map((item, i) => {
  const mask = svg("mask", { id: "trace-" + i, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: "100%", height: "100%" }, defs);
  const trace = svg("path", { fill: "none", stroke: "white", "stroke-width": 7, pathLength: 1, "stroke-dasharray": 1 }, mask);
  const line = svg("path", { class: "wire dashed", mask: "url(#trace-" + i + ")" }, groups.review);
  svg("title", {}, line).textContent = item.label;
  return { trace, line, node: $("path-nodes").children[i] };
});
let orientRect = null;
let reviewRect = null;
function rect(node, relativeTo) {
  const a = node.getBoundingClientRect();
  const b = relativeTo.getBoundingClientRect();
  return { x: a.left-b.left, y: a.top-b.top, w: a.width, h: a.height };
}
function drawLink(line, leftTile, rightTile, board) {
  const a = rect(leftTile, board);
  const b = rect(rightTile, board);
  let d;
  if (Math.abs(a.y - b.y) < 5) {
    const y = a.y + a.h * .52;
    const end = b.x + b.w * .07;
    d = 'M ' + (a.x+a.w*.93) + ' ' + y + ' H ' + end + ' m -6 -4 6 4 -6 4';
  } else {
    const x = a.x + a.w * .5;
    const start = leftTile.parentElement.getBoundingClientRect().bottom - board.getBoundingClientRect().top + 4;
    const end = b.y + b.h * .19;
    d = 'M ' + x + ' ' + start + ' V ' + end + ' m -4 -6 4 6 4 -6';
  }
  line.setAttribute("d", d);
}
function layoutWires() {
  const name = boards[sceneIndex()];
  const board = $(name);
  if (name === "orientation") {
    const slot = rect(factory, board);
    // Contain the original canvas. Attach callouts outside its measured, meaningful ink bounds.
    const width = Math.min(slot.w, slot.h * 1.5);
    const height = width / 1.5;
    const box = { x: slot.x+(slot.w-width)/2, y: slot.y+(slot.h-height)/2, w: width, h: height };
    orientRect = box;
    const heights = [.37, .53, .70, .40, .66];
    streamWires.forEach(({key,line,end}, i) => {
      const label = rect(document.querySelector('.source-label[data-stream="'+key+'"]'), board);
      const left = i < 3;
      const x = left ? label.x+label.w : label.x;
      const y = label.y+label.h/2;
      const endX = box.x + box.w * (left ? .166 : .835);
      const endY = box.y + box.h * heights[i];
      const bend = mix(x,endX,.45);
      line.setAttribute("d", "M "+x+" "+y+" H "+bend+" V "+endY+" H "+endX);
      end.setAttribute("cx", endX);
      end.setAttribute("cy", endY);
    });
  } else if (name === "inspection" || name === "comparison") {
    const local = board.querySelector('[data-slot="raw"]');
    const selected = board.querySelector('[data-slot="pair"]');
    drawLink(name === "inspection" ? derivation : comparisonLink, local, selected, board);
    if (name === "inspection") {
      const from = rect(board.querySelector(".small-factory"), board);
      const to = rect(local, board);
      closeupOffset = { x: from.x+from.w*.8-(to.x+to.w/2), y: from.y+from.h*.58-(to.y+to.h/2) };
    }
  } else if (name === "review") {
    const local = rect($("local-perimeter"), board);
    const gate = rect(board.querySelector(".gate-symbol"), board);
    const y = gate.y+gate.h/2;
    if (gate.y < local.y+local.h) {
      routeLine.setAttribute("d", "M "+(local.x+local.w)+" "+y+" H "+gate.x);
    } else {
      const approach = Math.max(local.x+8,gate.x-18);
      routeLine.setAttribute("d", "M "+approach+" "+(local.y+local.h)+" V "+y+" H "+gate.x);
    }
    const splitX = local.x + local.w * .17;
    const topY = local.y+local.h;
    branches.forEach(({line,trace,node}) => {
      const pos = rect(node, board);
      const branch = narrow.matches
        ? 'M '+splitX+' '+topY+' V '+(topY+5)+' H '+(pos.x-15)+' V '+(pos.y+pos.h/2)+' H '+pos.x
        : 'M '+splitX+' '+topY+' V '+(pos.y-12)+' H '+(pos.x+pos.w/2)+' V '+pos.y;
      trace.setAttribute("d", branch);
      line.setAttribute("d", branch);
    });
    const last = rect(branches[2].node, board);
    reviewRect = { width: board.clientWidth, bottom: last.y+last.h+7, top: Math.max(7,local.y-15) };
  }
}

function measureMatrix() {
  const board = $("matrix-board");
  board.style.height = "";
  for (const row of matrixRows) {
    row.removeAttribute("style");
    for (const child of row.children) child.removeAttribute("style");
  }
  const measure = layout => {
    board.dataset.layout = layout;
    return {
      gap: parseFloat(getComputedStyle(board).rowGap),
      rows: matrixRows.map(row => ({
        x: row.offsetLeft, y: row.offsetTop, w: row.offsetWidth, h: row.offsetHeight,
        title: rect(row.children[0],row), detail: rect(row.children[layout === "map" ? 1 : 2],row)
      }))
    };
  };
  matrixGeometry = { from: measure("map"), to: measure("rows") };
  board.dataset.layout = "";
}
function paintMatrix(progress) {
  const board = $("matrix-board");
  if (!matrixGeometry) return;
  const layout = progress === 0 ? "map" : progress === 1 ? "rows" : "animating";
  if (layout !== "animating") {
    if (board.dataset.layout !== layout) {
      board.dataset.layout = layout;
      board.style.height = "";
      for (const row of matrixRows) {
        row.removeAttribute("style");
        for (const child of row.children) child.removeAttribute("style");
      }
    }
    return;
  }
  board.dataset.layout = layout;
  const {from,to} = matrixGeometry;
  const p = smooth(interval(progress,.12,.76));
  const gap = mix(from.gap,to.gap,p);
  let top = 0;
  for (const [i,row] of matrixRows.entries()) {
    const a = from.rows[i], b = to.rows[i];
    row.style.left = mix(a.x,b.x,p)+"px";
    row.style.top = top+"px";
    row.style.width = mix(a.w,b.w,p)+"px";
    // Reserve room for both line lengths before moving, then settle after the value changes.
    const reserved = Math.max(a.h,b.h);
    const height = progress < .18
      ? mix(a.h,reserved,smooth(interval(progress,0,.18)))
      : mix(reserved,b.h,smooth(interval(progress,.80,1)));
    row.style.height = height+"px";
    top += height+gap;
    const [title,tags,value] = row.children;
    for (const [child,start,end] of [[title,a.title,b.title],[tags,a.detail,b.detail],[value,a.detail,b.detail]]) {
      child.style.left = mix(start.x,end.x,p)-row.clientLeft+"px";
      child.style.top = mix(start.y,end.y,p)-row.clientTop+"px";
      child.style.width = mix(start.w,end.w,p)+"px";
    }
    // A readable label travels with each group until its full record value takes over.
    tags.style.visibility = progress < .78 ? "visible" : "hidden";
    value.style.visibility = progress < .78 ? "hidden" : "visible";
  }
  board.style.height = (top-gap)+"px";
}

function pairOpacity() {
  if (state.page === "S002") return 1;
  const target = candidate() ? 1 : 0;
  if (state.page !== "S004" || state.phase !== "transitioning") return target;
  const progress = 1 - (1 - clamp(state.elapsed_ms / duration())) ** 3;
  return mix(fadeFrom,target,progress);
}
function paint() {
  const t = state.elapsed_ms;
  const attrs = $("lesson-main").dataset;
  attrs.elapsedMs = String(Math.round(t));
  attrs.phase = state.phase;
  attrs.motion = state.motion;
  attrs.secondaryPathsVisible = String(secondaryPathsVisible());
  const name = boards[sceneIndex()];
  if (!name) return;
  const p = clamp(t/duration());
  if (name === "orientation" && orientRect) {
    const box = orientRect;
    const scanning = state.phase === "transitioning" && !state.reduced_motion;
    scan.style.display = scanning ? "" : "none";
    // Native tick marks follow the empty front face of the illustrated conveyor.
    beltTicks.forEach((tick,i) => {
      tick.style.display = scanning ? "" : "none";
      const x = .383 + ((i/6 + p*.65) % 1) * .255;
      const y = .626 - (x-.383)*.057;
      tick.setAttribute("d","M "+(box.x+box.w*x)+" "+(box.y+box.h*y)+" l "+(box.w*.003)+" "+(-box.h*.014));
    });
    scan.setAttribute("x", box.x+box.w*mix(.33,.63,smooth(p)));
    scan.setAttribute("y", box.y+box.h*.36);
    scan.setAttribute("height", box.h*.23);
    packet.style.display = state.phase === "initial" && !state.reduced_motion ? "none" : "";
    packet.setAttribute("x", box.x+box.w*mix(.31,.60,smooth(p)));
    packet.setAttribute("y", box.y+box.h*.62);
  }
  if (name === "inspection") {
    const close = state.reduced_motion ? 1 : 1-(1-p)**3;
    rawTile.style.transform = 'translate('+closeupOffset.x*(1-close)+'px,'+closeupOffset.y*(1-close)+'px) scale('+mix(.15,1,close)+')';
    pair.style.opacity = state.reduced_motion ? 1 : interval(p,.12,.8);
    derivation.style.opacity = state.reduced_motion ? 1 : interval(p,.32,.76);
  }
  if (name === "review") {
    const pullback = smooth(interval(t,800,2400));
    factory.style.transform = 'translateY('+(-8*pullback)+'px) scale('+mix(1,.82,pullback)+')';
    $("branch-caption").style.visibility = state.phase === "initial" ? "hidden" : "visible";
    const pathVisible = secondaryPathsVisible();
    branches.forEach(({trace,line,node}, i) => {
      const traceProgress = interval(t,2400+i*1000,3400+i*1000);
      line.style.visibility = pathVisible ? "visible" : "hidden";
      trace.setAttribute("stroke-dashoffset", 1-traceProgress);
      node.style.visibility = t >= 2400+i*1000 ? "visible" : "hidden";
    });
    const expand = smooth(interval(t,5400,7200));
    bracket.style.visibility = expand > 0 ? "visible" : "hidden";
    $("scope-label").style.visibility = expand > 0 ? "visible" : "hidden";
    if (reviewRect) {
      const {width,top,bottom} = reviewRect;
      const edge = 8, right = width-edge;
      const end = mix(top+10,bottom,expand);
      bracket.setAttribute("d","M "+(edge+12)+" "+top+" H "+edge+" V "+end+" H "+(edge+12)+" M "+(right-12)+" "+top+" H "+right+" V "+end+" H "+(right-12));
    }
    $("review-question").style.visibility = t >= 7200 ? "visible" : "hidden";
    $("review-question").style.opacity = interval(t,7200,9000);
  }
  if (name === "record") {
    const progress = state.reduced_motion ? 1 : p;
    paintMatrix(progress);
    factory.style.transform = 'scale('+mix(1,.78,smooth(progress))+')';
  }
  const alpha = pairOpacity();
  pairEvent.style.opacity = alpha;
  pairRaw.style.opacity = 1-alpha;
  pairEvent.setAttribute("aria-hidden", String(alpha < .5));
  pairRaw.setAttribute("aria-hidden", String(alpha >= .5));
}

function renderState() {
  $("previous").disabled = pageIndex() === 0;
  $("next").disabled = pageIndex() === pageOrder.length-1;
  Object.assign($("lesson-main").dataset, {
    page: state.page, scene: scene()?.scene_id ?? "", representation: state.representation, proposedBoundary: state.proposed_boundary,
    workedCase: state.worked_case, executionState: state.execution_state, evidenceStatus: state.evidence_status,
    inspectionCard: state.inspection_card, sceneEpoch: state.scene_epoch, reducedMotion: state.reduced_motion
  });
  paint();
  scheduleNotesState();
}
function cancelClock() {
  if (clockHandle !== null) cancelAnimationFrame(clockHandle);
  clockHandle = null;
  state.scene_epoch++;
  state.motion = "paused";
}
function finishBeat() {
  cancelClock();
  state.elapsed_ms = duration();
  state.phase = "final";
  renderState();
}
function pauseClock() {
  if (state.motion !== "playing") return;
  state.elapsed_ms = Math.min(duration(),Math.max(state.elapsed_ms,performance.now()-startTime));
  if (state.elapsed_ms >= duration()) return finishBeat();
  cancelClock();
  renderState();
}
function startClock() {
  if (state.motion === "playing" || state.phase === "final") return;
  if (state.reduced_motion || (state.page === "S003" && narrow.matches)) return finishBeat();
  if (document.hidden) return;
  const epoch = state.scene_epoch;
  state.phase = "transitioning";
  state.motion = "playing";
  startTime = performance.now()-state.elapsed_ms;
  function tick(now) {
    if (epoch !== state.scene_epoch || state.motion !== "playing") return;
    state.elapsed_ms = Math.max(state.elapsed_ms,Math.min(duration(),now-startTime));
    if (state.elapsed_ms >= duration()) return finishBeat();
    paint();
    clockHandle = requestAnimationFrame(tick);
  }
  renderState();
  clockHandle = requestAnimationFrame(tick);
}

const visuals = [
  { section:"Factory orientation", subtitle:scenes[0].on_screen_copy[1], figure:"Fictional production environment", symbol:"factory", context:"Meridian", legend:"Illustrative information flow", detail:scenes[0].on_screen_copy[2] },
  { section:"Record inspection", subtitle:scenes[1].on_screen_copy[0], figure:"Quality inspection and worker awareness", symbol:"camera", legend:"Illustrative derivation", detail:scenes[1].on_screen_copy[3] },
  { section:"Path review", subtitle:"Worked example: Camera", figure:"Proposed main route", symbol:"paths", legend:"Possible path: verify · Possible copy: verify" },
  { section:"Representation comparison", subtitle:scenes[3].on_screen_copy[1], figure:"Worked example: Camera", symbol:"camera", legend:"No transfer authorized", detail:scenes[3].on_screen_copy[3] },
  { section:"Decision record", subtitle:scenes[4].on_screen_copy[4], figure:scenes[4].on_screen_copy[0], symbol:"table", legend:"Record the same decision", detail:scenes[4].on_screen_copy[3] }
];
function placeReadingPanel() {
  if (!panel || narrow.matches) return;
  const edge = $("diagram").getBoundingClientRect().right;
  $("reading-panel").style.setProperty("--diagram-right", (innerWidth-edge+12)+"px");
}
function layout() {
  if (!scene()) return;
  placeReadingPanel();
  layoutWires();
  if (state.page === "S005") measureMatrix();
  paint();
}
function renderScene() {
  const i = sceneIndex();
  const current = scene();
  const visual = visuals[i];
  const name = boards[i];
  const board = $(name);
  for (const other of boards) {
    show(other, other === name);
    groups[other].style.display = other === name ? "" : "none";
  }
  text("scene-section", i === 0 ? current.on_screen_copy[0] : visual.section);
  text("scene-title", current.headline);
  text("scene-subtitle", visual.subtitle);
  text("position", "Scene " + (i+1) + " of " + order.length);
  $("progress").setAttribute("aria-label", $("position").textContent + " · " + visual.section);
  [...document.querySelector(".progress-track").children].forEach((bar,n) => {
    bar.className = n === i ? "current" : n < i ? "visited" : "";
  });
  text("figure-title", visual.figure);
  text("figure-context", visual.context || "");
  $("figure-icon").setAttribute("href","#i-"+visual.symbol);
  text("legend-text", visual.legend);
  document.querySelector(".legend").classList.toggle("possible",i === 2);
  text("learner-question", current.learner_question);
  text("focus-detail", visual.detail || "");
  text("evidence", current.evidence_or_simulation_label);
  text("terms-title", i === 4 ? "Boundary categories" : "Key terms");
  $("definitions").replaceChildren(...current.definition_copy.map(definition => {
    const idx = definition.indexOf(":");
    const term = el("div","term");
    term.append(el("dt","",definition.slice(0,idx+1)), " ", el("dd","",definition.slice(idx+1).trim()));
    return term;
  }));
  show("inspector", i === 1);
  show("compare-feedback", i === 3);
  show("path-summary", i >= 3);
  show("rule", i >= 3);
  show("proposal", i === 4);
  show("full-record", i === 4);
  text("rep-feedback", "");
  board.prepend(wireLayer);
  const factorySlot = i === 0 ? $("factory-home") : board.querySelector('[data-slot="factory"]');
  factorySlot.append(factory);
  const rawSlot = board.querySelector('[data-slot="raw"]');
  const pairSlot = board.querySelector('[data-slot="pair"]');
  if (rawSlot) rawSlot.append(rawTile);
  if (pairSlot) pairSlot.append(pair);
  factory.style.transform = "";
  rawTile.style.transform = "";
  pair.style.opacity = "";
  (i === 2 ? $("review-stop") : i === 3 ? $("comparison-stop") : $("figure-stop")).append(stop);
  updateChoices();
  layout();
  renderState();
}
function focusPage() {
  const intro = introPages[state.page];
  $(intro ? state.page + "-title" : "scene-title").focus({ preventScroll: true });
  $("lesson-main").scrollTop = 0;
  window.scrollTo(0,0);
  announce(intro?.title ?? scene().title);
}
function enterPage(index, forward) {
  closePanel(false);
  cancelClock();
  state.page = pageOrder[index];
  const intro = introPages[state.page];
  show("front-matter", Boolean(intro));
  show("scene-content", !intro);
  for (const id of introOrder) {
    const active = state.page === id;
    show(id + "-page", active);
    $(id + "-page").classList.toggle("front-entering", active && forward);
  }
  $("skip-to-lesson").setAttribute("href", intro ? "#" + state.page + "-title" : "#scene-title");
  if (intro) {
    state.phase = "final";
    state.elapsed_ms = 0;
    if (state.page === "cover") {
      factory.style.transform = "";
      $("cover-machine").append(factory);
    }
    renderState();
    return;
  }
  if (state.page === "S004") {
    fadeFrom = 0;
    if (!comparisonVisited) {
      state.representation = "minimized_proposal";
      comparisonVisited = true;
    }
  }
  const animate = forward && (state.page !== "S004" || candidate());
  state.phase = animate ? "initial" : "final";
  state.elapsed_ms = animate ? 0 : duration();
  renderScene();
  if (animate) startClock();
}
function navigate(offset) {
  const next = pageIndex()+offset;
  if (next < 0 || next >= pageOrder.length) return;
  enterPage(next, offset > 0);
  focusPage();
}
function chooseRepresentation(value) {
  if (state.page !== "S004" || state.representation === value) return;
  fadeFrom = pairOpacity();
  cancelClock();
  state.representation = value;
  state.proposed_boundary = "unset";
  state.phase = "transitioning";
  state.elapsed_ms = 0;
  text("rep-feedback", copy.representationChanged);
  updateChoices();
  startClock();
  scheduleNotesState();
}
function chooseBoundary() {
  if (state.page !== "S005") return;
  finishBeat();
  state.proposed_boundary = $("boundary").value;
  updateChoices();
  layout();
  renderState();
}
function setReduced(value) {
  state.reduced_motion = value;
  if (value && state.phase !== "final") finishBeat();
  else renderState();
}

function closePanel(restore = true) {
  if (!panel) return;
  const { opener } = panel;
  panel = null;
  state.inspection_card = "none";
  $("lesson-main").dataset.inspectionCard = "none";
  opener.setAttribute("aria-expanded","false");
  show("reading-panel",false);
  if (restore) opener.focus();
  scheduleNotesState();
}
function addParagraph(root, title, content, className) {
  root.append(el("h3","",title),el("p",className || "",content));
}
function openPanel(kind, opener, key) {
  if (panel && panel.opener === opener) return closePanel();
  closePanel(false);
  if (state.phase !== "final") finishBeat();
  panel = {kind,opener};
  const box = $("reading-panel");
  box.dataset.kind = kind;
  placeReadingPanel();
  const body = $("panel-body");
  body.replaceChildren();
  if (kind === "stream") {
    state.inspection_card = key;
    const card = cards[key];
    text("panel-title",card.name);
    if (key === "defect_images") {
      const art = el("div","panel-image");
      art.append(component);
      body.append(art);
    }
    addParagraph(body,"Information",card.information);
    addParagraph(body,"Candidate",card.candidate);
    addParagraph(body,"Exposure question",card.question);
    body.append(el("p","qualification",copy.cardFooter));
    $("inspector").append(box);
  } else {
    text("panel-title","Full camera record");
    const values = { ...fullRecord, data_item:representationLabel(), raw_or_derived:candidate() ? "Derived candidate" : "Raw", boundary_category:categories[state.proposed_boundary].label };
    let list = el("dl");
    body.append(list);
    for (const [field,value] of Object.entries(values)) {
      if (field === "retention") {
        list = el("dl");
        body.append(el("p","definition-note",copy.outputDefinition),list);
      }
      const item = el("div","record-field");
      item.append(el("dt","",field),el("dd","",value));
      item.dataset.field = field;
      list.append(item);
    }
    $("diagram").after(box);
  }
  opener.setAttribute("aria-expanded","true");
  $("lesson-main").dataset.inspectionCard = state.inspection_card;
  box.hidden = false;
  box.scrollTop = 0;
  $("close-panel").focus();
  scheduleNotesState();
}

function createNotesSession() {
  try {
    const presentationSessionId = crypto.randomUUID();
    const channel = new BroadcastChannel(notesChannelName(presentationSessionId));
    return { presentationSessionId, channel };
  } catch {
    return null;
  }
}

const notesSession = createNotesSession();
let notesTab = null;
let lastNotesState = null;
let lastNotesKey = null;
let notesStateQueued = false;

function sendNotesState(reply = false) {
  const projection = {
    sceneId: state.page,
    representation: state.representation,
    proposedBoundary: state.proposed_boundary,
    panelKind: panel?.kind ?? "none",
    inspectionCard: state.inspection_card,
    reviewSettled: state.page === "S003" && state.phase === "final"
  };
  const key = JSON.stringify(projection);
  const changed = key !== lastNotesKey;
  if (changed) {
    lastNotesKey = key;
    lastNotesState = {
      type: "STATE",
      schemaVersion: notesSchemaVersion,
      notesVersion,
      presentationSessionId: notesSession.presentationSessionId,
      sequence: lastNotesState ? lastNotesState.sequence + 1 : 0,
      ...projection
    };
  }
  if (changed || reply) notesSession.channel.postMessage(lastNotesState);
}

function scheduleNotesState() {
  if (!notesSession || notesStateQueued) return;
  notesStateQueued = true;
  // Panel switches and category changes can perform several synchronous updates.
  queueMicrotask(() => {
    notesStateQueued = false;
    sendNotesState();
  });
}

function openSpeakerNotes() {
  if (!notesSession) {
    text("notes-open-status", notesText.unsupported);
    return;
  }
  const sessionId = notesSession.presentationSessionId;
  if (!notesTab || notesTab.closed) {
    try {
      const appUrl = new URL(import.meta.url);
      const notesUrl = new URL("./speaker-notes.html", appUrl);
      notesUrl.search = appUrl.search;
      notesUrl.hash = "session=" + sessionId;
      notesTab = window.open(notesUrl.href, "spc-l02-speaker-notes-" + sessionId);
    } catch {
      notesTab = null;
    }
  }
  text("notes-open-status", notesTab ? "" : notesText.blocked);
  notesTab?.focus();
}

if (notesSession) {
  notesSession.channel.addEventListener("message", ({ data }) => {
    if (data?.type === "REQUEST_STATE" && data.presentationSessionId === notesSession.presentationSessionId &&
        Number.isSafeInteger(data.schemaVersion) && typeof data.notesVersion === "string") sendNotesState(true);
  });
  window.addEventListener("pagehide", () => {
    notesSession.channel.postMessage({
      type: "SOURCE_CLOSING", presentationSessionId: notesSession.presentationSessionId
    });
  });
}

$("previous").addEventListener("click", () => navigate(-1));
$("next").addEventListener("click", () => navigate(1));
$("notes").addEventListener("click", openSpeakerNotes);
$("full-record").addEventListener("click",() => openPanel("record",$("full-record")));
$("close-panel").addEventListener("click",() => closePanel());
$("boundary").addEventListener("change",chooseBoundary);
for (const radio of all('[name="representation"]')) {
  radio.addEventListener("change",() => chooseRepresentation(radio.value));
}
systemMotion.addEventListener("change", event => setReduced(event.matches));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseClock();
  else startClock();
});
document.addEventListener("keydown",event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === "Escape" && panel) { event.preventDefault(); closePanel(); return; }
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  const target = event.target;
  const inLesson = target === document.body || target === document.documentElement || $("lesson-main").contains(target);
  const onControl = target.closest('button, a, input, select, textarea, label, summary, [contenteditable]:not([contenteditable="false"]), [role="dialog"]');
  if (!$("controls").contains(target) && (!inLesson || onControl)) return;
  event.preventDefault();
  navigate(event.key === "ArrowRight" ? 1 : -1);
});
narrow.addEventListener("change",() => {
  if (narrow.matches && state.page === "S003" && state.phase === "transitioning") finishBeat();
  layout();
});
let diagramWidth = 0;
new ResizeObserver(entries => {
  const width = entries[0].contentRect.width;
  if (width === diagramWidth) return;
  diagramWidth = width;
  layout();
}).observe($("diagram"));
show("lesson-main",true);
show("controls",true);
for (const [id, page] of Object.entries(introPages)) text(id + "-title", page.title);
enterPage(0, true);
show("offline-fallback",false);
