function videoLink(video) {
	return `<a class="video" href="https://www.youtube.com/watch?v=${video.youtubeId}" target="_blank" rel="noopener noreferrer">
 <span class="play" aria-hidden="true"></span><span><small>${esc(video.channel)}</small>${esc(video.title)}</span><span aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13L13 3M4 3H13V12"/></svg></span></a>`;
}
const watch = (l) =>
	videos
		.filter((video) => video.lecture === l)
		.map(videoLink)
		.join("");
function library(m) {
	let channel = 0;
	const channels = ["All channels", ...new Set(videos.map((v) => v.channel))];
	main.innerHTML = `<div class="narrow wide"><h1>Video lessons</h1><p class="muted">Videos open on YouTube in a new tab.</p>
 <div class="filters video-filter"><label><span class="field-label">Search</span><input type="search" id="key" placeholder="Topic or video title"></label>
 ${picker(
		"channel",
		"Channel",
		channels.map((name, i) => [i, name]),
		0,
 )}
 ${picker("exam", "Exam", examOptions, m)}</div>
 <div class="between"><span class="muted" role="status" id="matches"></span><button class="text-button" id="clear">Reset filters</button></div>
 <div id="results"></div></div>`;
	function filter() {
		const q = $("#key").value.toLowerCase().trim();
		let n = 0;
		$("#results").innerHTML = ranges
			.flat()
			.map((l) => {
				if (m !== 4 && mod(l) !== m) return "";
				const title =
					lessons[l]?.title ||
					(l === 23 ? "Final review" : "Module " + (mod(l) + 1) + " review");
				const list = videos.filter(
					(v) =>
						v.lecture === l &&
						(!channel || channels[channel] === v.channel) &&
						[title, v.title, v.channel].join(" ").toLowerCase().includes(q),
				);
				n += list.length;
				return list.length
					? `<section class="group"><h3>${pad(l)} · ${esc(title)}</h3><div class="lines">${list.map(videoLink).join("")}</div></section>`
					: "";
			})
			.join("");
		$("#matches").textContent = n
			? n + (n === 1 ? " video" : " videos")
			: "No matches. Try a different topic or channel.";
	}
	bindPicker("channel", (value) => {
		channel = value;
		filter();
	});
	bindPicker("exam", (value) => {
		m = value;
		history.replaceState(null, "", "#videos/" + m);
		filter();
	});
	$("#key").oninput = filter;
	$("#clear").onclick = () => {
		history.replaceState(null, "", "#videos/4");
		library(4);
		$("#key").focus();
	};
	filter();
}
function formulas() {
	main.innerHTML = `<div class="narrow"><h1>Formula reference</h1><p class="muted">Use SI units. G ≈ 6.674 × 10⁻¹¹ N·m²/kg².</p>
 <input type="search" id="find" placeholder="Search by topic or formula" aria-label="Search formulas">
 ${Object.entries(lessons)
		.map(
			([
				l,
				item,
			]) => `<article class="box"><h3>${link("lesson/" + l, pad(l) + " · " + esc(item.title) + " →", "")}</h3>${equations(l)}
 <details><summary>When to use these</summary><p>${esc(item.summary)}</p></details></article>`,
		)
		.join("")}
 <p hidden id="empty">No matching formulas.</p></div>`;
	$("#find").oninput = (e) => {
		let any = false;
		document.querySelectorAll("article").forEach((x) => {
			x.hidden = !x.textContent
				.toLowerCase()
				.includes(e.target.value.toLowerCase().trim());
			any ||= !x.hidden;
		});
		$("#empty").hidden = any;
	};
}
function about() {
	main.innerHTML = `<div class="narrow"><h1>About this resource</h1>
 <p>This is a independenty developed study resource created by a student with the help of generative AI. The website follows theFall 2026 PHY 211 course sequence. Lessons and examples were written for this site. The practice bank draws from professor provided questions, generated practice problems, and publicly available problems.</p>
 <p>Videos belong to their creators at The Organic Chemistry Tutor, Khan Academy and PGHS Physics. Diagrams are schematic unless their axes show measured quantities.</p>
 <h2>How practice works</h2><p>Enter a number in the unit shown. Numeric checks allow 1% rounding error. Compare directions and reasoning yourself. A problem counts as complete once every part is correct or marked reviewed. Completion is not an exam grade.</p>
 <p>Progress stays in this browser when local storage is available.</p><button id="clear">Clear progress</button></div>`;
	$("#clear").onclick = () => {
		if (confirm("Clear all practice progress on this device?")) {
			progress = {};
			drafts.clear();
			save();
			location.hash = "course";
		}
	};
}
