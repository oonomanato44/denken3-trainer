import { riron, SUBJECT_LABEL as RIRON_LABEL, FIELDS as RIRON_FIELDS } from "./data/riron.js";
import { denryoku, SUBJECT_LABEL as DENRYOKU_LABEL, FIELDS as DENRYOKU_FIELDS } from "./data/denryoku.js";
import { kikai, SUBJECT_LABEL as KIKAI_LABEL, FIELDS as KIKAI_FIELDS } from "./data/kikai.js";
import { houki, SUBJECT_LABEL as HOUKI_LABEL, FIELDS as HOUKI_FIELDS } from "./data/houki.js";
import {
  createProgress,
  reviewAnswer,
  isDue,
  pickNextQuestion,
  updateLevelState,
  nextDueAt,
  ACCURACY_WINDOW,
} from "./srs.js";

const STORAGE_KEY = "denken3-progress-v1";

const SUBJECTS = [
  { id: "riron", label: RIRON_LABEL, fields: RIRON_FIELDS, questions: riron },
  { id: "denryoku", label: DENRYOKU_LABEL, fields: DENRYOKU_FIELDS, questions: denryoku },
  { id: "kikai", label: KIKAI_LABEL, fields: KIKAI_FIELDS, questions: kikai },
  { id: "houki", label: HOUKI_LABEL, fields: HOUKI_FIELDS, questions: houki },
];

const el = {
  subjectTabs: document.getElementById("subjectTabs"),
  fieldSelect: document.getElementById("fieldSelect"),
  levelBadge: document.getElementById("levelBadge"),
  dueBadge: document.getElementById("dueBadge"),
  questionMeta: document.getElementById("questionMeta"),
  questionText: document.getElementById("questionText"),
  choices: document.getElementById("choices"),
  explanation: document.getElementById("explanation"),
  resultLabel: document.getElementById("resultLabel"),
  explanationText: document.getElementById("explanationText"),
  sourceNote: document.getElementById("sourceNote"),
  nextButton: document.getElementById("nextButton"),
  statSession: document.getElementById("statSession"),
  statRecent: document.getElementById("statRecent"),
  exportButton: document.getElementById("exportButton"),
  importInput: document.getElementById("importInput"),
  resetButton: document.getElementById("resetButton"),
};

let store = loadStore();
let state = {
  subjectId: SUBJECTS[0].id,
  field: SUBJECTS[0].fields[0],
  currentQuestion: null,
  answered: false,
  session: { answered: 0, correct: 0 },
};

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 1, progress: {}, levels: {} };
    const parsed = JSON.parse(raw);
    if (!parsed.progress) parsed.progress = {};
    if (!parsed.levels) parsed.levels = {};
    return parsed;
  } catch {
    return { version: 1, progress: {}, levels: {} };
  }
}

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function levelKey(subjectId, field) {
  return `${subjectId}/${field}`;
}

function getLevelState(subjectId, field) {
  const key = levelKey(subjectId, field);
  if (!store.levels[key]) store.levels[key] = { level: 1, recent: [] };
  return store.levels[key];
}

function getSubject(subjectId) {
  return SUBJECTS.find((s) => s.id === subjectId);
}

function getFieldQuestions(subjectId, field) {
  return getSubject(subjectId).questions.filter((q) => q.field === field);
}

