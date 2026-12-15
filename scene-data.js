export const slides = [
  { id: "cover", title: "What Leaves the Factory?", chapter: 0 },
  { id: "agenda", title: "Follow the record", chapter: 0 },
  { id: "streams", title: "Five streams. One factory.", chapter: 1 },
  { id: "raw", title: "What does the camera see?", chapter: 2 },
  { id: "event", title: "What if we kept only an event?", chapter: 2 },
  { id: "inference", title: "What can we still infer?", chapter: 2 },
  { id: "route", title: "Where does the record go?", chapter: 3 },
  { id: "copies", title: "Could other copies exist?", chapter: 3 },
  { id: "access", title: "Who can access it?", chapter: 3 },
  { id: "compare", title: "Could we send less?", chapter: 4 },
  { id: "proof", title: "Is less data enough?", chapter: 4 },
  { id: "boundary", title: "Where should it stay?", chapter: 5 },
  { id: "record", title: "What evidence is missing?", chapter: 5 },
  { id: "defend", title: "Defend your decision.", chapter: 5 }
];

export const assets = {
  "A001": {
    "path": "spc_l02_20261208_r001__stk_002_l02_inspection.png",
    "alt_text": "Illustrated inspection machine and conveyor for the fictional factory."
  },
  "A002": {
    "path": "spc_l02_20261208_r001__stk_004_l02_component.png",
    "alt_text": "Illustrated industrial component for the defect-image stream card."
  },
  "A003": {
    "path": "A003_camera_record.png",
    "alt_text": "Camera-record tile containing a simplified industrial scene."
  },
  "A004": {
    "path": "A004_candidate_event.png",
    "alt_text": "Candidate-event tile with one abstract blue event symbol inside the same type of record frame."
  }
};

export const cards = {
  "camera": {
    "name": "Camera",
    "information": "Raw video can show workers, equipment, movement and layout.",
    "candidate": "In this fictional case, keep raw video local and consider only a necessary event, count or alert for a separately justified path.",
    "question": "What could its timing and location reveal about work patterns?"
  },
  "lidar": {
    "name": "LiDAR",
    "information": "Spatial measurements made with light can reveal positions, routes, proximity and cell geometry.",
    "candidate": "In this fictional case, keep raw spatial data local and consider only a necessary zone event or aggregate.",
    "question": "What could those patterns reveal about occupancy and movement?"
  },
  "vibration": {
    "name": "Vibration",
    "information": "Telemetry means equipment measurements or status information. Raw vibration waveforms can reveal machine condition, process timing and equipment behavior.",
    "candidate": "Keep raw waveforms local or restricted in this proposal. Restricted means additional review, redaction, isolation or role limits before the specified use. Consider a derived health feature if justified.",
    "question": "Could the smaller signal still reveal how the process operates?"
  },
  "notes": {
    "name": "Maintenance notes",
    "information": "Notes can contain names, machine IDs, supplier parts, failures and operational details.",
    "candidate": "Restrict these notes through additional review, redaction, isolation or role limits before the specified use. Remove unnecessary personal, supplier and process details before considering remote use.",
    "question": "What sensitive information remains after obvious names are removed?"
  },
  "defect_images": {
    "name": "Defect images",
    "information": "Component images can carry metadata such as the batch, time, line and quality context.",
    "candidate": "Consider a purpose-limited image with only necessary metadata. Bound access, meaning who can view or use it, and retention, meaning how long it persists. The supplied image stream may already be cropped.",
    "question": "Could the image or its context still reveal product or process information?"
  }
};

export const categories = {
  unset: {
    label: "Not selected",
    feedback: "Your choice is a proposal. Transfer stays on hold."
  },
  edge_only: {
    label: "Edge-only",
    feedback: "Verify local controls. Review any derived signal separately before it leaves."
  },
  controlled_cloud: {
    label: "Controlled cloud",
    feedback: "Transfer stays on hold until we verify the task, recipient, controls and owner."
  },
  restricted: {
    label: "Restricted",
    feedback: "Hold transfer. Specify the extra safeguards, processing location and recipient."
  },
  prohibited: {
    label: "Prohibited",
    feedback: "Do not transfer this item for the specified use."
  }
};

