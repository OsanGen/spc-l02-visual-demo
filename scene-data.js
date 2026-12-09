export const introPages = {
  cover: { title: "What Leaves the Factory?", position: "Cover" },
  agenda: { title: "Follow the record", position: "Agenda" }
};

// Compiled from the supplied Lesson 2 visual-demo handoff, revision 3.

export const scenes = [
  {
    "scene_id": "S001",
    "title": "What leaves the factory?",
    "headline": "What leaves the factory?",
    "learner_question": "What information does this proposed system use?",
    "on_screen_copy": [
      "Quality inspection and worker awareness",
      "Five streams. One boundary decision.",
      "Identify the information before choosing a route."
    ],
    "object_labels": {
      "camera": "Camera",
      "lidar": "LiDAR",
      "vibration": "Vibration",
      "notes": "Maintenance notes",
      "defect_images": "Defect images",
      "local_boundary": "Fictional production environment"
    },
    "connector_labels": [
      "Illustrative information flow"
    ],
    "definition_copy": [
      "Data stream: information arriving from a source.",
      "Multimodal data: information in more than one form."
    ],
    "evidence_or_simulation_label": "Fictional teaching scenario. Motion and proposed routes are illustrative.",
    "animation_beats": [
      "B001"
    ]
  },
  {
    "scene_id": "S002",
    "title": "Look inside one camera record",
    "headline": "Look inside one camera record",
    "learner_question": "What would remain visible or inferable after changing the representation?",
    "on_screen_copy": [
      "Worked example: Camera",
      "Raw camera record",
      "Proposed occupancy event",
      "Task fit unverified"
    ],
    "object_labels": {
      "raw": "Raw camera record",
      "candidate": "Proposed occupancy event",
      "time": "Time: necessary?",
      "location": "Location: necessary?",
      "worked_case": "Worked example: Camera"
    },
    "connector_labels": [
      "Illustrative derivation",
      "Context attached when needed"
    ],
    "definition_copy": [
      "Raw data: the original captured information.",
      "Derived data: information produced from other data.",
      "Context: details that locate or explain a record.",
      "Inference: a fact someone may deduce from patterns or relationships."
    ],
    "evidence_or_simulation_label": "Fictional teaching scenario. Motion and proposed routes are illustrative.",
    "animation_beats": [
      "B002"
    ]
  },
  {
    "scene_id": "S003",
    "title": "Expand the review",
    "headline": "Expand the review",
    "learner_question": "Which other paths and copies must be investigated?",
    "on_screen_copy": [
      "Possible paths to verify",
      "Logs",
      "Support copies",
      "Backups",
      "Check access, retention and deletion across every applicable path."
    ],
    "object_labels": {
      "main_route": "Proposed main route",
      "review_scope": "Review scope",
      "physical_boundary": "Local processing boundary",
      "held_packet": {
        "binding": "shared stop_label",
        "when_proposed_boundary_is_prohibited": "Do not transfer for this specified use.",
        "otherwise": "Transfer held: evidence unresolved."
      },
      "unknown_band": "Existence and location unverified"
    },
    "connector_labels": [
      "Possible path: verify",
      "Possible copy: verify"
    ],
    "definition_copy": [
      "Log: a record created during operation.",
      "Access: who can view or use information.",
      "Retention: how long information persists.",
      "Deletion: which copies are removed, and how removal is verified."
    ],
    "evidence_or_simulation_label": "Fictional teaching scenario. Motion and proposed routes are illustrative.",
    "animation_beats": [
      "B003"
    ]
  },
  {
    "scene_id": "S004",
    "title": "Raw video and the candidate event",
    "headline": "Raw video and the candidate event",
    "learner_question": "What could the smallest useful representation be, and what still needs proof?",
    "on_screen_copy": [
      "Worked example: Camera",
      "Raw record stays local in the proposed minimum-data route.",
      "Proposed outbound representation",
      "Task fit and controls remain unverified."
    ],
    "object_labels": {
      "raw_toggle": "Raw video",
      "candidate_toggle": "Candidate event",
      "local_record": "Local raw record",
      "selected_representation": "Proposed outbound representation",
      "unresolved": "Task fit | destination | access | retention | deletion | owner"
    },
    "connector_labels": [
      "Local preprocessing: proposed",
      "No transfer authorized"
    ],
    "definition_copy": [
      "Data minimization: use the least information and movement that support the stated purpose.",
      "Edge processing: computation near the source of the data."
    ],
    "evidence_or_simulation_label": "Fictional teaching scenario. Motion and proposed routes are illustrative.",
    "animation_beats": [
      "B004"
    ]
  },
  {
    "scene_id": "S005",
    "title": "Record the boundary and the gaps",
    "headline": "Record the boundary and the gaps",
    "learner_question": "Which boundary would you propose, and what evidence is still needed?",
    "on_screen_copy": [
      "Edge-vs-Cloud Telemetry Triage Matrix",
      "Worked example: Camera",
      "Proposed category",
      "Evidence gaps remain",
      "Return to Slide 16, then defend the decision in the group activity."
    ],
    "object_labels": {
      "data": "Data and purpose",
      "route": "Proposed route",
      "controls": "Required controls",
      "evidence": "Evidence and owner",
      "category": "Propose a boundary",
      "gate": "No transfer authorized"
    },
    "connector_labels": [
      "Record the same decision"
    ],
    "definition_copy": [
      "Edge-only: keep the classified item within the local boundary; assess derived outbound information separately.",
      "Controlled cloud: a justified remote path with required controls; this example has not verified them.",
      "Restricted: additional review, redaction, isolation or role limits before the specified use.",
      "Prohibited: do not permit the specified use or movement for the stated purpose."
    ],
    "evidence_or_simulation_label": "Fictional teaching scenario. Motion and proposed routes are illustrative.",
    "animation_beats": [
      "B005"
    ]
  }
];

