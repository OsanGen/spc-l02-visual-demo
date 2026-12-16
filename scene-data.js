// The last paragraph in each script is the spoken handoff before the next stop.
export const slides = [
  {
    id: "cover", title: "What Leaves the Factory?", chapter: 0,
    script: [
      "In Class One, we decided what the AI was allowed to do and where it had to stop. Today, let’s ask how much information it needs to do that job.",
      "This is Meridian, a fictional manufacturer. The camera sees a technician and an entire inspection cell. The team has one question. Is anyone in Zone B?",
      "That yellow line beside the video marks the factory boundary. Before anything crosses it, I want to know who needs it and why."
    ]
  },
  {
    id: "agenda", title: "Follow one record.", chapter: 0,
    script: [
      "We’ll follow one camera record from the factory floor to the review table.",
      "We’ll look at five sources of information, pick apart a single frame and trace the copies it might leave behind. Then we’ll compare two routes and decide what evidence we need.",
      "Watch what stays inside the factory, too. A record can stay local and still tell someone more than they need to know."
    ]
  },
  {
    id: "streams", title: "Five streams. Which ones does the task need?", chapter: 1,
    script: [
      "The camera captures video. Lidar measures where things are. Meridian also collects vibration readings, maintenance notes and images of defects. A system that combines different forms of information is called multimodal.",
      "Look at the gear on the right. Imagine one tooth is damaged. If I crop that tooth out of the photo, I’ve made the image smaller and ruined the inspection.",
      "For the question about Zone B, I could leave the gear out entirely. Let’s see what else the camera picked up."
    ]
  },
  {
    id: "raw", title: "What else did the camera capture?", chapter: 2,
    script: [
      "Here’s the raw data, the original camera frame. We can see the worker, the equipment and the floor layout. This is an illustration. We don’t know exactly where Meridian would install the camera.",
      "Imagine a colleague calls and asks whether anyone’s in the work zone. You could say yes. But what if that colleague monitors two zones?",
      "Now “yes” leaves out one essential detail. Which zone are we talking about?"
    ]
  },
  {
    id: "event", title: "Could three words do the job?", chapter: 2,
    script: [
      "Zone B occupied.",
      "A computer near the camera could turn the video into those three words. That’s edge processing. The original video stays here in this proposal. Creating the message doesn’t erase the video or authorize a transfer.",
      "The words answer our question. Can we trust the detector? I’d test it with the zone occupied and empty, looking for missed people and false alarms. We don’t have those results yet.",
      "Now let’s add just one detail to the message."
    ]
  },
  {
    id: "inference", title: "What can you still infer?", chapter: 2,
    script: [
      "We’ve added the time. On three different days, we see seven fifty-eight, eight oh one, and seven fifty-nine.",
      "You might suspect a shift starts around eight. That’s an inference. The pattern suggests a schedule, but it can’t confirm one or tell us whether the same person was there each day.",
      "If we kept only the current state, we could still answer the original question. We’d lose that comparison across three mornings. Keeping a history needs its own justification."
    ]
  },
  {
    id: "route", title: "Where would the record go?", chapter: 3,
    script: [
      "Follow the event toward the yellow gate. It stops on the factory side.",
      "Meridian proposes processing the video locally. So where would the result go? If someone tells me, “It goes to the cloud,” I still need to know who would receive it, where they’d process it and what they’d use it for.",
      "Those answers are missing, so the transfer stays on hold. Even with the gate closed, we still have to look for copies."
    ]
  },
  {
    id: "copies", title: "What might persist anyway?", chapter: 3,
    script: [
      "From this one camera, we can trace all five data layers. The frame is raw. The occupancy event is derived from it. The zone and time give it context. The message we see is the output. An operational log could record when it appeared.",
      "The same event can be both derived data and an output. Five layers don’t mean we have five separate files.",
      "A support team might also keep a frame. A backup could hold an earlier copy. We don’t know which of these records exist or where they’re stored."
    ]
  },
  {
    id: "access", title: "What would prove a copy is gone?", chapter: 3,
    script: [
      "For the original video, the event and every copy, I’d check three things. Who can see it, including support staff? How long does it stay there? And when someone deletes it, which copies disappear?",
      "Imagine the vendor deletes a test record and shows me an empty screen. I’d ask them to restore a backup and search for that same record again.",
      "If it comes back, who can still retrieve it? That’s something the empty screen can’t tell us."
    ]
  },
  {
    id: "compare", title: "What would the recipient learn?", chapter: 4,
    script: [
      "On the top route, a recipient could watch the worker and see the equipment and layout. On the lower route, they’d learn that someone is in Zone B. With a series of timestamps, they might also spot a routine.",
      "Data minimization means using and moving only the information the task actually requires.",
      "So before I choose which version to send, I’d ask whether a local display would do the job. If it would, we may have no reason to send either one."
    ]
  },
  {
    id: "proof", title: "What changes when we name the destination?", chapter: 4,
    script: [
      "Now we know the destination on the top route. For this task, Meridian’s rules prohibit sending continuous raw video of workers to a general external service. Even a convincing deletion test wouldn’t authorize that use.",
      "The lower route is still open for review. We’d need to know who needs the event, whether it works for the task, and how they’d control access, retention and deletion.",
      "Both routes stop here. Only the second one could move forward with new evidence."
    ]
  },
  {
    id: "boundary", title: "How would you classify the event?", chapter: 5,
    script: [
      "How would we classify the event itself? Edge-only keeps it local. Controlled cloud requires a justified remote route and verified controls. Restricted use adds limits, such as a review or access for specific roles. Prohibited blocks a particular use.",
      "If only the local team needed the event, I’d propose keeping it local. I’d still check where any support copies go.",
      "Meridian hasn’t settled the category. A hold tells us what happens today. It isn’t a fifth category."
    ]
  },
  {
    id: "record", title: "What’s missing from the decision?", chapter: 5,
    script: [
      "Here’s what we can put in the telemetry matrix today. The purpose is worker awareness. The video would stay local. The event’s category is open, its transfer is on hold, and reuse for another purpose is off limits.",
      "Notice the missing owner. Who would receive the event? And who at Meridian would verify that the safeguards work? Those are two different jobs.",
      "Let’s put ourselves in the reviewer’s seat. What would we ask the vendor to show us?"
    ]
  },
  {
    id: "defend", title: "What would you ask the vendor to show you?", chapter: 5,
    script: [
      "I’d keep the video local and hold the event transfer. A support log could still contain a picture of the worker after the original was deleted.",
      "I’d keep frames out of routine logs and limit access to named roles. Then I’d ask the vendor to show me a test entry, who can read it, and whether the image comes back after deletion and a backup restore.",
      "Who at Meridian will verify that result? That’s the open question I’d take back to slide sixteen.",
      "As we compare the routes, think about your Class One use case. What would leave, what could someone infer, and what might survive deletion?"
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
