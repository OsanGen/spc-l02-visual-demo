import { cards, categories, fullRecord, slides } from "./scene-data.js?v=21";

const find = id => document.getElementById(id);
function append(parent, tag, value, style) {
  const child = document.createElement(tag);
  if (style) child.className = style;
  if (value) child.textContent = value;
  parent.append(child);
  return child;
}

// A single continuous script is readable and printable without a running demo.
const stops = new Map();
const chapters = ["Opening", "Find the streams", "Inspect the frame", "Trace the copies",
  "Compare the routes", "Defend the decision"];
slides.forEach(({ id, title, chapter, script }, index) => {
  const section = append(find("scripts"), "section", null, "stop");
  section.id = id;
  const heading = append(section, "h2");
  append(heading, "span", String(index + 1).padStart(2, "0"), "number");
  append(heading, "span", title);
  append(section, "p", chapters[chapter], "chapter");
  for (const line of script.slice(0, -1)) append(section, "p", line);
  append(section, "p", script.at(-1), "cue");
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

// The reader never sends navigation instructions. An unavailable channel
// leaves all scripts intact, and a duplicate message preserves manual reading.
let current;
let channel;
function follow({ data }) {
  const stop = stops.get(data?.id);
  if (!stop || current === stop) return;
  current?.section.removeAttribute("aria-current");
  current = stop;
  stop.section.setAttribute("aria-current", "step");
  find("position").textContent = (stop.index + 1) + " of " + slides.length;
  stop.section.scrollIntoView({ block: "start" });
}

function connect() {
  if (channel || !("BroadcastChannel" in window)) return;
  try {
    channel = new BroadcastChannel("meridian-class2-story-v3");
    channel.addEventListener("message", follow);
    channel.postMessage({ request: true });
  } catch {
    disconnect();
  }
}

function disconnect() {
  channel?.close();
  channel = null;
}

connect();
window.addEventListener("pagehide", disconnect);
window.addEventListener("pageshow", connect);