export const beats = {
  "B001": {
    "scene_id": "S001",
    "duration_ms": 2800,
    "relationship_taught": "Several modalities contribute information to one proposed workflow."
  },
  "B002": {
    "scene_id": "S002",
    "duration_ms": 1800,
    "relationship_taught": "A record and a derived candidate can retain informative context."
  },
  "B003": {
    "scene_id": "S003",
    "duration_ms": 9000,
    "relationship_taught": "The review scope includes applicable secondary paths as well as the intended route."
  },
  "B004": {
    "scene_id": "S004",
    "duration_ms": 650,
    "relationship_taught": "Representation changes while unresolved controls and the local raw record remain."
  },
  "B005": {
    "scene_id": "S005",
    "duration_ms": 2400,
    "relationship_taught": "Inspected information, purpose, route, controls and evidence become a reviewable record."
  }
};

export const interactions = {
  "I001": "Inspect stream",
  "I002": "Raw video / Candidate event",
  "I003": "Review possible paths",
  "I004": "Propose a boundary"
};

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
    "candidate": "Restrict the notes: require additional review, redaction, isolation or role limits before the specified use. Remove unnecessary personal, supplier and process details before considering remote use.",
    "question": "What sensitive information remains after obvious names are removed?"
  },
  "defect_images": {
    "name": "Defect images",
    "information": "Component images can carry metadata: details such as batch, time, line and quality context.",
    "candidate": "Consider a purpose-limited image with only necessary metadata. Bound access, meaning who can view or use it, and retention, meaning how long it persists. The supplied image stream may already be cropped.",
    "question": "Could the image or its context still reveal product or process information?"
  }
};

export const categories = {
  "unset": {
    "label": "Not selected",
    "feedback": "Proposed category: not selected. No transfer authorized."
  },
  "edge_only": {
    "label": "Edge-only",
    "feedback": "Proposed: edge-only for this item. Assess any derived outbound signal separately. Local controls still need evidence."
  },
  "controlled_cloud": {
    "label": "Controlled cloud",
    "feedback": "Proposed: controlled cloud. Task fit, destination, access, retention, deletion and owner remain unresolved. Transfer held."
  },
  "restricted": {
    "label": "Restricted",
    "feedback": "Proposed: restricted. Specify the extra review or limits, the processing location and the recipient. Transfer held."
  },
  "prohibited": {
    "label": "Prohibited",
    "feedback": "Proposed: prohibited for the specified use. Do not transfer this item for that use."
  }
};

