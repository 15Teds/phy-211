// Hash links work from both file:// and GitHub Pages project subdirectories.
function route() {
  cancelAnimationFrame(frame);
  let [page, exam, lecture, id] = location.hash.slice(1).split("/");
  const m = names[Number(exam)] ? Number(exam) : 0;
  const pages = {
    course: () => course(m),
    practice: () => practice(m, Number(lecture) || 0, id),
    lab: () => lab(m === 4 ? 0 : m),
    videos: () => library(m),
    lesson: () => (lessons[+exam] ? lesson(+exam) : course(0)),
    formulas,
    about,
  };
  if (!Object.hasOwn(pages, page)) page = "course";
  $("nav").innerHTML = Object.entries({
    course: "Course",
    practice: "Practice",
    lab: "Simulations",
    formulas: "Formulas",
    videos: "Videos",
  })
    .map(([slug, name]) =>
      link(
        ["videos", "practice"].includes(slug) ? slug + "/4" : slug,
        name,
        page === slug || (page === "lesson" && slug === "course") ? "on" : "",
      ),
    )
    .join("");
  $("nav .on")?.setAttribute("aria-current", "page");
  pages[page]();
  document.title =
    ($("h1")?.textContent || "Course") + " · PHY 211 Exam Prep & Learning";
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
$(".skip").onclick = (e) => {
  e.preventDefault();
  main.focus();
};
window.addEventListener("hashchange", route);
route();
