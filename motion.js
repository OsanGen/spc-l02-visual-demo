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

// Carry the actual pose, even if Next interrupts the macro shot. The agenda
// underneath is complete and needs no video to remain visible.
function agenda({get,old,each,box}) {
  const cell = get(".machine"), to = box(cell);
  const width = Math.min(to.w,to.h*1.5);
  const film = old(".bay video.showing");
  const from = box(film || old(".bay"));
  if (film?.readyState >= 2) {
    const frame = document.createElement("canvas");
    frame.width = film.videoWidth;
    frame.height = film.videoHeight;
    frame.getContext("2d").drawImage(film,0,0);
    frame.style.borderRadius = getComputedStyle(film).borderRadius;
    layer(frame,from);
    const move = `translate(${to.cx-from.cx}px,${to.cy-from.cy}px) scale(${width/from.w})`;
    play(frame,[{transform:"none"},{transform:move}],1030,0,glide);
    play(frame,[{opacity:1},{opacity:1,offset:.6},{opacity:0}],1030,0,"linear");
    appear(cell,618,412);
  }
  dock(cell,from,to,1030,from.w/width);
  appear(get("h1"),530,340);
  each(".stations li",(station,i)=>{
    const delay = 490+115*i;
    if (i) appear(station.querySelector(".object"),delay,400,23);
    appear(station.querySelector(".sequence span"),delay+65,340);
    const line = station.querySelector(".sequence i");
    if (line) draw(line,390,delay+105,station.closest(".compact"));
    appear(station.querySelector("strong"),delay+115,350,11);
  });
  play(get(".sequence span"),[{borderColor:"transparent"},{borderColor:"#20242b"}],250,1320);
}

function streams({get,old,each,box}) {
  const camera = get(".lens"), from = box(old(".lens")), to = box(camera);
  dock(camera,from,to,450,Math.min(from.w,from.h*1.5)/to.w);
  each(".bench figure",(figure,i)=>{
    if (i) play(figure.querySelector(".object"),[
      {opacity:0,transform:"translateY(17px) scale(.9)"},
      {opacity:1,transform:"translateY(-2px) scale(1.012)",offset:.75},
      {opacity:1,transform:"none"}
    ],560,140+i*100);
    appear(figure.querySelector("figcaption"),140+i*45,330,12);
  });
  appear(get(".row-titles"),185,330);
}

// Take a frozen copy of the visible lens before the player moves or pauses.
function photograph(host) {
  const film = host.querySelector("video.showing");
  if (!film || film.readyState < 2) return host.querySelector("img").cloneNode();
  const image = document.createElement("canvas");
  image.width = film.videoWidth;
  image.height = film.videoHeight;
  image.getContext("2d").drawImage(film,0,0);
  return image;
}

function throughLens({get,old,each,box}) {
  // Align the optical centre with the gear in the elevated view.
  const lens = old(".lens"), start = box(lens), frame = box(get(".capture"));
  const targetX = frame.x+frame.w*.405, targetY = frame.y+frame.h*.35;
  const dx = targetX-(start.x+start.w*.3), dy = targetY-(start.y+start.h*.48);
  const zoom = frame.w*.24/(start.w*.26);
  const match = `translate(${dx}px,${dy}px) scale(${zoom})`;
  if (lens.querySelector("img").naturalWidth && get(".frame img").naturalWidth) {
    for (const item of old(".bench").querySelectorAll(".exhibit:not(.lens)")) {
      play(layer(photograph(item),box(item)),[{opacity:1},{opacity:0}],245);
    }
    const cut = layer(photograph(lens),start);
    cut.style.transformOrigin = "30% 48%";
    play(cut,[
      {opacity:1,transform:"translate(0,0) scale(1)",clipPath:"circle(88% at 30% 48%)"},
      {opacity:1,transform:match,clipPath:"circle(14% at 30% 48%)",offset:.74},
      {opacity:0,transform:match,clipPath:"circle(14% at 30% 48%)"}
    ],650,0,"ease-in-out");
    play(get(".capture"),[
      {clipPath:"circle(0% at 40.5% 35%)"},{clipPath:"circle(95% at 40.5% 35%)"}
    ],515,365,glide);
  }
  play(get(".optic"),[{background:"#ffffff00"},{background:"#ffffff52",offset:.33},{background:"#ffffff00"}],215,1920);
  each(".leaders g",(group,i)=>{
    const start = 2030+i*113;
    appear(group,start,150);
    play(group.querySelector("path"),[
      {strokeDasharray:"630",strokeDashoffset:630},{strokeDasharray:"630",strokeDashoffset:0}
    ],260,start);
  });
  each(".capture .label",(label,i)=>appear(label,2150+i*113,235));
  appear(get(".raw-caption"),775,275);
  each(".predict p",(el,i)=>appear(el,740+i*385,345,9));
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
  const unit = box(get(".edge"));
  const transform = `translate(${to.x+to.w*.76-glyph.cx}px,${to.y+to.h*.55-glyph.cy}px) scale(${to.w*.225/glyph.w},${to.h*.69/glyph.h})`;
  const chip = `translate(${unit.x+unit.w*.285-glyph.cx}px,${unit.y+unit.h*.565-glyph.cy}px) scale(.46)`;
  play(outline,[
    {opacity:0,transform},{opacity:1,transform,offset:.18},
    {opacity:1,transform:chip,offset:.51},
    {opacity:.3,transform:chip,offset:.59},
    {opacity:1,transform:"translate(0,0) scale(.76)",offset:.92},
    {opacity:0,transform:"translate(0,0) scale(.76)"}
  ],1210,660,"ease-in-out");
  appear(get(".output .icon"),1720,235);
  appear(get(".event-label span"),1820,360,11);
  appear(get(".output > span:last-child"),1960,300);
  appear(get(".event-footer"),2060,340,8);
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
  play(get(".cluster"),[
    {opacity:0,transform:"perspective(500px) translateY(-26px) rotateX(55deg)"},
    {opacity:1,transform:"perspective(500px) translateY(0) rotateX(0deg)"}
  ],515,1500,glide);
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
  play(get(".recipient .lock"),[
    {transform:"scale(.85)"},{transform:"scale(1.15)",offset:.54},{transform:"scale(1)"}
  ],355,1050);
  appear(get(".route-question"),1110,400,11);
}

