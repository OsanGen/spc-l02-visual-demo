// Each call authors a single entrance on the document timeline. The actual
// presentation is always complete underneath. No animation callback owns state.
const active = [];
const ease = "cubic-bezier(.22,.74,.2,1)";
const glide = "cubic-bezier(.55,.04,.18,1)";
const overlay = document.getElementById("transition");

export function finish() {
  const interrupted = active.some(a => a.playState === "running" || a.pending);
  for (const a of active) a.cancel();
  active.length = 0;
  overlay.replaceChildren();
  return interrupted;
}

function play(el, frames, duration, delay=0, easing=ease) {
  active.push(el.animate(frames, {duration, delay, easing, fill:"backwards"}));
}
function appear(el, delay=0, duration=310, rise=0) {
  if (!rise) return play(el,[{opacity:0},{opacity:1}],duration,delay);
  play(el, [{opacity:0,translate:`0 ${rise}px`},{opacity:1,translate:"0 0"}],duration,delay);
}
function draw(el, duration, delay=0, vertical=false) {
  play(el, [{clipPath:vertical?"inset(0 0 100% 0)":"inset(0 100% 0 0)"},
    {clipPath:"inset(0)"}], duration,delay);
}
function approach(track, delay, duration) {
  const dot = track.firstElementChild;
  const length = Math.max(0,track.clientWidth-dot.offsetWidth);
  // Monotone easing, the full dot ends short of the gate even at maximum travel.
  play(dot, [{transform:`translateX(-${length}px)`},{transform:"translateX(0)"}],duration,delay,glide);
}

// Express both pages in paper coordinates before hiding the outgoing page.
function geometry(paper) {
  const bounds = paper.getBoundingClientRect();
  const scale = bounds.width/paper.offsetWidth;
  return el => {
    const rect = el.getBoundingClientRect();
    const x = (rect.x-bounds.x)/scale, y = (rect.y-bounds.y)/scale;
    const w = rect.width/scale, h = rect.height/scale;
    return {x,y,w,h,cx:x+w/2,cy:y+h/2};
  };
}
function dock(el, from, to, duration, size=from.w/to.w) {
  if (!from.w || !to.w) return;
  const delta = `translate(${from.cx-to.cx}px,${from.cy-to.cy}px) scale(${size})`;
  play(el,[{transform:delta},{transform:"translate(0,0) scale(1)"}],duration,0,glide);
}
function layer(element, rect) {
  Object.assign(element.style,{
    position:"absolute",left:rect.x+"px",top:rect.y+"px",width:rect.w+"px",height:rect.h+"px",opacity:"0"
  });
  overlay.append(element);
  return element;
}

function opening({get}) {
  play(get(".bay"),[{transform:"scale(1.055)"},{transform:"scale(1)"}],860);
  play(get(".glass-sweep"), [
    {opacity:0,transform:"translateX(-280px)"},{opacity:.36,offset:.32},
    {opacity:.22,offset:.71},{opacity:0,transform:"translateX(590px)"}
  ],1060,120,"ease-in-out");
  play(get(".camera-beam"),[{opacity:0,transform:"scale(.2)"},{opacity:1,transform:"scale(1)"}],340,475);
  play(get(".camera-focus"),[{opacity:0,transform:"scale(1.33)"},{opacity:1,transform:"scale(1)"}],420,740);
  play(get(".camera-scan"),[
    {opacity:0,transform:"translateY(0)"},{opacity:1,offset:.14},
    {opacity:1,offset:.84},{opacity:0,transform:"translateY(632px)"}
  ],740,980,"ease-in-out");
  appear(get(".intro"),245,480,15);
  appear(get(".transfer"),1050,330,9);
  approach(get(".track"),1410,770);
  appear(get(".hold"),2060,290);
}

function agenda({get,old,each,box}) {
  const cell = get(".machine"), from = box(old(".machine")), to = box(cell);
  dock(cell,from,to,1030,from.w/Math.min(to.w,to.h*1.5));
  appear(get("h1"),530,340);
  each(".stations li",(station,i)=>{
    const delay = 490+115*i;
    if (i) appear(station.querySelector(".object"),delay,400,23);
    appear(station.querySelector(".sequence"),delay+65,340);
    appear(station.querySelector("strong"),delay+115,350,11);
  });
  play(get(".sequence span"),[{borderColor:"transparent"},{borderColor:"#20242b"}],250,1320);
}