export const fullRecord = {
  "data_item": "Camera record or proposed occupancy event, following the representation selector.",
  "modality": "The camera captures video. The proposed event comes from that video.",
  "business_purpose": "Check for someone in a work zone. We still need to verify that this record supports the task.",
  "capture_location": "The fictional Meridian factory. The exact location is unknown.",
  "sensitivity_and_inference": "Raw information may reveal people, equipment, movement and layout. A candidate event and context may still reveal activity.",
  "raw_or_derived": "Raw or derived candidate, following the selector.",
  "processing_location": "Meridian proposes local processing. We need evidence of how it works.",
  "transfer_path": "No authorized transfer. Candidate destination and recipient unresolved.",
  "retention": "Unknown for raw, derived, outputs (system results) and logs.",
  "access_roles": "Unknown. Identify the roles and conditions for support access.",
  "deletion_rule": "Unknown. Define the scope and inspect evidence across all applicable copies.",
  "boundary_category": "Unset or the selected educational proposal.",
  "required_controls": "Justified task fit and necessary context; permitted recipient/use; access, retention, deletion and applicable support/copy controls.",
  "prohibited_use": "Do not reuse the record outside its stated purpose. This scenario also prohibits continuous raw worker-facing video sent to a general external service. The proposed destination remains unknown.",
  "vendor_question": "What evidence establishes storage, support access, retained copies and deletion for the proposed path?",
  "owner": "Unknown. Name the person responsible for verifying the controls."
};

export const copy = {
  "cardFooter": "Candidate only. Task fit, transfer permission and control evidence remain unresolved.",
  "outputDefinition": "An output is a result the system produces.",
  "held": "Transfer held pending evidence.",
  "prohibited": "Do not transfer for this specified use."
};

export const notesSchemaVersion = 3;
export const notesVersion = "spc-l02-speaker-notes-v2";
export const notesChannelName = sessionId => "spc-l02-speaker-notes:" + sessionId;
export const notesText = {
  connecting: "Connecting to the current demo...",
  following: "Following the demo",
  unconfirmed: "Connection not confirmed. Open Speaker notes from the current demo to reconnect.",
  direct: "Open Speaker notes from the demo to connect this tab.",
  unavailable: "Notes unavailable for this demo state. Reopen Speaker notes from the current demo.",
  unsupported: "Synchronized notes are unavailable. Open the demo over HTTPS in a browser that supports BroadcastChannel.",
  blocked: "Speaker notes did not open. Allow a new tab for this demo and press Speaker notes again."
};

