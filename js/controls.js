// Each filter uses native radio inputs inside a disclosure. Arrow keys preview an option. Enter or Space selects it.
function picker(id, label, options, value) {
  const selected = options.find((o) => o[0] === value) || options[0];
  return `<div class="picker">
 <span class="field-label" id="${id}Title">${label}</span>
 <details id="${id}">
 <summary aria-labelledby="${id}Title ${id}Value"><span id="${id}Value">${esc(selected[1])}</span></summary>
 <div class="menu" role="radiogroup" aria-labelledby="${id}Title">
 ${options.map(([key, name]) => `<label><input type="radio" name="${id}" value="${key}" ${key === selected[0] ? "checked" : ""}><span>${esc(name)}</span></label>`).join("")}
 </div></details></div>`;
}
function bindPicker(id, onChoose) {
  const details = $("#" + id),
    button = details.querySelector("summary"),
    menu = details.querySelector(".menu");
  function close() {
    details.open = false;
    button.focus({ preventScroll: true });
  }
  details.addEventListener("toggle", () => {
    if (!details.open) return;
    document.querySelectorAll(".picker details[open]").forEach((el) => {
      if (el !== details) el.open = false;
    });
    menu.style.removeProperty("left");
    const rect = menu.getBoundingClientRect();
    if (rect.right > innerWidth - 16)
      menu.style.left = innerWidth - 16 - rect.right + "px";
    // Avoid clipping a row when a long list scrolls.
    menu.style.removeProperty("height");
    const maxHeight = menu.clientHeight;
    const fitting = [...menu.children].filter(
      (row) => row.offsetTop + row.offsetHeight <= maxHeight - 6,
    );
    if (fitting.length && fitting.length < menu.children.length) {
      const last = fitting.at(-1);
      menu.style.height = last.offsetTop + last.offsetHeight + 8 + "px";
    }
    const top = button.getBoundingClientRect().bottom;
    if (innerHeight - top < menu.offsetHeight + 20)
      window.scrollBy(0, top + menu.offsetHeight + 20 - innerHeight);
    const selected = menu.querySelector(":checked");
    menu.scrollTop = selected.parentElement.offsetTop - menu.clientHeight / 2;
  });
  button.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      details.open = true;
      menu.querySelector(":checked").focus({ preventScroll: true });
    }
  });
  // Keep the menu open during keyboard navigation until the user commits.
  const commit = (input) => {
    $("#" + id + "Value").textContent = input.nextElementSibling.textContent;
    close();
    onChoose(Number(input.value));
  };
  menu.onclick = (e) => {
    if (e.target.matches("input")) commit(e.target);
  };
  menu.onkeydown = (e) => {
    const items = [...menu.querySelectorAll("input")];
    const index = items.indexOf(e.target);
    const destinations = {
      ArrowDown: (index + 1) % items.length,
      ArrowUp: (index + items.length - 1) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    if (Object.hasOwn(destinations, e.key)) {
      e.preventDefault();
      const target = items[destinations[e.key]];
      target.focus({ preventScroll: true });
      target.parentElement.scrollIntoView({ block: "nearest" });
    }
    if (["Enter", " "].includes(e.key)) {
      e.target.checked = true;
      e.preventDefault();
      commit(e.target);
    }
  };
  details.onkeydown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };
  details.onfocusout = (e) => {
    if (e.relatedTarget && !details.contains(e.relatedTarget))
      details.open = false;
  };
}
document.addEventListener("pointerdown", (event) => {
  document.querySelectorAll(".picker details[open]").forEach((el) => {
    if (!el.contains(event.target)) el.open = false;
  });
});
const examOptions = labels.map((name, i) => [i, i === 4 ? "All exams" : name]);