function streams({get,old,each,box}) {
  const camera = get(".lens"), from = box(old(".lens")), to = box(camera);
  dock(camera,from,to,450,Math.min(from.w,from.h*1.5)/to.w);
  each(".bench figure",(figure,i)=>{
    if (i) appear(figure.querySelector(".object"),205+i*50,325,13);
    appear(figure.querySelector("figcaption"),140+i*45,330,12);
  });
  appear(get(".row-titles"),185,330);
}

function throughLens({get,old,each,box}) {
  // The lens centre in the original miniature and the gear centre in the
  // separately composed frame. Crop only the lens, never distort the scene.
  const lens = old(".lens"), start = box(lens), frame = box(get(".capture"));
  const targetX = frame.x+frame.w*.39, targetY = frame.y+frame.h*.405;
  const dx = targetX-(start.x+start.w*.28), dy = targetY-(start.y+start.h*.48);
  const zoom = frame.w*.24/(start.w*.26);
  const match = `translate(${dx}px,${dy}px) scale(${zoom})`;
  if (lens.naturalWidth && get(".frame").naturalWidth) {
    for (const item of old(".bench").querySelectorAll(".art:not(.lens)")) {
      play(layer(item.cloneNode(),box(item)),[{opacity:1},{opacity:0}],245);
    }
    const cut = layer(lens.cloneNode(),start);
    cut.style.transformOrigin = "28% 48%";
    play(cut,[
      {opacity:1,transform:"translate(0,0) scale(1)",clipPath:"circle(88% at 28% 48%)"},
      {opacity:1,transform:match,clipPath:"circle(14% at 28% 48%)",offset:.74},
      {opacity:0,transform:match,clipPath:"circle(14% at 28% 48%)"}
    ],650,0,"ease-in-out");
    play(get(".capture"),[
      {clipPath:"circle(0% at 39% 40.5%)"},{clipPath:"circle(95% at 39% 40.5%)"}
    ],515,365,glide);
  }
  each(".leaders g",(group,i)=>{
    const start = 805+i*180;
    appear(group,start,150);
    play(group.querySelector("path"),[
      {strokeDasharray:"380",strokeDashoffset:380},{strokeDasharray:"380",strokeDashoffset:0}
    ],260,start);
  });
  each(".capture .label",(label,i)=>appear(label,935+i*180,235));
  appear(get(".raw-caption"),775,275);
  each(".predict p",(el,i)=>appear(el,705+i*295,345,9));
}

function derive({get,old,box}) {
  const image = get(".frame"), from = box(old(".frame")), to = box(image);
  dock(image,from,to,555);
  appear(get(".local-rule > span:first-child"),360,305);
  appear(get(".derive figcaption"),495,270);
  draw(get(".local-link"),300,565);
  appear(get(".edge-unit"),710,420,18);
  draw(get(".output-link"),275,1210);
  // From the full worker observation area, carry just four corners to
  // the output glyph. The picture remains at the factory throughout.
  const glyph = box(get(".output .icon"));
  const outline = layer(document.createElement("i"),glyph);
  outline.className = "observation";
  const transform = `translate(${to.x+to.w*.865-glyph.cx}px,${to.y+to.h*.53-glyph.cy}px) scale(${to.w*.23/glyph.w},${to.h*.91/glyph.h})`;
  play(outline,[
    {opacity:0,transform},{opacity:1,transform,offset:.18},
    {opacity:1,transform:"translate(0,0) scale(.76)",offset:.85},
    {opacity:0,transform:"translate(0,0) scale(.76)"}
  ],825,995,"ease-in-out");
  appear(get(".output .icon"),1590,235);
  appear(get(".event-label span"),1650,360,11);
  appear(get(".output > span:last-child"),1770,300);
  appear(get(".event-footer"),1850,340,8);
}

// Carry both words and glyph between different line breaks. Move the
// real type in two groups to avoid a font-size jump or a duplicate label.
function moveEvent(old, get, box, duration) {
  for (const selector of [".icon.event",".phrase span:first-child",".phrase span:last-child"]) {
    const el = get(selector);
    dock(el,box(old(selector)),box(el),duration);
  }
}

function inference({get,old,each,box}) {
  moveEvent(old,get,box,450);
  appear(get(".context > span + span"),420,245);
  appear(get(".ticks"),230,270);
  each(".day",(day,i)=>{
    const t = 450+i*400;
    appear(day.querySelector("span"),240+i*65,270);
    draw(day.querySelector(".rail"),290,185+i*50);
    appear(day.querySelector("b"),t,230,6);
    play(day.querySelector("i"),[{opacity:0,scale:".45"},{opacity:1,scale:"1"}],285,t);
  });
  draw(get(".cluster"),360,1650,true);
  appear(get(".insight"),1750,355,12);
  appear(get(".prompt"),1940,310,9);
}