export const matrixGroups = [
  {
    "label": "Data and purpose",
    "values": [
      "Raw camera record. Worker-awareness candidate; adequacy unverified.",
      "Proposed occupancy event. Worker-awareness candidate; adequacy unverified."
    ],
    "fields": [
      "data_item",
      "modality",
      "business_purpose",
      "capture_location",
      "sensitivity_and_inference",
      "raw_or_derived"
    ]
  },
  {
    "label": "Proposed route",
    "values": [
      "Local preprocessing proposed. Destination unresolved. No transfer authorized."
    ],
    "fields": [
      "processing_location",
      "transfer_path"
    ]
  },
  {
    "label": "Required controls",
    "values": [
      "Task fit, necessary context, access, retention and deletion need evidence."
    ],
    "fields": [
      "required_controls",
      "retention",
      "access_roles",
      "deletion_rule",
      "prohibited_use"
    ]
  },
  {
    "label": "Evidence and owner",
    "values": [
      "Evidence unverified. Owner unnamed. Verify applicable copies and support access."
    ],
    "fields": [
      "vendor_question",
      "owner"
    ]
  },
  {
    "label": "Proposed category",
    "values": [
      "Not selected",
      "Edge-only",
      "Controlled cloud",
      "Restricted",
      "Prohibited"
    ],
    "fields": [
      "boundary_category"
    ]
  }
];

export const fullRecord = {
  "data_item": "Camera record or proposed occupancy event, following the representation selector.",
  "modality": "Video input; a derived event is the proposed transformed representation.",
  "business_purpose": "Candidate worker-awareness review subtask within the fictional quality/worker-awareness case. Adequacy unverified.",
  "capture_location": "Fictional Meridian production environment; exact location unspecified.",
  "sensitivity_and_inference": "Raw information may reveal people, equipment, movement and layout. A candidate event and context may still reveal activity.",
  "raw_or_derived": "Raw or derived candidate, following the selector.",
  "processing_location": "Local preprocessing proposed; implementation unverified.",
  "transfer_path": "No authorized transfer. Candidate destination and recipient unresolved.",
  "retention": "Unknown for raw, derived, outputs (system results) and logs.",
  "access_roles": "Unknown; name the roles and support-access conditions.",
  "deletion_rule": "Unknown; define scope and inspect evidence across applicable copies.",
  "boundary_category": "Unset or the selected educational proposal.",
  "required_controls": "Justified task fit and necessary context; permitted recipient/use; access, retention, deletion and applicable support/copy controls.",
  "prohibited_use": "Reuse outside the stated purpose. Separate source reference: continuous raw worker-facing video transfer to a general external service is prohibited for this scenario; the current proposal does not establish that destination.",
  "vendor_question": "What evidence establishes storage, support access, retained copies and deletion for the proposed path?",
  "owner": "Unknown; a responsible owner must be named."
};

export const copy = {
  "cardFooter": "Candidate only. Task fit, transfer permission and control evidence remain unresolved.",
  "representationChanged": "Representation changed. Reconsider the proposed boundary. No transfer authorized.",
  "referenceItem": "Continuous raw worker-facing video sent to a general external service",
  "referenceRule": "The course scenario prohibits this specified transfer.",
  "outputDefinition": "Output: a result produced by the system.",
  "held": "Transfer held: evidence unresolved.",
  "prohibited": "Do not transfer for this specified use."
};

// Speaker notes implementation handoff, revision 1.
export const notesSchemaVersion = 2;
export const notesVersion = "spc-l02-speaker-notes-v1";
export const notesChannelName = sessionId => "spc-l02-speaker-notes:" + sessionId;
export const notesText = {
  connecting: "Connecting to the current demo...",
  following: "Following the demo",
  unconfirmed: "Connection not confirmed. Open Speaker notes from the current demo to reconnect.",
  direct: "Open Speaker notes from the demo to connect this tab.",
  unavailable: "Notes unavailable for this demo state. Reopen Speaker notes from the current demo.",
  unsupported: "This browser could not start synchronized notes. Keep the demo open and use the scripts in the implementation README.",
  blocked: "Speaker notes did not open. Allow a new tab for this demo and press Speaker notes again."
};

