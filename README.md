# What Leaves the Factory?

[Open the 14-slide demo](https://osangen.github.io/spc-l02-visual-demo/)

An interactive Lesson 2 case for Industrial AI Governance. Meridian is a fictional factory. Follow one camera record from capture to a proposed boundary. All data, paths and motion are illustrative. The demo never transfers a camera record.

## Present the lesson

Use the standalone walkthrough after Slide 15. Select **Next** or press **→** to reveal a slide. Each animation stops for discussion. **Previous** or **←** returns to the fully revealed page. When the comparison control has focus, the arrows change the selected item. Use **Tab** to move out of the control. The demo follows the device’s reduced-motion setting. Narrow screens stack the illustration below the question.

| Slide | What to explore |
| --- | --- |
| 1 · What Leaves the Factory? | Introduce the fictional inspection machine and the decision the group will make. |
| 2 · Follow the record | Preview the five chapters. |
| 3 · Five streams. One factory. | Compare the information needed for quality inspection and worker awareness. Select any of the five labels for its exposure question. |
| 4 · What does the camera see? | Ask what the raw footage could reveal beyond a person’s presence. |
| 5 · What if we kept only an event? | Watch the camera record become a proposed occupancy signal. Its accuracy remains unverified. |
| 6 · What can we still infer? | Compare three illustrative times in Zone A. Which details could reveal a pattern? |
| 7 · Where does the record go? | Identify the local processing boundary and the unresolved destination. |
| 8 · Could other copies exist? | Follow the dashed lines to logs, support copies and backups. Their existence and locations are unknown. |
| 9 · Who can access it? | Ask who has access, how long each copy persists and how deletion can be verified. |
| 10 · Could we send less? | Switch between **Raw video** and **Candidate event**. The original stays local in the proposed event route. Changing the item clears the previous boundary. |
| 11 · Is less data enough? | Discuss task fit, recipient and controls. The scenario prohibits continuous raw worker-facing video sent to a general external service. The proposed recipient remains unknown. |
| 12 · Where should it stay? | Select **Edge-only**, **Controlled cloud**, **Restricted** or **Prohibited**. Select the same choice again to clear it. No proposal authorizes a transfer. |
| 13 · What evidence is missing? | Review the five groups in the triage matrix. **View full record** expands all 16 fields for the selected item and proposal. |
| 14 · Defend your decision. | State the decision, risk, safeguard and evidence. Return to Slide 16 in the main deck before the group activity. |

Use **Escape** or the close button to dismiss an inspection or full record. Choices persist while navigating the demo. Refresh to start over.

## Presenter notes

Select **Speaker notes** to open the reading tab. Move it to a second window when presenting. The script follows each slide, open stream, reveal on Slide 8, proposed item, boundary and full record. Close a panel to return to the main script. Use the text size buttons to adjust the reader. Refreshing the reader reconnects it. After refreshing the demo, open **Speaker notes** again to start a new session.

## Local preview and checks

Serve this directory with Python 3 and open [the local demo](http://127.0.0.1:8014/).

```sh
python3 -m http.server 8014 --bind 127.0.0.1
```

The app uses static files with no build step. The browser checks require Node, Playwright and its Chromium and WebKit binaries. From a separate terminal with Playwright available to Node, run the following commands. You can substitute the live URL to verify a deployment.

```sh
node qa/verify.cjs http://127.0.0.1:8014/ chromium
node qa/verify.cjs http://127.0.0.1:8014/ webkit
```

[Slide catalog and scripts](scene-data.js) · [Teaching illustrations and copy](stages.js) · [Cover, agenda and controls](index.html) · [Layout and motion](styles.css) · [Navigation and choices](app.js) · [Notes reader](speaker-notes.js)
