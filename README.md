# What Leaves the Factory?

[Open the Class 2 visualization](https://osangen.github.io/spc-l02-visual-demo/)

A fictional factory needs to know whether someone is in Zone B. The class follows one camera record and decides what evidence would justify moving a smaller record. No camera, external service or real worker data is involved.

## Present the case

Use **Previous** and **Next**. One press moves one slide. There are 14 slides and 13 forward presses, including in portrait and short landscape layouts.

- Right and Page Down advance. Left and Page Up go back. Enter and Space activate the focused button.
- Going back shows the finished slide immediately. Pressing Next during a transition moves straight to the next finished slide. Nothing advances on a timer.
- Students discuss the questions aloud. The presentation stores no student choice, and the last slide stays on screen until the presenter leaves it. The class continues at Slide 16 in the separate class deck.
- Reloading starts at the cover. System reduced motion skips all entrances.

## Instructor reference

The optional [instructor notes](speaker-notes.html) contain the full scripts, all five data streams, four boundary categories and 16 fields of the worked camera record. They can be read or printed independently. A reader opened separately in the same browser profile on the same site follows the current slide through BroadcastChannel when available. For synchronized use, keep one presentation running. The demo never opens a second window.

| Slides | What to look for |
| --- | --- |
| 01–03 | Establish the purpose, compare the five possible sources, and ask what to keep. |
| 04–05 | The frame stays local. A proposed event removes the picture. Suitability is unverified. |
| 06 | Three illustrative times on the same scale can suggest a routine without establishing identity. |
| 07–09 | The gate stays closed. Check possible logs, support copies and backups for access, retention and deletion. |
| 10–11 | Compare the two proposals. The named external use of continuous worker video is prohibited in this case. The event is held pending evidence. |
| 12–14 | Consider the four positions, identify the missing owner and ask the vendor for proof. The category remains open. |

## Preview and test

Serve the repository root using HTTP. There is no build step.

```sh
python3 -m http.server 8014 --bind 127.0.0.1
```

Run the browser harness with Node.js and Playwright available to Node, with Chromium and WebKit installed. Either command also accepts a deployed URL.

```sh
node qa/verify.cjs http://127.0.0.1:8014/ chromium
node qa/verify.cjs http://127.0.0.1:8014/ webkit
```

The harness checks navigation, the two-control limit, teaching content, marker positions, gate clearance in motion, matched layouts, input interruptions, reduced motion, touch, resizing, delayed fonts, an unavailable image, reloads and note synchronization. Review the actual imagery and motion as well, particularly the camera change at 04, the gate at 07–08 and the two aligned routes at 10–11.

## Maintain the presentation

- `scene-data.js` defines the ordered slides, spoken scripts and reference material.
- `stages.js` provides the complete resting scene for each ID. `app.js` owns the index, focus, input and sizing. `motion.js` only stages forward entrances.
- `styles.css` and `compact.css` define the presentation. The reader has its own markup, script and styles.
- All runtime art and fonts ship locally. See [artwork sources](ARTWORK.md) and the OFL licenses in `fonts/`. Maintain the original image proportions and update the registered overlays when replacing artwork.
- Keep the version query on imports and styles consistent across the demo and the reader. The site publishes from the root of the main branch.