export const speakerNotesBlocks = {
  "cover.main": [
    "We will follow one camera record through a fictional factory and decide what information, if any, should leave it."
  ],
  "agenda.main": [
    "We will name Meridian's five streams, open the camera record, and trace possible copies. Then we will compare raw video with a candidate event and record the proposed boundary and the evidence still needed."
  ],
  "S001.main": [
    "The slides introduced five information streams. Now follow one camera record and see what a boundary decision needs to include.",
    "Meridian is a fictional manufacturer considering quality inspection and worker awareness. The same environment produces camera video, LiDAR spatial measurements, vibration measurements, maintenance notes and defect images. LiDAR uses light to measure positions and distances. Telemetry means equipment measurements or status information. Multimodal means information in more than one form.",
    "Start with the purpose. What information does the specific task need, and what could collecting more expose? Having a sensor does not justify every use of its data.",
    "We will inspect one camera example closely, then use the same questions across the other streams. The moving packet illustrates information flow."
  ],
  "S002.main": [
    "Raw data is the original captured information. Here, the camera record may show workers, equipment, movement and layout. Derived data is information produced from other data. The occupancy event is one proposed example.",
    "Now separate the event from its context. Time and location can make an event useful, and they can also reveal patterns of activity. Removing the image leaves us with a question about what someone could infer from the remaining record.",
    "These labels describe different aspects of information. Raw and derived describe its relationship to the original capture. Context supplies details that help explain a record, including a derived event.",
    "Can the proposed event support the worker-awareness task, and what would it still reveal? Both need evidence. We have not demonstrated its accuracy or sufficiency. What would you need to know about the task before deciding whether time and location are necessary?"
  ],
  "S003.entry": [
    "The main route tells us only part of what needs review. We also need to ask which records a system creates during operation, who can access them, and whether other copies exist."
  ],
  "S003.settled": [
    "A log is an operational record. It could contain an event or its context. The word log describes its role; we still need to examine its contents and context. Logs, support copies and backups are possible paths to investigate here. Their existence and locations remain unverified.",
    "The larger bracket represents the scope of that investigation. The local processing boundary stays fixed, and transfer stays stopped.",
    "For each applicable path, ask who can access the information, how long it persists, and what deletion covers. Removing a visible record does not establish that every copy was removed. What evidence would let you verify those answers?"
  ],
  "S004.candidate": [
    "The proposed outbound item is an occupancy event. The original camera record stays local in this proposal. We have changed the information proposed for transfer. The destination remains unresolved."
  ],
  "S004.raw": [
    "The proposed outbound item is the raw camera record. It includes the original captured information. We still need to justify the proposed recipient, purpose and path."
  ],
  "S004.common": [
    "Data minimization means using the least information and movement that still support the task. A smaller record can omit information the task needs, so the event remains a candidate until its usefulness is established.",
    "Edge processing means computing near the data source. Access, retention, deletion and ownership still need their own answers.",
    "The course prohibits continuous raw worker-facing video sent to a general external service for this stated purpose. That restriction concerns the named transfer. The current proposal still has an unresolved destination.",
    "Which information changed, and which evidence requirements stayed open?"
  ],
  "S005.candidate": [
    "This record concerns the proposed occupancy event currently selected."
  ],
  "S005.raw": [
    "This record concerns the raw camera information currently selected."
  ],
  "S005.common": [
    "The same questions now become a reviewable decision: what information, for what purpose, through which route, under which controls, with whose ownership and what evidence?",
    "The full record also asks about outputs, meaning results produced by the system. An event could be both derived data and a system output. Retaining it or recording it in a log creates further questions about its use and persistence.",
    "A boundary category records our proposal. The evidence fields show what we can support. Ask whether each control addresses the identified exposure, who owns it, and how its operation would be verified."
  ],
  "S005.handoff": [
    "We will return to Slide 16, then apply these questions to Meridian's five streams in the group activity. Your report will state the decision, risk, safeguard and evidence. Your company work continues the use case selected in Lesson 1 and carries this reasoning into its own telemetry matrix."
  ],
  "category.unset": [
    "We have not proposed a category yet. The purpose, route, required controls and evidence gaps should support the category we eventually propose. Transfer remains held."
  ],
  "category.edge_only": [
    "Edge-only applies to this classified item. Any derived information proposed to leave needs its own assessment. Keeping the item local still leaves questions about local access, retention and deletion."
  ],
  "category.controlled_cloud": [
    "Controlled cloud proposes a justified remote path with defined controls. Here, the destination, access, retention, deletion and owner remain unresolved. Choosing the category does not establish those controls, so transfer remains held."
  ],
  "category.restricted": [
    "Restricted means additional review, redaction, isolation or role limits before the specified use. We still need to name the location, recipient and permitted use. Transfer remains held while the evidence is unresolved."
  ],
  "category.prohibited": [
    "This proposal marks the specified use as prohibited. Do not transfer the item for that use. Keep the restriction tied to the purpose and movement being assessed. It does not establish a rule for every possible use of camera data."
  ],
  "stream.camera": [
    "A camera record can reveal people, movement, equipment and layout together. Even a smaller event may reveal work patterns through its timing and location. We need to justify the information the task requires, then assess the proposed outbound item separately from the original footage."
  ],
  "stream.lidar": [
    "LiDAR measures distances and positions using light. Spatial information can reveal occupancy, routes and the geometry of a work area. A smaller zone event or aggregate may support a bounded task, but we still need to examine what its patterns reveal and whether that representation is sufficient."
  ],
  "stream.vibration": [
    "Telemetry means equipment measurements or status information. A vibration waveform can reveal machine condition and operating behavior. A derived health feature may be a useful candidate, but its smaller size does not settle what process information it exposes or whether remote use is justified."
  ],
  "stream.notes": [
    "These notes can combine names, machine identifiers, supplier details and descriptions of failures. Removing an obvious name still leaves the rest of that operational context to assess. Which details are necessary for the purpose, and what further limits are needed before the proposed use?"
  ],
  "stream.defect_images": [
    "Metadata means information describing a record, such as its batch, time or production line. A component image may already be cropped and still reveal product or process information through the image and its metadata. We need a purpose for the retained details and evidence for access and retention controls."
  ],
  "record.common": [
    "The full record separates questions that can disappear inside a general statement such as keep the data secure. Processing location, transfer path, access roles, retention and deletion each need an answer. The owner must also be named.",
    "Outputs are results produced by the system. A derived event can also be an output, and a log may record that event. Those overlapping descriptions do not settle how long the information should persist or who may use it.",
    "An unknown should remain visible. Identify the evidence needed and the next verification step so someone can take the question forward. A completed-looking form does not establish that its proposed controls operate."
  ]
};