function route({get}) {
  // Dock the mint event above the proposal. Its path ends at the near edge.
  appear(get(".factory-pair"),0,385,14);
  appear(get(".outbound .event-label"),160,315,12);
  appear(get(".outbound > span:last-child"),200);
  appear(get(".track"),220);
  approach(get(".track"),375,805);
  appear(get(".recipient"),850,360);
  appear(get(".route-question"),1110,400,11);
}

function copies({get,each}) {
  // No animation at all on the upper assembly, including the stopped dot.
  draw(get(".seam"),395);
  appear(get(".review-copy"),50,280,8);
  appear(get(".tray"),175,225);
  play(get(".fascia"),[{transform:"translateY(0)"},{transform:"translateY(-102%)"}],650,400,glide);
  play(get(".tray .art"),[{transform:"translateY(-12%)"},{transform:"translateY(0)"}],625,450,glide);
  each(".specimens > div",(label,i)=>appear(label,1040+i*345,340,11));
}

function access({get,old,each,box}) {
  const specimens = old(".specimens").children;
  each(".checks figure",(row,i)=>{
    const object = row.querySelector("img");
    const from = box(specimens[i]), to = box(object);
    dock(object,{cx:from.cx,cy:from.y-from.w*.5},to,580,.45);
    appear(object,0,365);
    appear(row.querySelector("figcaption"),320,355,10);
  });
  appear(get(".scope"),525,355,8);
}

function compare({get,each}) {
  each(".lane",lane=>{
    appear(lane.querySelector(".sample"),0,350);
    appear(lane.querySelector(".exposure"),85);
    draw(lane.querySelector(".line-terminal"),285,135);
    appear(lane.querySelector(".verdict"),315,345,8);
  });
  appear(get(".prompt"),465);
}

function proof({get,each}) {
  // Only the new conditions and the two distinct results are introduced.
  each(".verdict",(el,i)=>{
    appear(el.querySelector("p"),i*415,275);
    appear(el.querySelector("strong"),165+i*415,300,7);
  });
  appear(get(".prompt"),740,335);
}
function boundary({get,old,box}) {
  moveEvent(old,get,box,420);
  appear(get(".positions"),300,330);
  appear(get(".debate p"),240,315);
  appear(get(".gate"),195,240);
}
function record({get,old,box,each}) {
  const icon = get(".icon.event"), gate = get(".gate");
  dock(icon,box(old(".icon.event")),box(icon),460);
  dock(gate,box(old(".gate")),box(gate),470);
  appear(get(".entry .eyebrow"),70);
  each("dl > div",(row,i)=>{
    if (i!==0 && i!==4) appear(row,265+i*80,290);
  });
  appear(get("dd"),250);
  each("dl > div:last-child dt, dd b, dd span",el=>appear(el,395,265));
}
function defend({get,old,box}) {
  const gate = get(".gate");
  dock(gate,box(old(".gate")),box(gate),540);
  // A single optical pullback on the review display. The clip protects
  // the objective and the masthead, even in the compact composition.
  play(get(".closing-art img"),[
    {transform:"scale(1.88)",clipPath:"inset(6% 23% 52% 32% round 4%)"},
    {transform:"scale(1)",clipPath:"inset(0% 0% 0% 0% round 0%)"}
  ],910,0,glide);
  appear(get(".final-hold .event-label"),490,300);
  appear(get(".final-hold .hold"),505,295);
  appear(get(".challenge"),410,430,13);
  appear(get(".handoff"),870,420,9);
}

const scenes = {
  cover:opening,agenda,streams,raw:throughLens,event:derive,inference,
  route,copies,access,compare,proof,boundary,record,defend
};
export function enter(source, destination, id, paper) {
  if (!Element.prototype.animate || destination.querySelector(".missing")) return;
  const get = selector => destination.querySelector(selector);
  const old = selector => source.querySelector(selector);
  const each = (selector,fn) => destination.querySelectorAll(selector).forEach(fn);
  try {
    const mark = get("mark");
    if (mark && CSS.registerProperty) {
      play(mark,[{"--ink-length":"0%"},{"--ink-length":"100%"}],440,id==="record"?700:115);
    }
    scenes[id]({get,old,each,box:geometry(paper)});
  } catch (error) {
    finish();
    console.error("Unable to animate", id, error);
  }
}
