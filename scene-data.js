// The last paragraph in each script is the spoken handoff before the next stop.
export const slides = [
  {
    id: "cover", title: "What Leaves the Factory?", chapter: 0,
    script: [
      "This is Meridian, a fictional manufacturer. The camera points at a technician standing beside the inspection cell. The team wants to know whether someone is in Zone B.",
      "Look at the yellow line. It marks the boundary for information leaving the factory. Both the purpose and the proposed recipient matter when we decide what can cross.",
      "What would you let leave this factory?"
    ]
  },
  {
    id: "agenda", title: "Follow one record.", chapter: 0,
    script: [
      "Follow the camera record from the factory to the review table. First we’ll compare five streams and inspect one frame. Then we’ll look for other copies, compare two possible routes and work out what evidence a decision needs.",
      "Watch what stays, what might leave and what could survive."
    ]
  },
  {
    id: "streams", title: "Five streams. Which ones does the task need?", chapter: 1,
    script: [
      "Meridian inspects gears and checks for workers near the cell. It has video, LiDAR measurements, vibration readings, written maintenance notes and images of defects. A system that draws on different forms of information is multimodal.",
      "A sensor reading can expose a machine cycle. A maintenance note can identify a supplier. Each smaller alternative still has to earn its place in the task. Let’s leave the camera question open for a moment.",
      "Would you use the same information to inspect a gear and to detect someone in a work zone?"
    ]
  },
  {
    id: "raw", title: "What else did the camera capture?", chapter: 2,
    script: [
      "Now we’re looking from the camera’s side. The picture is illustrative. We don’t know where Meridian would install the camera.",
      "This original frame is raw data. It shows the technician, equipment and surrounding floor. Across a sequence you might also see when someone walks by and how the line operates. Suppose our only question is whether someone is present in Zone B.",
      "Describe what you would keep in one sentence."
    ]
  },
  {
    id: "event", title: "Could three words do the job?", chapter: 2,
    script: [
      "Zone B occupied. The local computer could derive those three words from the footage. Computing near the source is called edge processing. The statement is an output, a result produced by the system.",
      "The original video stays here in this proposal. Producing an event doesn’t erase the video. We still need evidence that the detector is accurate enough for this task, and the event has no permission to leave.",
      "What can you no longer see? What could you still work out?"
    ]
  },
  {
    id: "inference", title: "What can you still infer?", chapter: 2,
    script: [
      "Imagine we also keep the time of each event. On three illustrative days, the readings are 07:58, 08:01 and 07:59. What pattern do you notice around eight o’clock?",
      "A shift might start at about that time. That is an inference. The events alone don’t identify anyone, tell us whether the same person was there each day or establish a shift schedule.",
      "Could you make that inference if we kept only the current state?"
    ]
  },
  {
    id: "route", title: "Where would the record go?", chapter: 3,
    script: [
      "The raw frame stays at the factory. The local processor could produce the occupancy event. Now follow that event to the yellow gate.",
      "Who would receive it, where would they process it and what would they use it for? No one has established the recipient or the destination. Transfer remains on hold.",
      "If the gate stays shut, are we finished?"
    ]
  },
  {
    id: "copies", title: "What might persist anyway?", chapter: 3,
    script: [
      "Notice that the gate hasn’t moved. The area below it shows what we need to investigate. We don’t know whether any of these copies exist or where a system would store them.",
      "A log is a record made during operation. It might include the event or its time. A support team might keep a frame for troubleshooting. A backup might hold an earlier copy.",
      "Which record could still exist after the visible one disappears?"
    ]
  },
  {
    id: "access", title: "What would prove a copy is gone?", chapter: 3,
    script: [
      "Take each item in turn. Include the original video, derived events and other outputs, operational logs and any support copies or backups.",
      "Which roles can use each record? Include support staff. How long does each copy persist? When someone deletes a record, what disappears from each store? The answers are still unknown. An empty screen proves little about another store.",
      "What would you ask to see after a backup restore?"
    ]
  },
  {
    id: "compare", title: "What would the recipient learn?", chapter: 4,
    script: [
      "Imagine two alternatives. A recipient of continuous video could see the person, the equipment and the layout. An event would tell them that the zone is occupied. Adding times to repeated events could expose work patterns.",
      "Data minimization means using the least information and movement that still support the task. Could Meridian answer its question locally? If something must leave, why would the recipient need it?",
      "Point to something the event removes and something it could still expose."
    ]
  },
  {
    id: "proof", title: "What changes when we name the destination?", chapter: 4,
    script: [
      "Now give the first route a destination. For this purpose the scenario prohibits sending continuous raw worker-facing video to a general external service. More paperwork cannot authorize that use.",
      "The second proposal keeps raw video local and considers only a justified event or count for a separate route. Its recipient is unknown. Task fit, access, retention and deletion still need proof. That route stays on hold.",
      "Which proposal is ruled out here? Which question is still open?"
    ]
  },
  {
    id: "boundary", title: "How would you classify the event?", chapter: 5,
    script: [
      "Assess the event separately from the original video. Edge-only keeps this item local. Controlled cloud needs a justified remote path and verified controls. Restricted use might require review, redaction, isolation or role limits. Prohibited blocks the specified use.",
      "Which position would you defend for this event and purpose? A proposed category gives us a claim to examine. Transfer remains on hold.",
      "Name the one fact that would change your answer."
    ]
  },
  {
    id: "record", title: "What’s missing from the decision?", chapter: 5,
    script: [
      "This worked entry in the Edge-vs-Cloud Telemetry Triage Matrix leaves the category open. The task is worker awareness. A local processor would produce the event, but nobody has established who could receive it.",
      "We still need to justify the context, identify access roles and verify retention, deletion and possible copies. Reuse beyond this purpose is off limits. No one has been named to verify the controls.",
      "Who would own this check, and what would they need from the vendor?"
    ]
  },
  {
    id: "defend", title: "What would you ask the vendor to show you?", chapter: 5,
    script: [
      "Could a support log keep a camera frame after deletion? What evidence would settle it? Ask the vendor to show what the log stores, who can read it and what happens to each copy after deletion.",
      "State your decision, name a risk, connect a safeguard to that risk and say what would prove the safeguard works. In your company work, carry the use case from Lesson 1 into your own telemetry matrix.",
      "Bring one unresolved decision into Slide 16. Then apply the same reasoning to the other streams."
    ]
  }
];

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

