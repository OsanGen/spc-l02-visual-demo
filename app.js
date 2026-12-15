import {
  slides, cards, categories, fullRecord, copy,
  notesChannelName, notesSchemaVersion, notesText, notesVersion
} from "./scene-data.js?v=14";
import { art, lessonPage } from "./stages.js?v=14";

const $ = id => document.getElementById(id);
const all = selector => document.querySelectorAll(selector);
const text = (id, content) => { $(id).textContent = content; };
const lesson = $("lesson-main");
const dialog = $("reading-panel");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const chapters = ["Fictional case", "Factory streams", "Camera record", "Possible copies", "Candidate event", "Decision record"];
const state = {
  page: "cover", representation: "minimized_proposal", proposedBoundary: "unset",
  inspectionCard: "none", reviewSettled: false
};
const pageIndex = () => slides.findIndex(slide => slide.id === state.page);
const candidate = () => state.representation === "minimized_proposal";
const item = () => candidate() ? "Occupancy event" : "Raw camera record";
let panel = null;

function updateChoices() {
  const category = categories[state.proposedBoundary];
  lesson.dataset.representation = state.representation;
  lesson.dataset.proposedBoundary = state.proposedBoundary;
  for (const node of all("[data-item]")) {
    node.textContent = node.closest(".front-subtitle") ? item().toLowerCase() : item();
  }
  for (const node of all("[data-category]")) node.textContent = category.label;
  for (const node of all("[data-hold]")) {
    node.textContent = state.proposedBoundary === "prohibited" ? "Do not transfer for this use" : "Transfer held";
  }
  for (const node of all("[data-status]")) {
    node.textContent = state.proposedBoundary === "prohibited" ? copy.prohibited : copy.held;
  }
  for (const input of all('[name="representation"]')) input.checked = input.value === state.representation;
  for (const button of all("[data-boundary]")) {
    button.setAttribute("aria-pressed", button.dataset.boundary === state.proposedBoundary);
  }
  text("processing", candidate() ? "Derive an event locally" : "Keep all video detail");
  text("rep-feedback", candidate() ? "Only the proposed event would leave." : "The recipient would see the full scene.");
  text("proposal-feedback", category.feedback);
  scheduleNotesState();
}

function enter(index, forward, initial = false) {
  if (index < 0 || index >= slides.length || panel) return;
  const { id, chapter, title } = slides[index];
  $(state.page + "-page").hidden = true;
  state.page = id;
  state.reviewSettled = id === "copies" && (!forward || reduced.matches);
  lesson.dataset.page = id;
  const page = $(id + "-page");
  page.classList.toggle("front-entering", forward);
  page.hidden = false;
  $("skip-to-lesson").href = "#" + id + "-title";
  $("previous").disabled = index === 0;
  $("next").disabled = index === slides.length - 1;
  const position = `Slide ${index + 1} of ${slides.length}`;
  text("position", position);
  text("chapter", chapters[chapter]);
  document.querySelector(".progress-track i").style.width = ((index + 1) / slides.length * 100) + "%";
  if (!initial) {
    $(id + "-title").focus({ preventScroll: true });
    text("announcement", position + ". " + title);
  }
  lesson.scrollTop = 0;
  scheduleNotesState();
}

// The second part of the script accompanies the final branch reveal.
function settleCopies() {
  if (state.page === "copies") {
    state.reviewSettled = true;
    scheduleNotesState();
  }
}

function openPanel(opener) {
  const key = opener.dataset.stream;
  const body = $("panel-body");
  panel = { kind: key ? "stream" : "record", opener };
  state.inspectionCard = key || "none";
  if (key) {
    const card = cards[key];
    text("panel-title", card.name);
    body.innerHTML = `${key === "defect_images" ? '<div class="panel-image">' + art("A002") + '</div>' : ""}
      <h3>Information</h3><p>${card.information}</p>
      <h3>Candidate</h3><p>${card.candidate}</p>
      <h3>Exposure question</h3><p>${card.question}</p>
      <p class="qualification">${copy.cardFooter}</p>`;
  } else {
    text("panel-title", "Full camera record");
    const record = {
      ...fullRecord,
      data_item: candidate() ? "Proposed occupancy event" : item(),
      raw_or_derived: candidate() ? "Derived candidate" : "Raw",
      boundary_category: categories[state.proposedBoundary].label
    };
    body.innerHTML = `<p class="definition-note">Edge-vs-Cloud Telemetry Triage Matrix</p>
      <dl>${Object.entries(record).map(([field,value]) =>
        `<div class="record-field" data-field="${field}"><dt>${field.replaceAll("_"," ")}</dt>
          <dd>${value}${field === "retention" ? '<p class="definition-note">' + copy.outputDefinition + '</p>' : ''}</dd></div>`
      ).join("")}</dl>`;
  }
  opener.setAttribute("aria-expanded","true");
  dialog.showModal();
  dialog.scrollTop = 0;
  $("close-panel").focus();
  scheduleNotesState();
}

function closePanel() {
  if (!panel) return;
  const { opener } = panel;
  panel = null;
  state.inspectionCard = "none";
  dialog.close();
  opener.setAttribute("aria-expanded","false");
  opener.focus({preventScroll:true});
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
    proposedBoundary: state.proposedBoundary,
    panelKind: panel?.kind ?? "none",
    inspectionCard: state.inspectionCard,
    reviewSettled: state.reviewSettled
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

// All slides and the presenter use the same ordered catalog.
lesson.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  const fallback = document.createElement("span");
  fallback.className = "art-fallback";
  fallback.textContent = image.alt;
  image.replaceWith(fallback);
}, true);
$("cover-machine").innerHTML = art("A001");
for (const {id,title} of slides.slice(0,2)) text(id + "-title",title);
$("walkthrough").innerHTML = slides.slice(2).map(lessonPage).join("");
$("previous").addEventListener("click", () => enter(pageIndex()-1, false));
$("next").addEventListener("click", () => enter(pageIndex()+1, true));
$("notes").addEventListener("click", openSpeakerNotes);
for (const button of all("[data-stream], #full-record")) {
  button.addEventListener("click", () => openPanel(button));
}
$("close-panel").addEventListener("click", closePanel);
dialog.addEventListener("cancel", event => { event.preventDefault(); closePanel(); });
dialog.addEventListener("click", event => {
  const box = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom)) closePanel();
});
for (const radio of all('[name="representation"]')) {
  radio.addEventListener("change", () => {
    state.representation = radio.value;
    const hadChoice = state.proposedBoundary !== "unset";
    state.proposedBoundary = "unset";
    updateChoices();
    if (hadChoice) text("rep-feedback","Item changed. Choose a new boundary.");
  });
}
for (const button of all("[data-boundary]")) {
  button.addEventListener("click", () => {
    state.proposedBoundary = button.getAttribute("aria-pressed") === "true" ? "unset" : button.dataset.boundary;
    updateChoices();
  });
}
document.querySelector("#copies-page .example").addEventListener("animationend", settleCopies);
reduced.addEventListener("change", event => { if (event.matches) settleCopies(); });
document.addEventListener("keydown", event => {
  if (panel || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest("input,select,textarea,[contenteditable]")) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const forward = event.key === "ArrowRight";
  enter(pageIndex() + (forward ? 1 : -1),forward);
});

updateChoices();
enter(0,true,true);
lesson.hidden = $("controls").hidden = false;
$("offline-fallback").hidden = true;
