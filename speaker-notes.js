import {
  cards, categories, slides, notesChannelName, notesSchemaVersion, notesText, notesVersion,
  resolveSpeakerNotes, speakerNotesBlocks
} from "./scene-data.js?v=14";

const $ = id => document.getElementById(id);
const script = $("speaker-script");
const readingArea = $("speaker-scroll");
const status = $("speaker-status");
const sessionId = new URLSearchParams(location.hash.slice(1)).get("session");
const checkInterval = 5000;
const confirmationLimit = 15000;
const readingPositions = new Map();
const paragraphsByBlock = new Map();
let channel;
let connectionTimer = null;
let lastConfirmation = performance.now();
let incompatible = false;
let current = null;
let textSize = 22;

function setText(node, value) {
  if (node.textContent !== value) node.textContent = value;
}

function rememberPosition() {
  if (current && !readingArea.hidden) {
    readingPositions.set(current.viewKey, readingArea.scrollTop);
  }
}

function hideScript(message) {
  rememberPosition();
  readingArea.hidden = true;
  setText(status, message);
}

function showScript() {
  if (readingArea.hidden) {
    readingArea.hidden = false;
    readingArea.scrollTop = readingPositions.get(current.viewKey) ?? 0;
  }
  $("speaker-size-controls").hidden = false;
  setText(status, notesText.following);
}

function renderParagraphs(blockIds) {
  const next = blockIds.flatMap(id => {
    if (!paragraphsByBlock.has(id)) {
      paragraphsByBlock.set(id, speakerNotesBlocks[id].map(text => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        return paragraph;
      }));
    }
    return paragraphsByBlock.get(id);
  });
  const keep = new Set(next);
  for (const node of [...script.children]) {
    if (!keep.has(node)) node.remove();
  }
  let cursor = script.firstElementChild;
  for (const paragraph of next) {
    if (paragraph === cursor) cursor = cursor.nextElementSibling;
    else script.insertBefore(paragraph, cursor);
  }
}

function renderScript(snapshot, view) {
  const previous = current;
  rememberPosition();
  const changedScene = previous?.sceneId !== snapshot.sceneId;
  const changedPanel = previous?.panelKind !== snapshot.panelKind || previous?.inspectionCard !== snapshot.inspectionCard;
  const previousTop = readingPositions.get(previous?.viewKey) ?? 0;
  const top = changedScene ? 0 : readingPositions.get(view.viewKey) ?? (changedPanel ? 0 : previousTop);
  const blocksChanged = previous?.blockIds.join("|") !== view.blockIds.join("|");
  if (blocksChanged) renderParagraphs(view.blockIds);

  const index = slides.findIndex(slide => slide.id === snapshot.sceneId);
  const { title, chapter } = slides[index];
  const position = `Slide ${index + 1} of ${slides.length}`;
  const context = snapshot.panelKind === "stream" ? cards[snapshot.inspectionCard].name :
    snapshot.panelKind === "record" ? "Full camera record" : "";
  setText($("speaker-title"), title);
  setText($("speaker-position"), position);
  setText($("speaker-context"), context);
  $("speaker-position").hidden = false;
  $("speaker-context").hidden = !context;
  if (changedScene || changedPanel || (blocksChanged && chapter >= 4)) {
    const details = [position, title, context];
    if (chapter >= 4) details.push(snapshot.representation === "raw" ? "Raw camera record" : "Proposed occupancy event");
    if (chapter === 5) details.push(categories[snapshot.proposedBoundary].label);
    setText($("speaker-announcement"), details.filter(Boolean).join(". "));
  }

  current = { ...snapshot, ...view };
  readingPositions.set(view.viewKey, top);
  showScript();
  if (blocksChanged) readingArea.scrollTop = top;
}

function stopConnectionChecks() {
  clearInterval(connectionTimer);
  connectionTimer = null;
}

function receiveState({ data }) {
  if (incompatible || data?.presentationSessionId !== sessionId) return;
  if (data.type === "SOURCE_CLOSING") {
    hideScript(notesText.unconfirmed);
    return;
  }
  if (data.type !== "STATE") return;
  if (!Number.isSafeInteger(data.sequence) || data.sequence < 0) {
    hideScript(notesText.unavailable);
    return;
  }
  if (current && data.sequence < current.sequence) return;
  if (!Number.isSafeInteger(data.schemaVersion) || typeof data.notesVersion !== "string") {
    hideScript(notesText.unavailable);
    return;
  }
  if (data.schemaVersion !== notesSchemaVersion || data.notesVersion !== notesVersion) {
    incompatible = true;
    stopConnectionChecks();
    hideScript(notesText.unavailable);
    return;
  }
  const view = resolveSpeakerNotes(data);
  if (!view) {
    hideScript(notesText.unavailable);
    return;
  }
  if (current && data.sequence === current.sequence) {
    if (view.blockIds.join("|") !== current.blockIds.join("|")) {
      hideScript(notesText.unavailable);
      return;
    }
    lastConfirmation = performance.now();
    showScript();
    return;
  }
  lastConfirmation = performance.now();
  renderScript(data, view);
}

function requestState() {
  channel.postMessage({
    type: "REQUEST_STATE", presentationSessionId: sessionId, schemaVersion: notesSchemaVersion, notesVersion
  });
}

function checkConnection() {
  if (performance.now() - lastConfirmation >= confirmationLimit) hideScript(notesText.unconfirmed);
  requestState();
}

function startConnectionChecks() {
  stopConnectionChecks();
  if (document.hidden || incompatible) return;
  checkConnection();
  connectionTimer = setInterval(checkConnection, checkInterval);
}

function changeTextSize(delta) {
  textSize = Math.max(18, Math.min(32, textSize + delta));
  script.style.setProperty("--speech-size", textSize + "px");
  $("smaller-text").disabled = textSize === 18;
  $("larger-text").disabled = textSize === 32;
}

$("smaller-text").addEventListener("click", () => changeTextSize(-2));
$("larger-text").addEventListener("click", () => changeTextSize(2));

if (sessionId && /^[a-zA-Z0-9-]{1,80}$/.test(sessionId)) {
  try {
    channel = new BroadcastChannel(notesChannelName(sessionId));
  } catch {
    hideScript(notesText.unsupported);
  }
  if (channel) {
    setText(status, notesText.connecting);
    channel.addEventListener("message", receiveState);
    document.addEventListener("visibilitychange", startConnectionChecks);
    window.addEventListener("pagehide", stopConnectionChecks);
    window.addEventListener("pageshow", event => { if (event.persisted) startConnectionChecks(); });
    if (document.hidden) requestState();
    else startConnectionChecks();
  }
}
