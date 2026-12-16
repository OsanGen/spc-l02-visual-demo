import { slides } from "./scene-data.js?v=22";
import { compose } from "./stages.js?v=22";
import { enter, finish } from "./motion.js?v=22";
import { livingFactory } from "./living.js?v=22";
import { exhibits } from "./exhibits.js?v=22";

const $ = id => document.getElementById(id);
const main = $("lesson-main");
const paper = $("paper");
const viewport = $("show");
const previous = $("previous");
const next = $("next");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const chapters = ["Factory streams", "Camera record", "Possible copies", "Compare the routes", "Decision record"];
const pages = new Map();
const factory = livingFactory(main, reduced);
const models = exhibits(reduced);
let index = 0;
let channel;
try {
  channel = new BroadcastChannel("meridian-class2-story-v3");
  channel.onmessage = ({data}) => { if (data?.request) tellReader(); };
} catch { /* The separate, printable guide also works without synchronization. */ }
function tellReader() { channel?.postMessage({id: slides[index].id}); }

// Compose the destination and its neighbors only. Adjacent art decodes ahead
// of a press. The current frame is usable even if a request has not completed.
function prepare(i) {
  if (!slides[i]) return;
  if (!pages.has(i)) {
    const page = document.createElement("section");
    page.className = "slide " + slides[i].id;
    page.hidden = true;
    page.dataset.stop = slides[i].id;
    page.setAttribute("aria-labelledby", slides[i].id + "-title");
    page.innerHTML = compose(slides[i]);
    viewport.append(page);
    pages.set(i,page);
  }
  return pages.get(i);
}
main.addEventListener("error", ({target}) => {
  if (!(target instanceof HTMLImageElement)) return;
  const parent = target.parentElement;
  target.classList.add("missing");
  if (parent.querySelector(".fallback")) return;
  const label = document.createElement("span");
  label.className = "fallback";
  label.textContent = target.alt;
  parent.append(label);
},true);

function fit() {
  finish();
  models.settle();
  const w = main.clientWidth, h = main.clientHeight;
  const compact = w/h < 1.08;
  const width = compact ? 420 : 1280;
  const wide = w/h > 2 && h < 540;
  const height = wide ? 550 : 720;
  const inset = w < 760 || h < 500 ? 0 : 12;
  const scale = Math.min((w - inset * 2)/width, (h - inset * 2)/height);
  paper.classList.toggle("compact",compact);
  paper.style.setProperty("--scale",scale);
  paper.classList.toggle("wide",wide);
  paper.style.width = width+"px";
  paper.style.height = height+"px";
}

function display(i, initial=false) {
  if (i<0 || i>=slides.length || (!initial && index===i)) return;
  const forward = initial || i>index;
  const interrupted = finish();
  const outgoing = initial ? null : pages.get(index);
  const destination = prepare(i);
  index = i;
  const { id,title,chapter } = slides[i];
  const focus = document.activeElement;
  main.dataset.page = id;
  previous.disabled = i===0;
  next.disabled = i===slides.length-1;
  if (focus===previous && previous.disabled) next.focus({preventScroll:true});
  if (focus===next && next.disabled) previous.focus({preventScroll:true});
  const position = (i+1)+" of "+slides.length;
  $("position").textContent = position;
  $("chapter").textContent = chapter ? chapters[chapter-1] : (i ? "Overview" : "Fictional case");
  $("announcement").textContent = position + ". " + title;
  tellReader();
  destination.hidden = false;
  const animate = i !== 0 && forward && !reduced.matches && !interrupted && !document.hidden;
  if (animate) enter(outgoing,destination,id,paper);
  models.show(destination,animate);
  if (i === 0) factory.show(destination, initial);
  else if (outgoing?.classList.contains("cover")) factory.leave();
  if (outgoing) outgoing.hidden = true;
  prepare(i+1);
}

previous.addEventListener("click",()=>display(index-1));
next.addEventListener("click",()=>display(index+1));
document.addEventListener("keydown",e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
  const offset = {ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];
  if (e.repeat && (e.key==="Enter" || e.key===" ")) e.preventDefault();
  if (!offset) return;
  e.preventDefault();
  if (!e.repeat) display(index+offset);
});
reduced.addEventListener("change",finish);
document.addEventListener("visibilitychange",()=>{ if (document.hidden) finish(); });
window.addEventListener("resize",fit);
window.addEventListener("pageshow",tellReader);
document.querySelector("nav").hidden = paper.hidden = false;
fit();
display(0,true);
