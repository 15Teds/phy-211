# PHY 211 Exam Prep & Learning

Open `index.html` in a browser. Keep the project folder together. Lessons, practice and simulations work offline. Videos open on YouTube. There are no package installs or build commands.

## Publish on GitHub Pages

1. Extract the ZIP and open the **phy-211** folder.
2. Copy its **contents** into your repository so `index.html` sits in the repository root. Preserve the lowercase names and subfolders.
3. In **Settings → Pages**, choose **Deploy from a branch**, then your branch and **/ (root)**. Save.
4. Open the Pages URL and try **Practice → Lecture**. Hash routes such as `#lesson/4` also work under a repository subpath.

The site is an independent, AI-assisted study aid. Verify answers before using them for assessment. Keep raw exports, private study histories and source PDFs outside the public repository.

## Where to edit

| Change                                                       | File                                             |
| ------------------------------------------------------------ | ------------------------------------------------ |
| Site title, navigation container, footer and file load order | `index.html`                                     |
| Exam names, descriptions and lecture numbers                 | `content/course.js`                              |
| Lesson copy, formulas and worked examples                    | `content/lessons.js`                             |
| Questions, units, hints and solutions                        | `content/problems/exam-1.js` through `exam-4.js` |
| YouTube references                                           | `content/videos.js`                              |
| Individual problem graphics                                  | `assets/diagrams/`                               |
| Type, spacing variables and overall layout                   | `css/base.css`                                   |
| Dropdown padding, buttons, lists and disclosures             | `css/components.css`                             |
| Page layouts and responsive rules                            | `css/pages.css`                                  |
| Grading and practice interactions                            | `js/practice.js`                                 |
| Exam overview and lesson pages                               | `js/course.js`                                   |
| Video library, formulas and About                            | `js/resources.js`                                |
| Graphs, animation and slider settings                        | `js/simulations.js`                              |
| Filters, shared helpers, progress and routes                 | `js/controls.js`, `js/core.js`, `js/router.js`   |

## Add a question

Copy a complete problem object into the appropriate exam array, separated by a comma. Use a fresh ID such as `p097` and a lecture number already in `content/lessons.js`. Lecture numbers 5, 10, 16, 22 and 23 are reviews. Mixed practice draws from the existing bank automatically.

- Keep IDs stable. Progress is keyed by ID and part position. Use a new ID when replacing a problem with a different one.
- A numeric `value` is checked within 1% in the displayed `unit`. Set `value` to `null` for a self-reviewed part. The `answer` and `solution` fields are what students see when revealing a solution.
- Put hints in order. An empty array uses the lecture formulas as fallback hints.
- Add an SVG to `assets/diagrams/` and set `figure.file` to its filename. Set `figure.collapsed` to `true` if revealing the graph could give away an answer. Omit `figure` for a text-only question.
- The SVGs are independent files. Update the graphic when changing a quantity shown on it.

## Change a video or lesson

Copy an existing entry in `content/videos.js` and use the 11-character YouTube ID after `watch?v=`. The channel list and counts update automatically. Each lesson's formulas also populate the searchable reference.

## Check your edits

Refresh the browser after saving. If you have Node.js, run `node tools/check.cjs` from this folder to validate file references, problem IDs, answer types and video ID format. This check does not verify the physics or live availability of videos.

Test the affected question on a narrow screen. Check a wrong answer and a correct answer, open the hint and solution, and try the diagram. Browser progress is local to the device and site address. Typed drafts survive navigation in the same tab until reload. **About & sources → Clear progress** resets the saved completion markers.