function formatDueDate(timestamp) {
  const d = new Date(timestamp);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function renderSubjectTabs() {
  el.subjectTabs.innerHTML = "";
  for (const subject of SUBJECTS) {
    const button = document.createElement("button");
    button.textContent = subject.label;
    button.type = "button";
    button.role = "tab";
    button.setAttribute("aria-selected", String(subject.id === state.subjectId));
    button.addEventListener("click", () => {
      state.subjectId = subject.id;
      state.field = subject.fields[0];
      state.session = { answered: 0, correct: 0 };
      renderSubjectTabs();
      renderFieldSelect();
      loadNextQuestion();
    });
    el.subjectTabs.appendChild(button);
  }
}

function renderFieldSelect() {
  const subject = getSubject(state.subjectId);
  el.fieldSelect.innerHTML = "";
  for (const field of subject.fields) {
    const option = document.createElement("option");
    option.value = field;
    option.textContent = field;
    if (field === state.field) option.selected = true;
    el.fieldSelect.appendChild(option);
  }
}

el.fieldSelect.addEventListener("change", () => {
  state.field = el.fieldSelect.value;
  state.session = { answered: 0, correct: 0 };
  loadNextQuestion();
});

function renderBadges() {
  const levelState = getLevelState(state.subjectId, state.field);
  el.levelBadge.textContent = `Lv.${levelState.level}`;

  const questions = getFieldQuestions(state.subjectId, state.field);
  const now = Date.now();
  const dueCount = questions.filter((q) => store.progress[q.id] && isDue(store.progress[q.id], now)).length;
  el.dueBadge.textContent = `復習待ち: ${dueCount}`;
}

function renderStats() {
  const { answered, correct } = state.session;
  const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
  el.statSession.textContent = `${answered}問 / 正解${correct} (${pct}%)`;

  const levelState = getLevelState(state.subjectId, state.field);
  if (levelState.recent.length === 0) {
    el.statRecent.textContent = "データなし";
  } else {
    const window = levelState.recent.slice(-ACCURACY_WINDOW);
    const recentPct = Math.round((window.filter(Boolean).length / window.length) * 100);
    el.statRecent.textContent = `${window.length}問中 ${recentPct}%（${window.length < ACCURACY_WINDOW ? "レベル判定には" + ACCURACY_WINDOW + "問必要" : "判定反映済み"}）`;
  }
}

function loadNextQuestion() {
  const questions = getFieldQuestions(state.subjectId, state.field);
  const levelState = getLevelState(state.subjectId, state.field);
  const question = pickNextQuestion(questions, store.progress, levelState.level, Date.now());

  state.currentQuestion = question;
  state.answered = false;
  renderBadges();
  renderStats();
  renderQuestion();
}

function renderQuestion() {
  el.explanation.hidden = true;
  el.choices.innerHTML = "";

  const q = state.currentQuestion;
  if (!q) {
    const questions = getFieldQuestions(state.subjectId, state.field);
    el.questionMeta.textContent = "";
    if (questions.length === 0) {
      el.questionText.textContent = "この系統にはまだ問題がありません。";
    } else {
      const due = nextDueAt(questions, store.progress);
      el.questionText.textContent = due
        ? `この系統は本日出せる問題を出し切りました。次の復習は ${formatDueDate(due)} 以降に出題されます。`
        : "この系統は本日出せる問題を出し切りました。";
    }
    return;
  }

  const progress = store.progress[q.id];
  const dueNow = progress && isDue(progress, Date.now());
  el.questionMeta.textContent = `${q.field} ／ Lv.${q.level} ／ ${dueNow ? "復習" : progress ? "再出題" : "新問"}`;
  el.questionText.textContent = q.question;

  q.choices.forEach((choiceText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = `${index + 1}. ${choiceText}`;
    button.addEventListener("click", () => handleAnswer(index));
    el.choices.appendChild(button);
  });
}

function handleAnswer(selectedIndex) {
  if (state.answered) return;
  state.answered = true;

  const q = state.currentQuestion;
  const correct = selectedIndex === q.answer;

  [...el.choices.children].forEach((button, index) => {
    button.disabled = true;
    if (index === q.answer) button.classList.add("correct");
    else if (index === selectedIndex) button.classList.add("wrong");
  });

  store.progress[q.id] = reviewAnswer(store.progress[q.id], correct, Date.now());

  const key = levelKey(q.subject, q.field);
  store.levels[key] = updateLevelState(getLevelState(q.subject, q.field), correct);

  saveStore();

  state.session.answered += 1;
  if (correct) state.session.correct += 1;

  el.resultLabel.textContent = correct ? "正解" : "不正解";
  el.resultLabel.className = `result-label ${correct ? "correct" : "wrong"}`;
  el.explanationText.textContent = q.explanation;
  el.sourceNote.textContent = q.sourceNote;
  el.explanation.hidden = false;

  renderBadges();
  renderStats();
}

el.nextButton.addEventListener("click", loadNextQuestion);

el.exportButton.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `denken3-progress-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

el.importInput.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed.progress || !parsed.levels) throw new Error("形式が不正です");
    store = parsed;
    saveStore();
    renderBadges();
    renderStats();
    loadNextQuestion();
    alert("進捗を復元しました。");
  } catch (err) {
    alert(`復元に失敗しました: ${err.message}`);
  } finally {
    event.target.value = "";
  }
});

el.resetButton.addEventListener("click", () => {
  if (!confirm("この端末に保存された進捗をすべて削除します。よろしいですか？")) return;
  store = { version: 1, progress: {}, levels: {} };
  saveStore();
  state.session = { answered: 0, correct: 0 };
  renderBadges();
  renderStats();
  loadNextQuestion();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch((err) => console.error("SW登録失敗", err));
  });
}

renderSubjectTabs();
renderFieldSelect();
loadNextQuestion();