function copies({get,each}) {
  // No animation at all on the upper assembly, including the stopped dot.
  draw(get(".seam"),395);
  appear(get(".review-copy"),50,280,8);
  appear(get(".tray"),290,205);
  each(".specimens > div",(label,i)=>appear(label,1230+i*277,340,11));
}

function access({get,each}) {
  // The three questions apply to the entire set. Never pair one store
  // with just one check during the transition from the specimen drawer.
  appear(get(".scope"),0,410);
  each(".checks figure",(row,i)=>{
    play(row.querySelector(".exhibit"),[
      {opacity:0,transform:"perspective(800px) translateY(35px) rotateX(18deg)"},
      {opacity:1,transform:"none"}
    ],660,130+i*125);
    appear(row.querySelector("figcaption"),430+i*120,355,10);
  });
}

function compare({get,each}) {
  each(".lane",lane=>{
    appear(lane.querySelector(".sample"),0,350);
    appear(lane.querySelector(".exposure"),85);
    draw(lane.querySelector(".line-terminal"),285,135);
    appear(lane.querySelector(".verdict"),315,345,8);
  });
  draw(get(".time-echo"),535,420);
  appear(get(".prompt"),665);
}

function proof({get,each}) {
  // Fit a striped sleeve over the existing stationary gate.
  const sleeve = get(".gate .sleeve");
  draw(sleeve,510,135,true);
  each(".verdict",(el,i)=>{
    appear(el.querySelector("p"),i*415,275);
    appear(el.querySelector("strong"),165+i*415,300,7);
  });
  appear(get(".prompt"),740,335);
}
function boundary({get,old,box,each}) {
  moveEvent(old,get,box,420);
  each(".positions figure",node=>{
    play(node.querySelector(".model"),[{opacity:0,transform:"translateY(22px) scale(.92)"},{opacity:1,transform:"none"}],680,155);
    appear(node.querySelector("figcaption"),355,350,8);
  });
  appear(get(".debate p"),240,315);
  appear(get(".gate"),195,240);
}
function record({get,old,box,each}) {
  const icon = get(".icon.event"), gate = get(".gate");
  dock(icon,box(old(".icon.event")),box(icon),460);
  dock(gate,box(old(".gate")),box(gate),470);
  appear(get(".entry .eyebrow"),70);
  each("dl > div",(row,i)=>{
    if (i===0 || i===4) {
      if (i) {
        appear(row.querySelector("b"),1190,340);
        appear(row.querySelector("dd span"),1280,340);
      } else appear(row.querySelector("dd"),475,335);
      appear(row.querySelector("dt"),i?1100:120,380);
    } else {
      play(row,[{opacity:0,transform:"translateY(18px)"},{opacity:1,transform:"none"}],455,225+i*206);
    }
  });
}
function defend({get,old,box}) {
  const gate = get(".gate");
  dock(gate,box(old(".gate")),box(gate),620);
  const origin = box(old(".entry")), desk = box(get(".closing-art"));
  const sheet = layer(old(".entry").cloneNode(true),origin);
  sheet.querySelector(".gate").style.visibility="hidden";
  const carry = `translate(${desk.x+.35*desk.w-origin.cx}px,${desk.y+.557*desk.h-origin.cy}px) perspective(820px) rotateX(57deg) rotateZ(-6deg) scale(${.128*desk.w/origin.w})`;
  play(sheet,[{transform:"none"},{transform:carry}],1030,0,glide);
  play(sheet,[{opacity:1},{opacity:1,offset:.67},{opacity:0}],1090,0,"linear");
  appear(get("h1"),375,440);
  play(get(".closing-art .exhibit"),[
    {opacity:0,transform:"scale(1.22)",clipPath:"inset(5% 21% 47% 20% round 4%)"},
    {opacity:1,offset:.42},
    {opacity:1,transform:"scale(1)",clipPath:"inset(0% 0% 0% 0% round 0%)"}
  ],1090,175,glide);
  appear(get(".final-hold .event-label"),630,300);
  appear(get(".final-hold .hold"),640,295);
  appear(get(".challenge"),800,420,13);
  appear(get(".handoff"),1060,420,9);
}

const scenes = {
  agenda,streams,raw:throughLens,event:derive,inference,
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
      play(mark,[{"--ink-length":"0%"},{"--ink-length":"100%"}],440,id==="record"?1225:115);
    }
    scenes[id]({get,old,each,box:geometry(paper)});
  } catch (error) {
    finish();
    console.error("Unable to animate", id, error);
  }
}
