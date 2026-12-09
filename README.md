# What Leaves the Factory?

An interactive Lesson 2 case study for Industrial AI Governance. Inspect five information streams from a fictional factory, follow one camera record, and propose a boundary while keeping the evidence gaps visible. [Open the live demo](https://osangen.github.io/spc-l02-visual-demo/)

## Present the lesson

Open the demo after Slide 15. The cover animates on load. Press **Next** for the agenda, then **Next** again for the factory walkthrough. Forward navigation starts each page's animation, then it holds for discussion. **Previous** shows the preceding page fully revealed. The left and right arrow keys also navigate, and the demo follows the system's reduced-motion preference.

The fifth scene displays the cue to return to Slide 16 and continue to the group activity. Stream cards, comparison controls, the proposed category, and the full 16-field camera record are available for discussion.

The opening names the five streams. **Next** opens the camera comparison automatically, with stream cards available during discussion.

## Speaker notes

Select **Speaker notes** in the demo header to open a separate reading tab on the current page. Selecting it again focuses the same tab. The reader has short opening cues for the cover and agenda, then follows the five numbered scene scripts. It shows the page title, connection status, and text-size controls above the spoken paragraphs.

| Scene | What the notes follow |
| --- | --- |
| 1. What leaves the factory? | The opening script introduces the five streams and asks what the task needs. |
| 2. Look inside one camera record | Each open stream card has its own script. Closing the card restores the camera explanation and its reading position. |
| 3. Expand the review | The opening paragraph introduces additional paths. The rest appears when the reveal completes. |
| 4. Raw video and the candidate event | The opening paragraph follows the selected representation. The rest explains minimum-data tradeoffs and the evidence gaps. |
| 5. Record the boundary and the gaps | The script follows the representation and proposed category. Opening the full record brings up its explanation. The main script ends with the Slide 16 handoff and continuing company use case. |

Use **Next** and **Previous** in the demo to move through the lesson. When sharing a single window, move the notes into a second window so you can read as the animation plays. Refreshing the notes reconnects to the open demo. After refreshing the demo itself, select **Speaker notes** there to start a new session. [Exact spoken-copy catalog](scene-data.js)

## Page-by-page guide

This guide follows a fresh visit using **Next**. It lists the screen copy after each animation and describes the motion you see on the way. The desktop walkthrough places the diagram on the left and the discussion question on the right. On narrow screens, the question, diagram, and supporting text stack.

### Cover

“What Leaves the Factory?” and “Follow one camera record to a boundary decision.” appear on a light panel. A dark technical grid frames the Meridian inspection machine. Three illuminated traces draw in around it with “Raw camera record”, “Candidate event”, and “Transfer held”.

### Agenda

“Follow the record” introduces five steps. The dark panel traces a route through the factory streams, camera record, possible copies, candidate event, and decision record.

1. Map the five streams
2. Open one camera record
3. Trace possible copies
4. Compare raw video with a candidate event
5. Record the boundary and evidence gaps

### Shared interface

- The header shows “Meridian”, “Industrial AI Governance” on wider screens, “Speaker notes”, and “Lesson 2”. In the walkthrough, a five-segment progress bar accompanies “SCENE 1 OF 5” through “SCENE 5 OF 5”.
- The navigation bar shows “Previous” and “Next”. An information line reads “Fictional teaching scenario. Motion and proposed routes are illustrative.”
- The light blue discussion card is headed “DISCUSSION QUESTION”. Keyboard focus reveals “Skip to the lesson”, and opened panels have a close icon.
- The transfer marker reads “Transfer held: evidence unresolved.” Choosing **Prohibited** changes the marker to “Do not transfer for this specified use.”
- Scenes 4 and 5 show a compact “Possible paths to verify” list with “Logs”, “Support copies”, “Backups”, and “Existence and location unverified.” Their “COURSE REFERENCE” reads “Continuous raw worker-facing video sent to a general external service.” followed by “The course scenario prohibits this specified transfer.”

### 1. What leaves the factory?

**On-screen text**

- Section label “QUALITY INSPECTION AND WORKER AWARENESS” with the subtitle “Five streams. One boundary decision.”
- The figure reads “Fictional production environment” and “Meridian”. Its five callouts read “Camera”, “LiDAR”, “Vibration”, “Maintenance notes”, and “Defect images”. The legend reads “Illustrative information flow”.
- The discussion card asks “What information does this proposed system use?” and adds “Identify the information before choosing a route.”
- Key terms read “Data stream: information arriving from a source.” and “Multimodal data: information in more than one form.”

**Visual and motion**

A blue and white factory inspection machine with a conveyor sits at the center. Five labels connect to the machine on desktop, with a blue Camera icon. On small screens the labels wrap below the machine. The 2.8-second opening sweeps a scan line across the machine and moves a small information packet along the conveyor illustration. [Factory illustration](spc_l02_20261208_r001__stk_002_l02_inspection.png)

### 2. Look inside one camera record

**On-screen text**

- Section label “RECORD INSPECTION” with the subtitle “Worked example: Camera”.
- The figure reads “Quality inspection and worker awareness” and “Camera”. Its two image labels are “Raw camera record” and “Proposed occupancy event”. Pink tags below them ask “Time: necessary?” and “Location: necessary?”
- A caption reads “Context attached when needed”. The figure legend reads “Illustrative derivation”.
- The discussion card asks “What would remain visible or inferable after changing the representation?” and adds “Task fit unverified”.
- “Inspect stream” offers “Camera”, “LiDAR”, “Vibration”, “Maintenance notes”, and “Defect images”.

**Key terms**

- “Raw data: the original captured information.”
- “Derived data: information produced from other data.”
- “Context: details that locate or explain a record.”
- “Inference: a fact someone may deduce from patterns or relationships.”

**Visual and motion**

Over 1.8 seconds, the raw frame grows out from the small factory illustration. The frame shows the production line and points to a simpler image with a blue event dot. The time and location tags sit under the respective images. Opening **Defect images** adds a drawing of a circular industrial component with bolt holes. [Raw camera frame](A003_camera_record.png) · [Candidate event](A004_candidate_event.png) · [Component illustration](spc_l02_20261208_r001__stk_004_l02_component.png)

<details>
<summary>Inspect stream panel text</summary>

| Panel title | Information | Candidate | Exposure question |
| --- | --- | --- | --- |
| Camera | Raw video can show workers, equipment, movement and layout. | In this fictional case, keep raw video local and consider only a necessary event, count or alert for a separately justified path. | What could its timing and location reveal about work patterns? |
| LiDAR | Spatial measurements made with light can reveal positions, routes, proximity and cell geometry. | In this fictional case, keep raw spatial data local and consider only a necessary zone event or aggregate. | What could those patterns reveal about occupancy and movement? |
| Vibration | Telemetry means equipment measurements or status information. Raw vibration waveforms can reveal machine condition, process timing and equipment behavior. | Keep raw waveforms local or restricted in this proposal. Restricted means additional review, redaction, isolation or role limits before the specified use. Consider a derived health feature if justified. | Could the smaller signal still reveal how the process operates? |
| Maintenance notes | Notes can contain names, machine IDs, supplier parts, failures and operational details. | Restrict the notes: require additional review, redaction, isolation or role limits before the specified use. Remove unnecessary personal, supplier and process details before considering remote use. | What sensitive information remains after obvious names are removed? |
| Defect images | Component images can carry metadata: details such as batch, time, line and quality context. | Consider a purpose-limited image with only necessary metadata. Bound access, meaning who can view or use it, and retention, meaning how long it persists. The supplied image stream may already be cropped. | Could the image or its context still reveal product or process information? |

Each panel ends with “Candidate only. Task fit, transfer permission and control evidence remain unresolved.”

</details>

### 3. Expand the review

**On-screen text**

- Section label “PATH REVIEW” with the subtitle “Worked example: Camera”.
- The figure reads “Proposed main route”. Its labels read “REVIEW SCOPE”, “LOCAL PROCESSING BOUNDARY”, “Raw camera record”, and “Destination unresolved”.
- “Possible paths to verify” introduces three cards labeled “Logs”, “Support copies”, and “Backups”. Each says “Existence and location unverified.”
- Below the cards is “Check access, retention and deletion across every applicable path.” The legend reads “Possible path: verify · Possible copy: verify”.
- The discussion card asks “Which other paths and copies must be investigated?”

**Key terms**

- “Log: a record created during operation.”
- “Access: who can view or use information.”
- “Retention: how long information persists.”
- “Deletion: which copies are removed, and how removal is verified.”

**Visual and motion**

The factory and camera image start inside a blue local boundary box. A solid route leads to a gate beside the unresolved destination. During the 9-second desktop reveal, the factory icon pulls back, then dashed branches draw toward the log, support-copy, and backup cards in sequence. A larger bracket expands around the review area. Narrow screens and reduced-motion settings show the complete map on entry.

### 4. Raw video and the candidate event

**On-screen text**

- Section label “REPRESENTATION COMPARISON” with the subtitle “Raw record stays local in the proposed minimum-data route.”
- The figure reads “Worked example: Camera” and “Local preprocessing: proposed”. The images are labeled “Local raw record” and “Proposed occupancy event”. The second also reads “Proposed outbound representation” and “Destination unresolved”. The legend reads “No transfer authorized”.
- The discussion card asks “What could the smallest useful representation be, and what still needs proof?” and adds “Task fit and controls remain unverified.”
- Below the figure, the open questions read “Task fit | destination | access | retention | deletion | owner”. The “Compare representations” control offers “Raw video” and “Candidate event”.
- Changing the representation shows “Representation changed. Reconsider the proposed boundary. No transfer authorized.” The optional raw view labels the outbound image “Raw camera record”.

**Key terms**

- “Data minimization: use the least information and movement that support the stated purpose.”
- “Edge processing: computation near the source of the data.”

**Visual and motion**

An arrow joins two frames. The local frame keeps the full factory camera image. In 650 milliseconds, the outbound frame crossfades from that same raw image to the blue event dot. A dashed outline marks the outbound frame, and a gate marker sits beside the unresolved destination. [Raw camera frame](A003_camera_record.png) · [Candidate event](A004_candidate_event.png)

### 5. Record the boundary and the gaps

**On-screen text**

- Section label “DECISION RECORD” with the subtitle “Return to Slide 16, then defend the decision in the group activity.”
- The figure reads “Edge-vs-Cloud Telemetry Triage Matrix” and “Worked example: Camera”. The legend reads “Record the same decision”. The “View full record” button opens “Full camera record”.
- The discussion card asks “Which boundary would you propose, and what evidence is still needed?” and adds “Evidence gaps remain”.
- “Propose a boundary” offers “Not selected”, “Edge-only”, “Controlled cloud”, “Restricted”, and “Prohibited”. Its initial feedback reads “Proposed category: not selected. No transfer authorized.”

**Visual and motion**

Small factory and event illustrations sit above five cards. Over 2.4 seconds, the cards line up into a matrix with the group names on the left and the full decision text on the right. The discussion card and category menu sit alongside the matrix on desktop. The full record opens in a scrollable panel with field names and values.

| Matrix row | Text during assembly | Text after assembly |
| --- | --- | --- |
| Data and purpose | Proposed occupancy event · Worker awareness | Proposed occupancy event. Worker-awareness candidate; adequacy unverified. |
| Proposed route | Local preprocessing · Destination unresolved | Local preprocessing proposed. Destination unresolved. No transfer authorized. |
| Required controls | Context · Access · Retention · Deletion | Task fit, necessary context, access, retention and deletion need evidence. |
| Evidence and owner | Possible copies · Owner unnamed | Evidence unverified. Owner unnamed. Verify applicable copies and support access. |
| Proposed category | Not selected · Transfer held: evidence unresolved. | Not selected · Transfer held: evidence unresolved. |

If the presenter selected **Raw video** in Scene 4, the data row reads “Raw camera record. Worker-awareness candidate; adequacy unverified.” Selecting a category updates the proposed category row and the feedback next to the menu.

**Boundary categories**

- “Edge-only: keep the classified item within the local boundary; assess derived outbound information separately.”
- “Controlled cloud: a justified remote path with required controls; this example has not verified them.”
- “Restricted: additional review, redaction, isolation or role limits before the specified use.”
- “Prohibited: do not permit the specified use or movement for the stated purpose.”

<details>
<summary>Proposal feedback and full camera record text</summary>

| Selection | On-screen feedback |
| --- | --- |
| Not selected | Proposed category: not selected. No transfer authorized. |
| Edge-only | Proposed: edge-only for this item. Assess any derived outbound signal separately. Local controls still need evidence. |
| Controlled cloud | Proposed: controlled cloud. Task fit, destination, access, retention, deletion and owner remain unresolved. Transfer held. |
| Restricted | Proposed: restricted. Specify the extra review or limits, the processing location and the recipient. Transfer held. |
| Prohibited | Proposed: prohibited for the specified use. Do not transfer this item for that use. |

The full record shows “Output: a result produced by the system.” before `retention`. The values below describe the default candidate example. With **Raw video**, `data_item` reads “Raw camera record” and `raw_or_derived` reads “Raw”. The `boundary_category` value follows the selected category.

| Field | Default value |
| --- | --- |
| `data_item` | Proposed occupancy event |
| `modality` | Video input; a derived event is the proposed transformed representation. |
| `business_purpose` | Candidate worker-awareness review subtask within the fictional quality/worker-awareness case. Adequacy unverified. |
| `capture_location` | Fictional Meridian production environment; exact location unspecified. |
| `sensitivity_and_inference` | Raw information may reveal people, equipment, movement and layout. A candidate event and context may still reveal activity. |
| `raw_or_derived` | Derived candidate |
| `processing_location` | Local preprocessing proposed; implementation unverified. |
| `transfer_path` | No authorized transfer. Candidate destination and recipient unresolved. |
| `retention` | Unknown for raw, derived, outputs (system results) and logs. |
| `access_roles` | Unknown; name the roles and support-access conditions. |
| `deletion_rule` | Unknown; define scope and inspect evidence across applicable copies. |
| `boundary_category` | Not selected |
| `required_controls` | Justified task fit and necessary context; permitted recipient/use; access, retention, deletion and applicable support/copy controls. |
| `prohibited_use` | Reuse outside the stated purpose. Separate source reference: continuous raw worker-facing video transfer to a general external service is prohibited for this scenario; the current proposal does not establish that destination. |
| `vendor_question` | What evidence establishes storage, support access, retained copies and deletion for the proposed path? |
| `owner` | Unknown; a responsible owner must be named. |

</details>

## Run locally

From this repository, start a local server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open the local demo in your browser. [Local demo](http://127.0.0.1:8000/index.html)

## Source

`index.html` and `styles.css` define the interface. `scene-data.js` contains the lesson copy, asset references and decision fields. `app.js` handles playback, inspection, proposals and keyboard navigation. The four PNG illustrations ship alongside the source.
