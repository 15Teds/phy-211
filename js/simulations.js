let frame;
function plot(m, t = 0.36, a = 45, b = 20) {
  // Each animation uses a normalized time between zero and one.
  let x = 45 + 310 * t,
    y = 170 - 500 * t * (1 - t),
    r = t * Math.PI * 2,
    c = 200 + 78 * Math.cos(r),
    d = 110 - 78 * Math.sin(r),
    u = 75 + 75 * Math.min(1, 2 * t),
    v = 209;
  if (m == 2 && t > 0.5) {
    let k = (t - 0.5) * 150;
    u += (k * (a - b)) / (a + b);
    v += (k * 2 * a) / (a + b);
  }
  let w = 200 + 80 * Math.cos(r),
    zig = Array.from(
      { length: 25 },
      (_, i) =>
        40 +
        ((w - 60) * i) / 24 +
        "," +
        (i == 0 || i == 24 ? 110 : i % 2 ? 95 : 125),
    ).join(" ");
  return `<svg viewBox="0 0 400 220" role="img" aria-label="${labs[m] || "Motion graph"}"><defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="black" stroke="none"/></marker></defs><g fill="none" stroke="#171717" stroke-width="1.8">${
    [
      `<path d="M30 170H377 M45 187V22" stroke-width="1" marker-end="url(#tip)"/><path d="M45 170Q200 ${170 - 250} 355 170" stroke-dasharray="6 5"/><path d="M45 170L100 81" marker-end="url(#tip)"/><circle cx="45" cy="170" r="4" fill="black"/><circle cx="${x}" cy="${y}" r="8" fill="black"/><path d="M${x} ${y}v${170 - y}" stroke="#999" stroke-dasharray="3 4"/><path d="M77 170Q77 153 63 144"/><g class="labtext" fill="black" stroke="none" font-size="16" font-family="Georgia" font-style="italic"><text x="80" y="82">v₀</text><text x="84" y="154">θ</text><text x="365" y="188">x</text><text x="27" y="30">y</text></g>`,
      `<circle cx="200" cy="110" r="78" stroke-dasharray="5 4"/><path d="M200 110L${c} ${d}l${-42 * Math.sin(r)} ${-42 * Math.cos(r)}" marker-end="url(#tip)"/><circle cx="200" cy="110" r="3" fill="black"/><circle cx="${c}" cy="${d}" r="9" fill="black"/>`,
      `<path d="M20 147H380"/>${[u, v].map((x, i) => `<rect x="${x}" y="90" width="59" height="42" rx="4" fill="${i ? "white" : "black"}"/><circle cx="${x + 12}" cy="139" r="7"/><circle cx="${x + 47}" cy="139" r="7"/><text x="${x + 25}" y="117" stroke="none" fill="${i ? "black" : "white"}">${i ? "B" : "A"}</text>`).join("")}`,
      `<path d="M32 65V155H360 M200 48V168" stroke-dasharray="4 4"/><polyline points="32,110 ${zig}"/><rect x="${w - 20}" y="66" width="40" height="88" rx="4" fill="black"/>`,
    ][m]
  }</g></svg>`;
}
// Each control is [label, unit, minimum, maximum, initial value].
function lab(m) {
  let vars = [
    [
      ["Angle", "°", 10, 80, 40],
      ["Launch speed", "m/s", 5, 45, 25],
    ],
    [
      ["Radius", "m", 1, 10, 4],
      ["Speed", "m/s", 1, 12, 5],
    ],
    [
      ["Mass A", "kg", 1, 5, 2],
      ["Mass B", "kg", 1, 5, 3],
    ],
    [
      ["Mass", "kg", 1, 10, 3],
      ["Spring constant", "N/m", 5, 100, 30],
    ],
  ][m];
  main.innerHTML = `<div class="tabs lab-tabs">${labs.map((n, i) => link("lab/" + i, n, i == m ? "on" : "")).join("")}</div>
<h1>${labs[m]}</h1>
<p>${["Launch and landing are level. Ignore air resistance. Try complementary angles at the same speed.", "The arrow shows instantaneous velocity. Double the speed and watch the inward acceleration.", "Cart A approaches at 2 m/s. Cart B starts at rest. Predict which cart will reverse in an elastic collision.", "The block starts 0.20 m from equilibrium. Increase stiffness and compare the period."][m]}</p>
<div class="box lab">
<div><div id=graph></div><div class=read></div></div>
<div>${vars.map(([n, u, min, max, x], i) => `<label><span class=between>${n} <b id="val${i}"></b></span><input type=range id="r${i}" min=${min} max=${max} value=${x}></label>`).join("")}
<div class=row><button id=play class=primary>Play</button><button id=reset>Reset</button></div><br>${link("lesson/" + [4, 8, 12, 21][m], "Open related lesson →", "back")}</div></div>`;
  let t = 0,
    running = false,
    last = 0;
  function draw(now) {
    let a = +$("#r0").value,
      b = +$("#r1").value,
      ang = (a * Math.PI) / 180,
      T = [
        (2 * b * Math.sin(ang)) / 9.8,
        (2 * Math.PI * a) / b,
        4,
        2 * Math.PI * Math.sqrt(a / b),
      ][m];
    if (running) {
      t += Math.min(0.05, (now - last) / 1000) / T;
      if (t >= 1) {
        if (m == 1 || m == 3) t %= 1;
        else {
          running = false;
          t = 1;
        }
      }
    }
    last = now;
    $("#play").textContent = running ? "Pause" : t == 1 ? "Replay" : "Play";
    vars.forEach(
      (v, i) => ($("#val" + i).textContent = $("#r" + i).value + " " + v[1]),
    );
    let f = (x) => x.toFixed(2),
      R = b * Math.cos(ang) * T,
      H = (9.8 * T * T) / 8;
    let art = plot(m, t, a, b);
    if (!m) {
      let scale = Math.min(310 / R, 138 / H),
        X = scale * R,
        Y = scale * H;
      art = `<svg viewBox="0 0 400 220" role="img" aria-label="Flight trajectory"><path d="M25 180H380M35 190V15" stroke="#888"/><path d="M35 180q${X / 2} ${-2 * Y} ${X} 0" stroke="black" fill="none" stroke-dasharray="5 4"/><circle r="7" cx="${35 + t * X}" cy="${180 - 4 * Y * t * (1 - t)}"/><text x="35" y="205" font-size="12">0 m</text><text x="${Math.max(97, 35 + X)}" y="205" text-anchor="middle" font-size="12">${f(R)} m</text></svg>`;
    }
    $("#graph").innerHTML = art;
    $(".read").innerHTML = [
      `Flight time ${f(T)} s · Range ${f(R)} m<br>Peak height ${f(H)} m · Height now ${f(4 * H * t * (1 - t))} m`,
      `Period ${f(T)} s · Inward acceleration ${f((b * b) / a)} m/s²`,
      `After impact: A ${f((2 * (a - b)) / (a + b))} m/s · B ${f((4 * a) / (a + b))} m/s<br>Total momentum ${2 * a} kg·m/s`,
      `Period ${f(T)} s · Displacement ${f(0.2 * Math.cos(2 * Math.PI * t))} m`,
    ][m];
    if (running) frame = requestAnimationFrame(draw);
  }
  function reset() {
    cancelAnimationFrame(frame);
    running = false;
    t = 0;
    draw(0);
  }
  $("#play").onclick = () => {
    cancelAnimationFrame(frame);
    running = !running;
    if (t == 1) t = 0;
    last = performance.now();
    draw(last);
  };
  $("#reset").onclick = () => {
    vars.forEach((v, i) => ($("#r" + i).value = v[4]));
    reset();
  };
  $("#r0").oninput = $("#r1").oninput = reset;
  reset();
}