export const speakerNotesBlocks = {
  "cover.main": [
    "Imagine Meridian, a fictional manufacturer. A camera watches the line. If you were responsible for that camera, what information would you let leave the factory?",
    "Let’s follow one record and see what it takes to defend that decision."
  ],
  "agenda.main": [
    "We’ll map five streams, open a camera record and look for other places a copy could survive. Then we’ll compare two ways of representing the same information and write down a proposed boundary.",
    "As we go, keep asking what stays here, what might leave and what we still need to verify."
  ],
  "streams.main": [
    "Meridian is considering quality inspection and worker awareness. Each source supplies a stream of information. We have camera video, LiDAR measurements of distance and position, machine vibration, maintenance notes and defect images.",
    "Together these forms of information make the system multimodal. Think how different the evidence would be if we were inspecting a bolt hole or checking whether someone was in a work zone.",
    "Which streams would you start with for each task? We’ll follow the camera through the worker-awareness example."
  ],
  "raw.main": [
    "Suppose the question is whether someone is present in a particular work zone. What else could the camera capture while we’re trying to answer it?",
    "The original footage is raw data. Across frames it could show who walks by, how equipment moves and how the line is laid out. Which of those details does the task actually require?"
  ],
  "event.main": [
    "Imagine keeping just one statement from the footage. Someone is present in the zone. That statement is an occupancy event.",
    "We call it derived data because a system produced it from another record. The dot illustrates the proposal. We still need evidence that the system detects presence accurately enough for this task.",
    "What can you no longer see? What might someone still work out?"
  ],
  "inference.main": [
    "Time and location add context. One event tells us that someone was in Zone A. Look at the times across these three example days. What pattern do you notice?",
    "A similar time each day might suggest when a shift begins. That’s an inference. The events alone don’t tell us who was there or whether it was the same person each day.",
    "If we only need to know whether a zone is occupied right now, how much time and location history could we justify keeping?"
  ],
  "route.main": [
    "Let’s trace a proposed route from the camera. Inside the perimeter is the local processing area. The gate is where we pause to ask what would cross the boundary.",
    "Who would receive the record, where would they process it and what would they use it for? We haven’t established a destination or recipient. The gate stays closed."
  ],
  "copies.entry": [
    "Even with the gate closed, where else could part of the record survive? Keep an eye on the factory boundary as we widen the review."
  ],
  "copies.settled": [
    "A log is a record made during operation. It might contain an event, a timestamp or both. A support team could keep a troubleshooting copy. A backup could preserve an earlier version.",
    "Each branch is a question. We haven’t verified whether these copies exist or where they would be. What would you ask the operator or vendor to show you?"
  ],
  "access.main": [
    "Apply these three questions to the original, any derived event and every applicable log, support copy or backup.",
    "For access, which roles can see or use the information? Include support staff. For retention, how long does each copy persist?",
    "Now imagine the record disappears from the screen. What evidence would show which copies were actually deleted, including any copy that a backup restore might bring back?"
  ],
  "compare.raw": [
    "We’re considering the raw camera record for the outbound path. The source stays in the factory, but a recipient of the footage could also see the equipment, layout and movement it captures."
  ],
  "compare.candidate": [
    "We’re considering just the occupancy event for the outbound path. The footage would stay inside Meridian. Computing near the camera is one example of edge processing."
  ],
  "compare.common": [
    "Data minimization means using the least information and movement that still support the task. Could local processing answer the question without sending anything? If something must leave, what is the smallest useful record?",
    "Switching the proposed item changes what we have to assess. We need a fresh boundary decision for that item. Nothing has been sent."
  ],
  "proof.raw": [
    "For the raw record, what does the recipient need from the footage that an event couldn’t provide? We still need to identify that recipient."
  ],
  "proof.candidate": [
    "For the proposed event, what if the system misses someone who is present? We need evidence that the event works for the task, even if it reveals less."
  ],
  "proof.common": [
    "Who would receive this item, for what purpose, and how would we verify their access, retention and deletion controls? The destination remains unresolved. Transfer stays on hold.",
    "The course gives a specific example that is prohibited here. It is continuous raw worker-facing video sent to a general external service for this purpose. We haven’t established that destination for the current proposal. Keep the distinction between a prohibited use and a missing fact."
  ],
  "boundary.raw": [
    "We’re reviewing the raw camera record for worker awareness. Consider the people, movement and layout it could expose."
  ],
  "boundary.candidate": [
    "We’re reviewing the proposed occupancy event for worker awareness. Remember what the time and location could reveal."
  ],
  "boundary.main": [
    "Which category would you propose for this particular item and use? Compare the four choices. A category describes the boundary we want. The evidence tells us whether the safeguards work."
  ],
  "category.unset": [
    "We haven’t proposed a category yet. What fact would help you choose one? Transfer stays on hold."
  ],
  "category.edge_only": [
    "Edge-only keeps this item local. We still need to check local access, retention and deletion. Any new signal we propose to send needs its own assessment."
  ],
  "category.controlled_cloud": [
    "Controlled cloud would require a justified remote route. We still need evidence of task fit, destination, access, retention, deletion and ownership. Choosing this category leaves transfer on hold."
  ],
  "category.restricted": [
    "Restricted requires extra safeguards, such as review, redaction, isolation or role limits. Specify where processing would happen, who could receive the item and which use is permitted. Transfer stays on hold."
  ],
  "category.prohibited": [
    "Prohibited means do not transfer this item for the specified use. State the purpose and movement precisely so someone reviewing a different camera use knows the scope of this decision."
  ],
  "record.raw": [
    "Our entry in the Edge-vs-Cloud Telemetry Triage Matrix starts with raw video. What evidence would justify keeping all the detail that camera captures?"
  ],
  "record.candidate": [
    "Our entry in the Edge-vs-Cloud Telemetry Triage Matrix starts with an occupancy event. Where would we record evidence that it can detect presence reliably?"
  ],
  "record.main": [
    "Read down from the item and its purpose to the proposed route, required controls, evidence and owner. Pick one unknown. Who will obtain and review the evidence we need?"
  ],
  "evidence.unset": [
    "The category is open. Which missing fact could change the decision, and how would you verify it?"
  ],
  "evidence.edge_only": [
    "For edge-only, ask for evidence that support tools and backups keep this item inside the local boundary too."
  ],
  "evidence.controlled_cloud": [
    "For controlled cloud, which recipient could demonstrate where its copies go and how it deletes them? The route remains on hold."
  ],
  "evidence.restricted": [
    "For restricted use, which roles would still have access? Ask to see a test showing how the proposed limits work."
  ],
  "evidence.prohibited": [
    "For a prohibited use, who verifies that the system prevents the specified transfer? What would they inspect?"
  ],
  "record.detail": [
    "Look at the difference between the capture location, processing location and transfer path. Knowing where the camera sits tells us very little about who could receive a copy.",
    "An output is a result produced by the system. The occupancy event could be both derived data and an output. If the system records it in a log, we also need to know who can read that log and how long it persists.",
    "What could the vendor show us about storage, support access, retained copies and deletion? Name the person responsible for checking the answer. Keep every unverified field visible."
  ],
  "defend.raw": [
    "Picture the factory again. If a colleague challenged your decision about raw camera footage, which detail in the picture would you point to first?"
  ],
  "defend.candidate": [
    "Picture the factory again. A colleague says the occupancy event is just a dot. How would you explain what that dot and its timing could reveal?"
  ],
  "defend.unset": [
    "We left the boundary open. Which category would you argue for, and what would make you reconsider?"
  ],
  "defend.edge_only": [
    "If we keep this item on site, what local risk still needs a safeguard?"
  ],
  "defend.controlled_cloud": [
    "If we propose controlled cloud, why would a remote recipient need this information in the first place?"
  ],
  "defend.restricted": [
    "If we restrict the use, what specific limit would make a difference?"
  ],
  "defend.prohibited": [
    "If we prohibit a use, can you name the exact movement you would stop and why?"
  ],
  "defend.main": [
    "Can you defend the proposal in four parts? State the decision, describe one risk, connect a safeguard to that risk and say what evidence would show the safeguard works.",
    "Let’s return to Slide 16, then apply this reasoning to Meridian’s five streams in the group activity. For your company work, carry the use case you chose in Lesson 1 into your own telemetry matrix."
  ],
  "stream.camera": [
    "Video could reveal a person’s movements as well as the layout of the line. Could Meridian keep the footage local and use a count, event or alert instead?",
    "Consider what the timing and location of that smaller signal could still reveal. Any proposal to send it needs a separate justification."
  ],
  "stream.lidar": [
    "LiDAR uses light to measure distance and position. From those measurements someone might reconstruct routes, proximity and the shape of the cell.",
    "Could a zone event or an aggregate do the job? What might the remaining pattern tell us about people moving through the factory?"
  ],
  "stream.vibration": [
    "Telemetry means equipment measurements or status information. A vibration waveform could reveal machine condition, process timing and how the line operates.",
    "Could we keep the waveform local or restrict its use and share only a measure of machine health? Would that smaller signal still reveal production patterns?"
  ],
  "stream.notes": [
    "Maintenance notes can put a name, machine identifier, supplier part and failure description in the same sentence. What would someone still learn if we removed the name?",
    "Consider who should review the notes, which details to remove and which roles should have access before anyone considers remote use."
  ],
  "stream.defect_images": [
    "This image may already be cropped. Its metadata, the details describing the image, might still identify a batch, a production line or a time.",
    "Which details do we need to assess the defect? What product or process information would remain, who could view it and how long should we keep it?"
  ]
};

