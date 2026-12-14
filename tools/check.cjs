// Optional local content check. Only Node's built-in modules are required.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const html = read("index.html");
const context = vm.createContext({});
for (const [, src] of html.matchAll(/<script src="([^"]+)"/g)) {
  const script = new vm.Script(read(src), { filename: src });
  if (src.startsWith("content/")) script.runInContext(context);
}
const { lessons, videos, ranges, exams } = vm.runInContext(
  "({lessons,videos,ranges,exams:[exam1,exam2,exam3,exam4]})",
  context,
);
const ids = new Set(),
  files = new Set(),
  links = new Set();
let parts = 0;
for (const [m, exam] of exams.entries()) {
  for (const q of exam) {
    assert(
      /^p\d+$/.test(q.id) && !ids.has(q.id),
      "Missing or duplicate problem ID " + q.id,
    );
    ids.add(q.id);
    assert(
      lessons[q.lecture] && ranges[m].includes(q.lecture),
      q.id + " has the wrong lecture",
    );
    assert(
      q.prompt && q.parts.length,
      q.id + " needs a prompt and at least one part",
    );
    for (const part of q.parts) {
      assert(
        part.question &&
          part.answer &&
          part.solution &&
          Array.isArray(part.hints),
        q.id + " has an incomplete part",
      );
      assert(
        part.value === null || Number.isFinite(part.value),
        q.id + " requires a number or null",
      );
      parts++;
    }
    if (q.figure) {
      assert(
        q.figure.label &&
          read("assets/diagrams/" + q.figure.file).includes("<svg"),
        q.id + " needs a labeled SVG",
      );
      files.add(q.figure.file);
    }
  }
}
for (const video of videos) {
  assert(
    video.channel && video.title && ranges.flat().includes(video.lecture),
    "Check video " + video.title,
  );
  assert(
    /^[\w-]{11}$/.test(video.youtubeId),
    "Invalid YouTube ID " + video.youtubeId,
  );
  assert(!links.has(video.youtubeId), "Duplicate video " + video.title);
  links.add(video.youtubeId);
}
for (const [n, l] of Object.entries(lessons)) {
  assert(
    l.title && l.summary && l.example && l.formulas.length,
    "Incomplete lesson " + n,
  );
  assert(
    exams.flat().some((p) => p.lecture === Number(n)),
    "No problems for lecture " + n,
  );
}
console.log(
  "OK — " +
    ids.size +
    " problems, " +
    parts +
    " parts, " +
    files.size +
    " diagrams, " +
    links.size +
    " video links.",
);
