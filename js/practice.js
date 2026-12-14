// Keep typed answers when opening another lecture or a formula in this tab.
const drafts = new Map();
function answerCard(p, j) {
  const part = p.parts[j],
    key = p.id + "-" + j,
    tag = String.fromCharCode(65 + j);
  return `<section class="answer box" id="q${j}"><div class="part">Part ${tag}</div>
 <h3 id="prompt${j}">${esc(part.question)}</h3>
 ${part.value === null ? "<small>Work on paper, then compare your reasoning with the solution.</small>" : `<form><label class="input-unit"><input type="number" step="any" required placeholder="Your answer" aria-labelledby="prompt${j} unit${j}" value="${esc(drafts.get(key) || "")}"><span id="unit${j}">${esc(part.unit)}</span></label><button class="primary">Check</button></form>`}
 <div role="status" class="feedback">${progress[key] === "correct" ? "✓ Correct" : progress[key] ? "✓ Reviewed" : ""}</div>
 <div class="hints" aria-live="polite"></div>
 <div class="tools"><button class="hint">Show hint</button><details class="solution">
 <summary>Worked solution</summary><div><div class="math">${esc(part.answer)}</div><p>${esc(part.solution)}</p>
 <button class="mark">${progress[key] ? "Close solution" : "Mark reviewed"}</button></div></details></div>
 </section>`;
}
function attachAnswer(p, j) {
  const card = $("#q" + j),
    find = (s) => card.querySelector(s),
    part = p.parts[j],
    key = p.id + "-" + j;
  const hints = part.hints.length ? part.hints : lessons[p.lecture].formulas;
  let shown = 0;
  function record(status) {
    progress[key] = status;
    save();
    find(".feedback").textContent =
      status === "correct" ? "✓ Correct. " + part.answer : "✓ Reviewed";
    find(".mark").textContent = "Close solution";
    $("#partProgress").textContent =
      p.parts.filter((_, i) => progress[p.id + "-" + i]).length +
      " of " +
      p.parts.length +
      " parts complete";
  }
  find(".hint").onclick = () => {
    const row = document.createElement("p");
    row.textContent = hints[shown++];
    find(".hints").append(row);
    if (shown === hints.length) find(".hint").hidden = true;
    else find(".hint").textContent = "Next hint";
  };
  find(".mark").onclick = () => {
    if (!progress[key]) record("reviewed");
    find(".solution").open = false;
    find("summary").focus();
  };
  if (part.value === null) return;
  const input = find("input");
  input.oninput = () => {
    drafts.set(key, input.value);
    input.removeAttribute("aria-invalid");
    find(".feedback").textContent = "";
  };
  find("form").onsubmit = (event) => {
    event.preventDefault();
    if (
      Math.abs(input.valueAsNumber - part.value) <=
      Math.max(1e-9, Math.abs(part.value) * 0.01)
    )
      record("correct");
    else {
      find(".feedback").textContent =
        "Try again. Check the sign, units and rounding.";
      input.setAttribute("aria-invalid", "true");
      input.select();
    }
  };
}
function practice(m, l, id) {
  const questions = pool(m, l);
  if (!l)
    questions.sort(
      (a, b) =>
        ((Number(a.id.slice(1)) * 37) % 97) -
        ((Number(b.id.slice(1)) * 37) % 97),
    );
  if (!questions.length) return course(m);
  const p =
      questions.find((item) => item.id === id) ||
      questions[Number(id)] ||
      questions[0],
    idx = questions.indexOf(p),
    fig = p.figure;
  const href = (i) => "practice/" + m + "/" + l + "/" + questions[i].id;
  const options = [
    [0, "Mixed review"],
    ...Object.entries(lessons)
      .filter(([n]) => m === 4 || mod(+n) === m)
      .map(([n, o]) => [+n, pad(n) + " · " + o.title]),
  ];
  main.innerHTML = `<div class="between"><h1>Practice</h1>${back(m)}</div>
 <div class="filters practice-filter">${picker("exam", "Exam", examOptions, m)}${picker("lecture", "Lecture", options, l)}
 <button id="shuffle" ${questions.length < 2 ? "disabled" : ""}>Shuffle</button></div>
 <div class="between practice-head"><span class="label">Problem ${pad(idx + 1)} / ${pad(questions.length)}</span>
 <small id="partProgress">${p.parts.filter((_, i) => progress[p.id + "-" + i]).length} of ${p.parts.length} parts complete</small></div>
 <div class="workspace"><aside class="box setup"><h2>${esc(lessons[p.lecture].title)}</h2>
 <p>${esc(p.prompt)}</p>
 ${
   fig
     ? `<details class="drawing" ${fig.collapsed ? "" : "open"}><summary>${esc(fig.label)}</summary>
 <img src="assets/diagrams/${fig.file}" alt="${esc(fig.label)} for the preceding problem"></details>`
     : ""
 }
 <p class="muted">Use SI units and g ≈ 9.8 m/s² unless specified.</p>
 ${link("lesson/" + p.lecture, "Review lecture " + pad(p.lecture) + " →", "back")}
 <details class="related"><summary>Related videos</summary><div>${watch(p.lecture)}</div></details></aside>
 <div class="answers">${p.parts.map((_, j) => answerCard(p, j)).join("")}
 <div class="between">${idx ? link(href(idx - 1), "← Previous") : "<span></span>"}${idx + 1 < questions.length ? link(href(idx + 1), "Next problem →", "btn primary") : link(l ? "lesson/" + l : "course/" + m, "Finish review →", "btn primary")}</div></div></div>`;
  bindPicker("exam", (value) => {
    if (value !== m) location.hash = "practice/" + value;
  });
  bindPicker("lecture", (value) => {
    if (value !== l) location.hash = "practice/" + m + "/" + value;
  });
  $("#shuffle").onclick = () =>
    (location.hash = href(
      (idx + 1 + Math.floor(Math.random() * (questions.length - 1))) %
        questions.length,
    ));
  p.parts.forEach((_, j) => attachAnswer(p, j));
}