export function resolveSpeakerNotes(snapshot) {
  if (!snapshot || typeof snapshot !== "object") return null;
  const { sceneId, representation, proposedBoundary, panelKind, inspectionCard, reviewSettled } = snapshot;
  if (!slides.some(slide => slide.id === sceneId) ||
      !["raw", "minimized_proposal"].includes(representation) ||
      typeof proposedBoundary !== "string" || !Object.hasOwn(categories, proposedBoundary) ||
      typeof reviewSettled !== "boolean" || (reviewSettled && sceneId !== "copies")) return null;

  const item = representation === "raw" ? "raw" : "candidate";
  let blockIds;
  if (panelKind === "stream") {
    if (sceneId !== "streams" || typeof inspectionCard !== "string" || !Object.hasOwn(cards, inspectionCard)) return null;
    blockIds = ["stream." + inspectionCard];
  } else {
    if (inspectionCard !== "none") return null;
    if (panelKind === "record" && sceneId === "record") {
      blockIds = ["record." + item, "record.detail", "evidence." + proposedBoundary];
    } else if (panelKind === "none") {
      switch (sceneId) {
        case "copies":
          blockIds = reviewSettled ? ["copies.entry", "copies.settled"] : ["copies.entry"];
          break;
        case "compare":
        case "proof":
          blockIds = [sceneId + "." + item, sceneId + ".common"];
          break;
        case "boundary":
          blockIds = ["boundary." + item, "boundary.main", "category." + proposedBoundary];
          break;
        case "record":
          blockIds = ["record." + item, "record.main", "evidence." + proposedBoundary];
          break;
        case "defend":
          blockIds = ["defend." + item, "defend." + proposedBoundary, "defend.main"];
          break;
        default:
          blockIds = [sceneId + ".main"];
      }
    }
  }

  if (!blockIds?.every(id => Object.hasOwn(speakerNotesBlocks, id))) return null;
  // Keep the reading position as the possible-copy explanation expands.
  return { blockIds, viewKey: sceneId === "copies" ? sceneId : blockIds.join("|") };
}
