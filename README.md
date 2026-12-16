# What Leaves the Factory?

[Open the Class 2 visualization](https://osangen.github.io/spc-l02-visual-demo/)

A fictional factory needs to know whether someone is in Zone B. The class follows one camera record and decides what evidence would justify moving a smaller record. No camera, external service or real worker data is involved.

## Present the case

Click **Speaker Notes** once to open a separate tab for the current slide. A green **Following** indicator confirms that it is paired. Share just the demo tab. For a two-screen presentation, move the notes tab to the presenter display. Reload the demo to replay the opening after setup.

Use **Previous** and **Next** in the demo. The notes follow both directions. One press moves one slide. There are 14 slides and 13 forward presses, including in portrait and short landscape layouts.

- Right and Page Down advance. Left and Page Up go back. Enter and Space activate the focused button.
- Going back shows the finished slide immediately. Previous from the agenda returns to the working cell. Next can interrupt the close-up or any transition. Nothing advances on a timer.
- Students discuss the questions aloud. The presentation stores no student choice, and the last slide stays on screen until the presenter leaves it. The class continues at Slide 16 in the separate class deck.
- Reloading starts at the cover. System reduced motion skips all entrances.

## The living factory

The six-second opening pulls back from a gear under inspection. A frame travels from the operator to the Raw video icon, then the marker stops on the factory side of the gate. A silent 24-second cycle keeps the cell working while the class talks. The record stays held. The observation plays once per page load.

Next carries the current camera view into the first agenda station. Both films pause when the cover is hidden. A reduced-motion preference, blocked playback or a media failure leaves the complete view and the same teaching cues available as a still.

## The animated lesson

The agenda miniatures introduce five stations. Each subsequent stop keeps the original lesson text and one press still advances one slide. The most useful visual cues for the presenter are below.

| Slides | What the audience sees |
| --- | --- |
| 02–03 | The working camera carries into the five sensor demonstrations. |
| 04–05 | A short elevated view pauses on a specific frame. That same picture stays in view as brackets pass through the proposed local processor and become the event symbol. |
| 06 | Three fixed times appear on one scale. A translucent strip reveals the cluster near 08:00. |
| 07–08 | The machine keeps working and the marker stays at the gate. A drawer opens to show examples to investigate. Their existence is unverified. |
| 09 | A credential and lock, a clock and storage stack, and separate document layers pose three questions for every applicable copy. |
| 10–11 | The two routes stay aligned. A striped barrier marks the prohibited use. The other proposal stays on hold. |
| 12–13 | Four equally weighted positions lead to the worked entry. The category is open and the owner is still unnamed. |
| 14 | The entry moves to the reviewers’ desk. The same robot continues operating on their display. |

Motion never controls the slide number. Previous returns to a complete view without replaying the observation, derivation or drawer entrance. A hidden tab stops playback. Returning resumes the completed view. System reduced motion uses static artwork, as does a player that cannot start. The diagrams, labels and status remain available in those states.

## Speaker notes

The reader shows one word-for-word script at a time. Read the final paragraph marked in yellow, too. Adjust the text with **A−**, **Reset** and **A+**. Printing includes the full script for all 14 slides.

The slide menu opens a passage or the separate **Reference** section in manual mode without changing the audience view. The reference covers the five data streams, four boundary categories and 16 fields of the worked camera record. Select **Reconnect** to follow the presentation again.

Each demo links to its own reader through BroadcastChannel in the same browser profile and on the same site. A [reader opened directly](speaker-notes.html) can follow a single active demo. If there are multiple demos, open **Speaker Notes** from the one you are presenting. Manual reading remains available when cross-tab messaging is unavailable.

| Slides | What to look for |
| --- | --- |
| 01–03 | Establish the purpose, compare the five possible sources, and ask what to keep. |
| 04–05 | The frame stays local. A proposed event removes the picture. Suitability is unverified. |
| 06 | Three illustrative times on the same scale can suggest a routine without establishing identity. |
| 07–09 | The gate stays closed. Check possible logs, support copies and backups for access, retention and deletion. |
| 10–11 | Compare the two proposals. The named external use of continuous worker video is prohibited in this case. The event is held pending evidence. |
| 12–14 | Consider the four positions, identify the missing owner and ask the vendor for proof. The category remains open. |

## Preview and test

Serve the repository root over HTTP with byte ranges enabled for video playback. There is no build step.

```sh
npx http-server . -p 8014 -a 127.0.0.1 -c-1
```

Run the browser harness with Node.js and Playwright available to Node, with Chromium and WebKit installed. The commands also accept a deployed URL. The scenes check covers shared players, one-time actions and isolated playback failures. The factory and loop checks run for five minutes each. The loop suite stresses all 18 miniature films together, while the presentation shows at most five models at once.

```sh
node qa/verify.cjs http://127.0.0.1:8014/ chromium
node qa/verify.cjs http://127.0.0.1:8014/ webkit
node qa/notes.cjs http://127.0.0.1:8014/ chromium
node qa/notes.cjs http://127.0.0.1:8014/ webkit
node qa/scenes.cjs http://127.0.0.1:8014/ chromium
node qa/scenes.cjs http://127.0.0.1:8014/ webkit
node qa/loops.cjs http://127.0.0.1:8014/ chromium 300
node qa/loops.cjs http://127.0.0.1:8014/ webkit 300
node qa/factory.cjs http://127.0.0.1:8014/ chromium 300
node qa/factory.cjs http://127.0.0.1:8014/ webkit 300
```

The harness checks the three footer controls, teaching content, marker positions, gate clearance in motion, matched layouts, input interruptions, reduced motion, touch, resizing, delayed fonts, an unavailable image and reloads. The notes suite opens a real second tab and checks the exact script, slide changes, independent presentations, manual mode, reconnect and print. Review the actual imagery and motion as well, particularly the camera change at 04, the gate at 07–08 and the two aligned routes at 10–11.

## Maintain the presentation

- `scene-data.js` defines the ordered slides, spoken scripts and reference material.
- `stages.js` provides the complete resting scene for each ID. `app.js` owns the index, focus, input and sizing. `motion.js` only stages forward entrances.
- `living.js` manages both silent films, time-based camera cues, reduced motion and playback failures. The presenter has no media controls.
- `exhibits.js` manages slides 02–14. A matching film continues across adjacent slides. The next short entrance can preload while the current model is on stage. Leaving a scene releases its other players.
- `styles.css`, `compact.css` and `exhibits.css` define the presentation. The reader has its own markup, script and styles.
- All runtime art and fonts ship locally. See [artwork sources](ARTWORK.md) and the OFL licenses in `fonts/`. Maintain the original image proportions and update the registered overlays when replacing artwork.
- Keep the version query on imports and styles consistent across the demo and the reader. The site publishes from the root of the main branch.