export function resolveSpeakerNotes(snapshot) {
  if (!snapshot || typeof snapshot !== "object") return null;
  const { sceneId, representation, proposedBoundary, panelKind, inspectionCard, reviewSettled } = snapshot;
  if (!["raw", "minimized_proposal"].includes(representation) ||
      typeof proposedBoundary !== "string" || !Object.hasOwn(categories, proposedBoundary) ||
      typeof reviewSettled !== "boolean" || (reviewSettled && sceneId !== "S003")) return null;

  const representationKey = representation === "raw" ? "raw" : "candidate";
  let blockIds;
  if (panelKind === "stream") {
    if (sceneId !== "S002" || typeof inspectionCard !== "string" || !Object.hasOwn(cards, inspectionCard)) return null;
    blockIds = ["stream." + inspectionCard];
  } else {
    if (inspectionCard !== "none") return null;
    if (panelKind === "record" && sceneId === "S005") {
      blockIds = ["S005." + representationKey, "record.common", "category." + proposedBoundary];
    } else if (panelKind === "none") {
      switch (sceneId) {
        case "cover":
        case "agenda":
          blockIds = [sceneId + ".main"];
          break;
        case "S001":
        case "S002":
          blockIds = [sceneId + ".main"];
          break;
        case "S003":
          blockIds = reviewSettled ? ["S003.entry", "S003.settled"] : ["S003.entry"];
          break;
        case "S004":
          blockIds = ["S004." + representationKey, "S004.common"];
          break;
        case "S005":
          blockIds = ["S005." + representationKey, "S005.common", "category." + proposedBoundary, "S005.handoff"];
          break;
      }
    }
  }

  if (!blockIds?.every(id => Object.hasOwn(speakerNotesBlocks, id))) return null;
  // Both reveal states use the same reading position as the script grows.
  return { blockIds, viewKey: sceneId === "S003" ? sceneId : blockIds.join("|") };
}
