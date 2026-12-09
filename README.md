# What Leaves the Factory?

An interactive Lesson 2 case study for Industrial AI Governance. Inspect five information streams from a fictional factory, follow one camera record, and propose a boundary while keeping the evidence gaps visible. [Open the live demo](https://osangen.github.io/spc-l02-visual-demo/)

## Present the lesson

Open the demo after Slide 15. The opening animation plays on load. **Next** opens the next scene and starts its animation, then the scene holds for discussion. **Previous** shows the preceding scene fully revealed. The left and right arrow keys also navigate, and the demo follows the system's reduced-motion preference.

The fifth scene displays the cue to return to Slide 16 and continue to the group activity. Presenter notes, stream cards, comparison controls, the proposed category, and the full 16-field camera record are available for discussion.

## Run locally

From this repository, start a local server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open the local demo in your browser. [Local demo](http://127.0.0.1:8000/index.html)

## Source

`index.html` and `styles.css` define the interface. `scene-data.js` contains the lesson copy, asset references and decision fields. `app.js` handles playback, inspection, proposals and keyboard navigation. The four PNG illustrations ship alongside the source.
