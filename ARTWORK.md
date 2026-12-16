# Industrial AI Governance · Class 02 artwork

The Class 2 deck at revision `0b6dd4e` supplies the master artwork. These files were compared byte for byte against that checkout. This site serves its own copies.

| Class deck folder | Files in this project |
| --- | --- |
| `assets/opening/` | `assets/osan-inspection.webp`, `assets/osan-edge.webp`, `assets/osan-review.webp` |
| `assets/meridian/` | `assets/camera.webp`, `assets/cutaway.webp`, `assets/defects.webp`, `assets/dossier.webp`, `assets/lidar.webp`, `assets/lock.webp`, `assets/notes.webp`, `assets/storage.webp`, `assets/vibration.webp` |
| `fonts/` | `fonts/Inter-Latin.woff2`, `fonts/Sora-Latin.woff2`, `fonts/Inter-OFL.txt`, `fonts/Sora-OFL.txt` |

## Living factory cover

The inspection cell, articulated arm, rotating workpiece and technician are original 3D geometry modeled for this cover, using the class machine as the visual reference. The deck plays local, silent 30 fps renders. No 3D engine runs during a presentation.

| File | Role |
| --- | --- |
| `assets/meridian-intro.mp4` | 180 frames from the macro shot to the working cell |
| `assets/meridian-cycle.mp4` | 720 frames of continuous inspection, with the repeated endpoint omitted |
| `assets/meridian-opening.webp` | First macro frame while the opening loads |
| `assets/meridian-still.webp` | Full view for reduced motion and playback fallback |

Both films are 1536 × 1024. The optical overlays in `stages.js` use the same 3:2 aspect ratio. The lens center is at (900, 118) on a 1152 × 768 canvas. The thumbnail samples the fictional rendered scene once. The browser never accesses a device camera. The gate, labels and title remain native page elements. Keep the four assets synchronized when changing the camera.

## Slides 02–14

The current runtime uses original 3D renders in `assets/models/`. The physical miniatures share the cover’s studio lighting and materials. The review display uses a second camera to render the robot and the gear. The illustrative upper camera view comes from the same 3D cell used for the cover, with floor tiles and an elevated camera angle.

| Files under `assets/models/` | Purpose |
| --- | --- |
| `cell`, `briefing` | Small renders of the original factory and review station |
| `lens`, `lidar`, `vibration`, `notes`, `defects` | Working sensor bench |
| `observe`, `footage` | One-time observation and continuous footage from the same camera |
| `edge-open`, `edge` | Local computer reveal and working model |
| `drawer-open`, `drawer` | Conceptual review drawer opening and open view |
| `access`, `retention`, `deletion` | Three evidence questions |
| `local`, `cloud`, `restricted`, `ban` | Four possible positions with equal visual weight |
| `table` | Review station and engineers |

Every MP4 is silent and paired with a WebP. The `observe` poster is the last frame of the observation and also appears on slide 05. The processor and drawer use a separate first-frame poster during each reveal. Their resting views use the corresponding loop posters. Never replay the short reveals continuously. Time and decision graphics on 06 and 13 use native type and CSS to preserve legibility. Only reflections repeat.

## Earlier reference illustrations

The built-in image generation tool produced three illustrations using the industrial artwork as a reference. The WebP illustrations are retained as source references. The current models replace them on the animated slides. These are illustrative views of the fictional case. The tray represents items to investigate. Its presence does not establish that any such copies exist.

The following are the original generation prompts.

### [Camera view](assets/zone-b.webp) · 1672 × 941

> Create one wide landscape 16:9 image for an industrial AI lesson. Use the reference as the exact fictional Meridian inspection cell, style and character. Make a NEW viewpoint, a tight, high-angle camera POV from above and behind the technician’s right shoulder looking diagonally down at the console and steel gear. We are looking THROUGH the camera, so exclude the camera and its pole. Full bleed. The SAME single adult technician seen from the back, yellow hard hat, orange reflective vest, white sleeves and navy blue trousers, fills the right third, one hand at the touchscreen showing a white gear outline on muted blue. Keep helmet and shoulders completely in frame. The left half is the blue-glazed inspection enclosure, bright yellow robot arm above the large circular steel gear with holes. The center of the gear is near 32% across. Show some pale walkway with a yellow and black striped floor marking at lower right. Natural convincing foreshortening from above, not a front view. Keep exquisite dimensional studio product illustration, realistic brushed metal, pastel mint and pink machine panels, soft shadows and bright diffuse light, finely detailed premium industrial miniature. Fill the frame with the scene, crop into surroundings. No white margins, borders, text, watermark, graphics, HUD, recording marks or annotations.

### [Review tray](assets/review-tray.webp) · 2172 × 724

> Create one premium product illustration that will be the lower cutaway reveal in an industrial AI lecture, wide 3:1 landscape on pure white. Match the exact materials, miniature studio-render finish, soft pastel enamel panels, machined silver metal and bright lighting of the reference machine. Show ONLY an isolated long shallow industrial specimen drawer, centered, facing the viewer STRAIGHT ON and seen a little from above so its contents are visible. A single piece of hardware, three equal recessed display bays side by side separated by thin silver partitions. Within the open drawer show exactly THREE prominent, separate miniature objects neatly arranged: left, a sky blue mechanical paper log printer with a long strip of paper curling out showing abstract gray lines, center an open, front-facing, small mint green technical support laptop with a simple image of the yellow robot arm from the reference on the display, right, a set of two square external backup drive cartridges stacked with brushed aluminum lids and blush pink accents. All three are proud of the tray, tall enough to be instantly recognizable. White and pastel yellow drawer front with a single silver pull centered at the lower edge. Subtle pastel yellow inside edge and pastel blue, mint and blush enamel tabs. Precision bezel, rounded corners, tiny screws, seams and real contact shadows. Symmetrical straight horizontal front lip. Fit the complete tray edge-to-edge within the image with thin margin, no cropping. White surrounding background. No equipment above the drawer. No technician. No words, lettering, labels, digits, logos, lines between objects, graphics, or floating elements.

### [Boundary categories](assets/categories.webp) · 1774 × 887

Each of the four quadrants is displayed separately at equal size.

> An asset sheet of four separate premium industrial miniatures on pure white, landscape 2:1, arranged as a precise TWO BY TWO grid, no touching, no frames, with pristine plain white gutters exactly down the vertical center and across the horizontal center. Use the reference for material, finish, perspective and product styling only. Exactly one independent object in the middle of each quadrant, equal visual weight. Each is a detailed studio-lit soft 3D object with brushed metal, rounded enamel panels, tiny fasteners, bright pastel sky blue, mint green, butter yellow and pastel pink details, gentle ground shadow. Top left quadrant: compact industrial edge computer with silver aluminum cooling fins on top, dark ports and blue network cable loop on a pastel blue platform. Top right quadrant: a tactile ivory white cloud sculpture above a tiny boxy two-tier mint server on a mint platform, cloud computing. Bottom left quadrant: a butter yellow industrial file folder holding pastel sheets with a small actual closed padlock on the front, restricted documents. Bottom right quadrant: upright circular polished metal prohibition symbol with a diagonal bar across a pastel pink face, standing on a matching small blush metal pedestal. All four seen from the same close product photography 3/4 angle slightly above front. Each has ample white space around it. Pure white background. No text, no lettering, no brands, no frames, no arrows, no people, nothing connecting the objects.
