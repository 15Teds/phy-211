// Common data access and progress storage. Module 4 (zero based) is the cumulative review.
const bank = [...exam1, ...exam2, ...exam3, ...exam4];
const $ = (selector) => document.querySelector(selector);
const main = $("main");
const pad = (number) => String(number).padStart(2, "0");
const mod = (lecture) =>
  ranges.findIndex((numbers) => numbers.includes(lecture));
const pool = (module, lecture = 0) =>
  bank.filter(
    (p) =>
      (module === 4 || mod(p.lecture) === module) &&
      (!lecture || p.lecture === lecture),
  );
const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const link = (href, text, style = "btn") =>
  `<a class="${style}" href="#${href}">${text}</a>`;
const arrow =
  '<svg class="arrow" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>';
let progress = {};
const storageKey = "phy211.v2";
try {
  progress = JSON.parse(localStorage.getItem(storageKey) || "{}") || {};
  // Import previously completed parts from the original single-page release.
  if (!localStorage.getItem(storageKey)) {
    const old = JSON.parse(localStorage.phy211 || "{}");
    for (const [key, value] of Object.entries(old)) {
      const [i, j] = key.split("-").map(Number);
      if (value)
        progress["p" + String(i + 1).padStart(3, "0") + "-" + j] =
          value.includes("Correct") ? "correct" : "reviewed";
    }
  }
} catch {}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    $("footer span").textContent =
      "Progress is only available during this session.";
  }
}
const done = (p) => p.parts.every((_, j) => progress[p.id + "-" + j]);
const count = (problems) => problems.filter(done).length;
function meter(list) {
  const n = count(list);
  return `<div class="row status"><small>${n} of ${list.length} complete</small><progress aria-label="Completed problems" value="${n}" max="${list.length}"></progress></div>`;
}
const back = (m) => link("course/" + m, "← " + names[m], "back");
const labels = names.map((_, m) =>
  m === 4 ? "Final review" : "Exam " + (m + 1),
);
