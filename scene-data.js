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
    "presenter_script": "The slides introduced five streams used for quality inspection and worker awareness. Here they share one production environment. The moving symbols stand for information, not measured traffic. We will examine one camera example closely, while keeping the other four streams available for comparison.",
    "advance_cue": "Advance after the audience can identify the five stream labels.",
    "optional_question": "not_applicable: orientation uses the visible learner question without adding a separate response task.",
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
    "presenter_script": "The raw record may show people, equipment, movement and layout. A smaller candidate might be an occupancy event. Whether that event is accurate or sufficient for the task is still unknown. Time and location are context attached to a record; they are not an automatic next stage in a pipeline. Those details may reveal activity even when the raw image stays local.",
    "advance_cue": "Advance after the camera layers are visible. Close any other stream card before the next scene.",
    "optional_question": "What might time and location reveal even when the raw image stays local?",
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
    "presenter_script": "The main input is only part of the review. These dashed branches are possible paths to investigate, not observations of a real service. Logs, support copies and backups can create separate questions about information, location and access. The review scope expands around those questions. The local processing boundary does not move, and the transfer remains stopped.",
    "advance_cue": "Advance only after the three possible-path labels and the review-scope bracket are readable.",
    "optional_question": "Which of these paths would you need evidence about before allowing transfer?",
    "evidence_or_simulation_label": "Fictional teaching scenario. Motion and proposed routes are illustrative.",
    "animation_beats": [
      "B003"
    ]
  },
  {
    "scene_id": "S004",
    "title": "Choose the proposed representation",
    "headline": "Choose the proposed representation",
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
    "presenter_script": "Switch the proposed outbound representation from raw footage to a candidate occupancy event. The raw record remains local in this proposal. We have changed the representation, not proved that the event is useful, that context is harmless, or that a recipient's controls operate. The possible secondary paths stay visible as questions. The course separately prohibits continuous raw worker-facing video sent to a general external service for this scenario.",
    "advance_cue": "Leave the selected representation visible and advance to the decision record.",
    "optional_question": "Which information changed, and which questions stayed open?",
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
    "presenter_script": "The objects we inspected now become fields in the decision record. Propose a category and keep the missing evidence visible. A category is not proof that a route operates as intended. We will return to Slide 16 to interpret the comparison. Then your group will apply the same questions to Meridian's five streams and report its decision, risk, safeguard and evidence need.",
    "advance_cue": "Use the manual Return to Slide 16 instruction. Do not launch an unverified URL.",
    "optional_question": "What evidence would you need before allowing an outbound path?",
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
  "I003": "Reveal possible paths",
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
  "opening": "You have identified the five streams. Now follow one camera record and see what the boundary decision needs to include.",
  "transition": "The map has become a decision record, and the missing evidence is still visible. We will return to Slide 16 to interpret the comparison. Then your group will apply these questions to all five streams and report a decision, a risk, a safeguard and an evidence need.",
  "cardFooter": "Candidate only. Task fit, transfer permission and control evidence remain unresolved.",
  "representationChanged": "Representation changed. Reconsider the proposed boundary. No transfer authorized.",
  "referenceItem": "Continuous raw worker-facing video sent to a general external service",
  "referenceRule": "The course scenario prohibits this specified transfer.",
  "outputDefinition": "Output: a result produced by the system.",
  "held": "Transfer held: evidence unresolved.",
  "prohibited": "Do not transfer for this specified use."
};