// The four positions are alternatives to discuss. No choice is recorded.
export const categories = {
  edge_only: {
    label: "Edge-only",
    feedback: "Keep the item inside the local boundary. Verify that support tools and backups respect it. Assess each derived signal separately."
  },
  controlled_cloud: {
    label: "Controlled cloud",
    feedback: "Justify the proposed remote path and verify the task, recipient, access, retention, deletion and accountable owner. Transfer is still on hold."
  },
  restricted: {
    label: "Restricted",
    feedback: "Specify the location, recipient, permitted use and extra safeguards. Ask for evidence that review, redaction, isolation or role limits actually work."
  },
  prohibited: {
    label: "Prohibited",
    feedback: "Prevent the specified use or movement. Name the purpose and recipient precisely, then ask who can verify the block."
  }
};

export const fullRecord = {
  data_item: "Proposed occupancy event, “Zone B occupied”.",
  modality: "The camera captures video. A local processor could produce the event from it.",
  business_purpose: "Detect someone in a work zone for worker awareness. Accuracy and suitability for the task are unverified.",
  capture_location: "The fictional Meridian factory. Zone B is illustrative. Exact camera placement is unspecified.",
  sensitivity_and_inference: "Video can show people, movement, equipment and layout. With time and location, repeated events can suggest work patterns.",
  raw_or_derived: "The video is raw. The proposed event is a derived output.",
  processing_location: "Meridian proposes processing the video locally. The implementation is unverified.",
  transfer_path: "No authorized transfer. The proposed event’s destination and recipient remain unresolved.",
  retention: "Unknown for raw footage, derived events, other outputs, logs, support copies and backups.",
  access_roles: "Unknown. Identify the roles and conditions for staff and support access.",
  deletion_rule: "Unknown. Define the scope and verify deletion across every applicable copy, including any restored from a backup.",
  boundary_category: "Open for review. Transfer held.",
  required_controls: "Justify task fit, necessary context, recipient and permitted use. Verify access, retention, deletion and controls for support and copies.",
  prohibited_use: "No reuse beyond the stated purpose. For this case, continuous raw worker-facing video sent to a general external service is prohibited.",
  vendor_question: "Could a support log keep a camera frame after deletion? Show where copies persist, who has support access and how deletion is verified.",
  owner: "Unknown. Name the person responsible for obtaining evidence and verifying the controls."
};
