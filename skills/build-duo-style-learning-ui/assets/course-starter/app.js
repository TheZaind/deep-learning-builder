const data = window.COURSE_DATA;
const saveKey = `deep-learning:${data.id || data.title}`;
const pages = data.chapters?.flatMap((chapter) => chapter.pages.map((id, pageIndex) => ({ ...data.activities.find((activity) => activity.id === id), chapter, pageIndex }))).filter(Boolean) || data.activities;
const state = JSON.parse(localStorage.getItem(saveKey) || '{"current":0,"sound":true,"xp":0,"streak":0,"done":[],"review":[],"answers":{}}');
const $ = (id) => document.getElementById(id);
const el = (tag, attrs = {}, children = []) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value);
  }
  for (const child of [].concat(children)) node.append(child?.nodeType ? child : document.createTextNode(String(child)));
  return node;
};

function save() { localStorage.setItem(saveKey, JSON.stringify(state)); }
function playTone(kind) {
  if (!state.sound) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  const ctx = new Audio();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = data.sound?.[`${kind}Hz`] || 440;
  gain.gain.setValueAtTime(0.06, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.18);
}
function openTerm(term) {
  $("term-title").textContent = term;
  $("term-body").textContent = data.glossary[term] || "No glossary entry yet.";
  $("glossary-dialog").showModal();
}
function termButton(part) {
  return part.term ? el("button", { class: "term", type: "button", onclick: () => openTerm(part.term) }, part.text) : el("span", { class: "term-text" }, part.text);
}
function complete(activity, ok, feedback) {
  const box = el("div", { class: `feedback ${ok ? "" : "bad"}` }, feedback);
  if (ok && !state.done.includes(activity.id)) {
    state.done.push(activity.id);
    state.xp += activity.xp || 10;
    state.streak += 1;
  }
  if (!ok && !state.review.includes(activity.id)) state.review.push(activity.id);
  state.answers[activity.id] = ok;
  playTone(ok ? "correct" : "incorrect");
  save();
  renderHeader();
  renderPath();
  return box;
}
function renderPath() {
  $("path").replaceChildren(...pages.map((activity, index) => el("button", {
    class: `node ${state.done.includes(activity.id) ? "done" : ""} ${index === state.current ? "active" : ""}`,
    type: "button",
    "aria-label": activity.title,
    onclick: () => { state.current = index; playTone("navigate"); save(); render(); $("lesson-dialog")?.showModal(); }
  }, index + 1)));
}
function renderGuide(activity) {
  return [
    el("p", { class: "prompt" }, activity.prompt),
    el("p", { class: "term-flow" }, activity.body.map(termButton)),
    el("button", { class: "check", type: "button", onclick: (event) => event.currentTarget.after(complete(activity, true, activity.correctFeedback)) }, "Continue")
  ];
}
function renderChoice(activity) {
  let picked = null;
  const options = activity.options.map((option) => el("button", {
    class: "choice",
    type: "button",
    onclick: (event) => {
      picked = option;
      options.forEach((n) => n.classList.remove("selected"));
      event.currentTarget.classList.add("selected");
    }
  }, option.text));
  return [el("p", { class: "prompt" }, activity.prompt), el("div", { class: "choices" }, options), el("button", {
    class: "check",
    type: "button",
    onclick: (event) => event.currentTarget.after(complete(activity, !!picked?.correct, picked?.correct ? activity.correctFeedback : activity.incorrectFeedback))
  }, "Check")];
}
function renderTrueFalse(activity) {
  return renderChoice({ ...activity, options: [{ text: "Yes", correct: activity.expected === true }, { text: "No", correct: activity.expected === false }] });
}
function renderMatch(activity) {
  const selected = new Set();
  const buttons = activity.pairs.flatMap((pair) => [{ text: pair.left, key: pair.left }, { text: pair.right, key: pair.left }])
    .sort((a, b) => a.text.localeCompare(b.text))
    .map((item) => el("button", {
      class: "pair",
      type: "button",
      onclick: (event) => {
        if (selected.has(item.key)) selected.delete(item.key); else selected.add(item.key);
        event.currentTarget.classList.toggle("selected");
      }
    }, item.text));
  return [el("p", { class: "prompt" }, activity.prompt), el("div", { class: "pairs" }, buttons), el("button", {
    class: "check",
    type: "button",
    onclick: (event) => event.currentTarget.after(complete(activity, selected.size >= activity.pairs.length, selected.size >= activity.pairs.length ? activity.correctFeedback : activity.incorrectFeedback))
  }, "Check")];
}
function renderOrder(activity) {
  const chosen = [];
  const buttons = activity.items.map((text) => el("button", {
    class: "step",
    type: "button",
    onclick: (event) => {
      if (!chosen.includes(text)) chosen.push(text);
      event.currentTarget.classList.add("selected");
      event.currentTarget.textContent = `${chosen.indexOf(text) + 1}. ${text}`;
    }
  }, text));
  const isCorrect = () => activity.items.every((x, i) => chosen[i] === x);
  return [el("p", { class: "prompt" }, activity.prompt), el("div", { class: "sequence" }, buttons), el("button", {
    class: "check",
    type: "button",
    onclick: (event) => event.currentTarget.after(complete(activity, isCorrect(), isCorrect() ? activity.correctFeedback : activity.incorrectFeedback))
  }, "Check")];
}
function renderExplain(activity) {
  const text = el("textarea", { placeholder: activity.sentenceStarters?.[0] || "Explain it in your own words" });
  const ok = () => text.value.trim().length >= (activity.minLength || 40);
  return [el("p", { class: "prompt" }, activity.prompt), text, el("button", {
    class: "check",
    type: "button",
    onclick: (event) => event.currentTarget.after(complete(activity, ok(), ok() ? activity.correctFeedback : activity.incorrectFeedback))
  }, "Check")];
}
function renderSimulation(activity) {
  const buttons = activity.simulation.hotspots.map((hotspot) => el("button", {
    class: "choice",
    type: "button",
    onclick: (event) => event.currentTarget.after(complete(activity, hotspot.correct, hotspot.correct ? activity.correctFeedback : hotspot.hint))
  }, hotspot.label));
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 500 260");
  svg.innerHTML = '<line x1="80" y1="130" x2="420" y2="130" stroke="#1cb0f6" stroke-width="16" stroke-linecap="round"/><circle cx="120" cy="130" r="42" fill="#58cc02"/><circle cx="250" cy="130" r="42" fill="#ffc800"/><circle cx="380" cy="130" r="42" fill="#ce82ff"/><text x="95" y="138" font-size="24" font-weight="700">A</text><text x="226" y="138" font-size="24" font-weight="700">B</text><text x="356" y="138" font-size="24" font-weight="700">C</text>';
  return [el("p", { class: "prompt" }, activity.prompt), el("div", { class: "sim" }, [svg, el("div", { class: "hotspots" }, buttons)])];
}
const renderers = { guide: renderGuide, "multiple-choice": renderChoice, "yes-no": renderChoice, "true-false": renderTrueFalse, matching: renderMatch, ordering: renderOrder, "self-explanation": renderExplain, simulation: renderSimulation, transfer: renderExplain };
function renderHeader() {
  $("course-title").textContent = data.title;
  const activity = pages[state.current] || pages[0];
  $("section-label").textContent = activity?.chapter ? `${activity.chapter.title} - Page ${activity.pageIndex + 1}/${activity.chapter.pages.length}` : data.section;
  $("unit-title").textContent = activity?.title || data.unitTitle;
  $("xp").textContent = `${state.xp} XP`;
  $("streak").textContent = `${state.streak} day`;
  $("coach").textContent = data.coachLine || "Learn it until you can explain it.";
  $("review-list").replaceChildren(...(state.review.length ? state.review : ["No review due"]).map((x) => el("li", {}, x)));
  if ($("review-count")) $("review-count").textContent = state.review.length;
}
function render() {
  const activity = pages[state.current];
  renderHeader();
  renderPath();
  $("activity").replaceChildren(
    el("div", { class: "slide-count" }, `Chapter ${data.chapters?.findIndex((chapter) => chapter.id === activity.chapter?.id) + 1 || 1} - Slide ${activity.pageIndex + 1 || state.current + 1}`),
    el("h2", {}, activity.title),
    el("p", {}, activity.objective),
    ...(renderers[activity.type] || renderGuide)(activity)
  );
}
$("close-term").addEventListener("click", () => $("glossary-dialog").close());
$("close-lesson").addEventListener("click", () => $("lesson-dialog").close());
$("reset").addEventListener("click", () => { localStorage.removeItem(saveKey); location.reload(); });
$("export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  el("a", { href: URL.createObjectURL(blob), download: "course-progress.json" }).click();
});
$("sound-toggle").addEventListener("click", () => {
  state.sound = !state.sound;
  $("sound-toggle").setAttribute("aria-pressed", String(state.sound));
  $("sound-toggle").textContent = state.sound ? "Sound" : "Muted";
  save();
});
render();
