import { cards, categories, fullRecord, slides } from "./scene-data.js?v=23";

const find = id => document.getElementById(id);
function append(parent, tag, value, style) {
  const child = document.createElement(tag);
  if (style) child.className = style;
  if (value) child.textContent = value;
  parent.append(child);
  return child;
}

// Each stop contains only the spoken paragraphs, in reading order.
// Stop numbers and titles stay in the controls. The final paragraph is spoken too.
const stops = new Map();
slides.forEach(({ id, script }, index) => {
  const section = append(find("scripts"), "section", null, "stop");
  section.id = id;
  script.forEach((line, i) => append(section, "p", line, i === script.length - 1 ? "cue" : ""));
  stops.set(id, { section, index });
});

for (const { name, information, candidate, question } of Object.values(cards)) {
  const article = append(find("streams-reference"), "article");
  append(article, "h3", name);
  append(article, "p", information + " " + candidate);
  append(article, "p", question, "question");
}

function definition(list, label, value) {
  const row = append(list, "div");
  append(row, "dt", label);
  append(row, "dd", value);
}

for (const { label, feedback } of Object.values(categories)) {
  definition(find("categories"), label, feedback);
}
for (const [key, value] of Object.entries(fullRecord)) {
  const label = key.charAt(0).toUpperCase() + key.slice(1).replaceAll("_", " ");
  definition(find("record-fields"), label, value);
}

// The live reader follows the controller. Manual navigation never writes to it.
const params = new URL(location.href).searchParams;
const session = params.get("session");
const protocol = "meridian-c02-notes-v2:" + new URL(".", location.href).pathname;
const jump = find("jump"), statusLine = find("link-status"), main = document.querySelector("main");
const sources = new Map();
let channel, timer, current, manual = false, scale = 24;
for (const [id, {index}] of stops) {
  jump.add(new Option(String(index+1).padStart(2,"0")+"  "+slides[index].title,id));
}
jump.add(new Option("Reference · Streams, categories and matrix","reference"));
function status(label) {
  if (statusLine.textContent !== label) statusLine.textContent = label;
  statusLine.dataset.live = String(label === "Following");
}
function show(id, force=false) {
  if ((!stops.has(id) && id!=="reference") || (!force && current===id)) return;
  current=id;
  main.dataset.mode = id === "reference" ? "reference" : "script";
  jump.value=id;
  for (const [key,{section}] of stops) {
    if (key===id) section.setAttribute("aria-current","step");
    else section.removeAttribute("aria-current");
  }
  find("position").textContent = id==="reference" ? "Reference" : (stops.get(id).index+1)+" of "+slides.length;
  window.scrollTo(0,0);
}
function manualRead(id) {
  manual=true;
  status("Manual");
  show(id,true);
}
function resolve() {
  const now=performance.now();
  for (const [key,val] of sources) if (now-val.seen>8500) sources.delete(key);
  if (manual) return;
  if (sources.size===0) { status("Waiting for demo"); return; }
  if (sources.size>1) { status("Multiple demos · choose manually"); return; }
  const {id} = sources.values().next().value;
  if (!stops.has(id)) { status("Unknown stop · reconnect"); return; }
  show(id);
  status("Following");
}
function receive({data}) {
  if (!data || typeof data.instance!=="string" || (session && session!==data.session)) return;
  if (data.bye) sources.delete(data.instance);
  else {
    if (!Number.isSafeInteger(data.seq) || data.seq<1 || data.seq<=sources.get(data.instance)?.seq) return;
    sources.set(data.instance,{seq:data.seq, id:data.id, seen:performance.now()});
  }
  resolve();
}
function refresh() {
  resolve();
  try { channel?.postMessage({request:true,session}); }
  catch { disconnect(); manualRead(current); }
}
function disconnect() {
  clearInterval(timer);
  channel?.close();
  channel=null;
  sources.clear();
}
function connect() {
  disconnect();
  manual=false;
  try {
    channel = new BroadcastChannel(protocol);
    channel.onmessage = receive;
    refresh();
    if (channel) timer=setInterval(refresh,3000);
  } catch { manualRead(current); }
}
find("manual").onclick=()=>manualRead(current);
jump.onchange=()=>manualRead(jump.value);
find("reconnect").onclick=connect;
function resize(value) {
  scale=Math.min(40,Math.max(18,value));
  main.style.setProperty("--read-size",scale+"px");
}
find("smaller").onclick=()=>resize(scale-2);
find("larger").onclick=()=>resize(scale+2);
find("normal").onclick=()=>resize(24);
const initial = params.get("slide");
show(stops.has(initial) ? initial : slides[0].id);
connect();
window.addEventListener("pagehide",disconnect);
window.addEventListener("pageshow",()=>{if(!manual && !channel) connect();});
document.addEventListener("visibilitychange",()=>{if (!document.hidden && channel) refresh();});
