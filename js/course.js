function line(number, title, note, target, complete = false) {
  return link(
    target,
    `<span class="num ${complete ? "finished" : ""}">${complete ? "✓" : number}</span><strong>${esc(title)}</strong><small>${note}</small>${arrow}`,
    "line",
  );
}
function course(m) {
  const list = pool(m),
    final = m === 4,
    r = ranges[m];
  const next = list.find((p) => !done(p)) || list[0];
  const nextLecture = count(list) === list.length ? r[0] : next.lecture;
  const start = final
    ? "practice/4"
    : count(list) && !done(next)
      ? "practice/" + m + "/" + next.lecture + "/" + next.id
      : "lesson/" + nextLecture;
  const rows = final
    ? names
        .slice(0, 4)
        .map((name, i) =>
          line(pad(i + 1), name, pool(i).length + " problems", "practice/" + i),
        )
    : r.map((l) => {
        const questions = pool(m, l);
        return questions.length
          ? line(
              pad(l),
              lessons[l].title,
              count(questions) + " / " + questions.length + " complete",
              "lesson/" + l,
              count(questions) === questions.length,
            )
          : line(
              pad(l),
              "Review of Module " + (m + 1),
              "Mixed practice",
              "practice/" + m,
            );
      });
  main.innerHTML = `<div class="tabs" aria-label="Exam selection">${labels.map((label, i) => link("course/" + i, label, i === m ? "on" : "")).join("")}</div>
 <section class="hero"><div class="intro"><div class="label">${final ? "Lecture 23 · All exams" : "Exam " + pad(m + 1) + " · Lectures " + pad(r[0]) + "–" + pad(r.at(-1))}</div>
 <h1>${names[m]}</h1><p>${esc(desc[m])}</p>
 <div class="actions">${link(start, final ? "Mixed practice →" : count(list) && !done(next) ? "Continue studying →" : "Start learning →", "btn primary")}
 ${link(final ? "formulas" : "lab/" + m, final ? "Formulas" : "Simulation")}${link("videos/" + m, "Videos")}</div></div>
 <div class="art">${plot(final ? 0 : m, 0.32, 2, 2)}</div></section>
 <div class="between section-head"><h2>${final ? "Review by exam" : "Lectures"}</h2>${meter(list)}</div>
 <div class="lines">${rows.join("")}</div>`;
}
function equations(l) {
  return (
    '<div class="math">' +
    lessons[l].formulas.map((eq) => "<div>" + esc(eq) + "</div>").join("") +
    "</div>"
  );
}
function lesson(l) {
  const m = mod(l),
    list = pool(m, l),
    item = lessons[l],
    next = list.find((p) => !done(p)) || list[0];
  main.innerHTML = `<div class="narrow">${back(m)}
 <div class="eyebrow">Lecture ${pad(l)}</div><h1>${esc(item.title)}</h1>
 <p class="lead">${esc(item.summary)}</p>${equations(l)}
 <div class="box"><h3>Worked example</h3><p>${esc(item.example)}</p></div>
 <div class="actions">${link("practice/" + m + "/" + l + "/" + next.id, "Practice this lecture →", "btn primary")}${link("lab/" + m, labs[m])}</div>
 <details class="panel"><summary>Video lessons <small>${videos.filter((v) => v.lecture === l).length}</small></summary><div>${watch(l)}</div></details>
 <div class="between section-head"><h2>Practice</h2>${meter(list)}</div>
 <div class="lines">${list.map((p, i) => line(pad(i + 1), p.prompt.length > 78 ? p.prompt.slice(0, 78).replace(/\s+\S*$/, "") + "…" : p.prompt, p.parts.length + (p.parts.length === 1 ? " part" : " parts"), "practice/" + m + "/" + l + "/" + p.id, done(p))).join("")}</div>
 <div class="between actions">${back(m)}${lessons[l + 1] ? link("lesson/" + (l + 1), "Next lecture →") : link("practice/" + m, "Module review →")}</div></div>`;
}
