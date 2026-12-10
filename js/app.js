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
import { SITTINGS, KAKOMON, SUBJECT_LABEL_JA, getSitting } from "./data/kakomon.js";

const STORAGE_KEY = "denken3-progress-v1";

const SUBJECTS = [
  { id: "riron", label: RIRON_LABEL, fields: RIRON_FIELDS, questions: riron },
  { id: "denryoku", label: DENRYOKU_LABEL, fields: DENRYOKU_FIELDS, questions: denryoku },
  { id: "kikai", label: KIKAI_LABEL, fields: KIKAI_FIELDS, questions: kikai },
  { id: "houki", label: HOUKI_LABEL, fields: HOUKI_FIELDS, questions: houki },
];

const MODES = [
  { id: "practice", label: "演習" },
  { id: "kakomon", label: "過去問" },
  { id: "stats", label: "統計" },
];

const el = {
  modeTabs: document.getElementById("modeTabs"),
  subjectTabs: document.getElementById("subjectTabs"),
  practiceMode: document.getElementById("practiceMode"),
  kakomonMode: document.getElementById("kakomonMode"),
  statsMode: document.getElementById("statsMode"),
  kakomonPicker: document.getElementById("kakomonPicker"),
  kakomonPlay: document.getElementById("kakomonPlay"),
  statsDashboard: document.getElementById("statsDashboard"),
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
  mode: "practice",
  subjectId: SUBJECTS[0].id,
  field: SUBJECTS[0].fields[0],
  currentQuestion: null,
  answered: false,
  session: { answered: 0, correct: 0 },
  kakomon: {
    sittingId: SITTINGS[0]?.id ?? null,
    subjectId: null,
    selectChoice: null,
    running: false,
    flatList: [],
    pos: 0,
    earnedPoints: 0,
    totalPoints: 0,
    results: [],
    answered: false,
  },
};

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 1, progress: {}, levels: {}, totals: {}, kakomonHistory: {} };
    const parsed = JSON.parse(raw);
    if (!parsed.progress) parsed.progress = {};
    if (!parsed.levels) parsed.levels = {};
    if (!parsed.totals) parsed.totals = {};
    if (!parsed.kakomonHistory) parsed.kakomonHistory = {};
    return parsed;
  } catch {
    return { version: 1, progress: {}, levels: {}, totals: {}, kakomonHistory: {} };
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

function getTotals(key) {
  if (!store.totals[key]) store.totals[key] = { answered: 0, correct: 0 };
  return store.totals[key];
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

// ---------------------------------------------------------------------------
// モード切替
// ---------------------------------------------------------------------------
function renderModeTabs() {
  el.modeTabs.innerHTML = "";
  for (const mode of MODES) {
    const button = document.createElement("button");
    button.textContent = mode.label;
    button.type = "button";
    button.role = "tab";
    button.setAttribute("aria-selected", String(mode.id === state.mode));
    button.addEventListener("click", () => switchMode(mode.id));
    el.modeTabs.appendChild(button);
  }
}

function switchMode(modeId) {
  state.mode = modeId;
  renderModeTabs();
  el.subjectTabs.hidden = modeId !== "practice";
  el.practiceMode.hidden = modeId !== "practice";
  el.kakomonMode.hidden = modeId !== "kakomon";
  el.statsMode.hidden = modeId !== "stats";
  if (modeId === "practice") {
    renderSubjectTabs();
    renderFieldSelect();
    loadNextQuestion();
  } else if (modeId === "kakomon") {
    renderKakomonPicker();
  } else if (modeId === "stats") {
    renderStatsDashboard();
  }
}

// ---------------------------------------------------------------------------
// 演習モード（SRS + 難易度調整、既存ロジック）
// ---------------------------------------------------------------------------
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

  const totalsSubject = getTotals(q.subject);
  totalsSubject.answered += 1;
  if (correct) totalsSubject.correct += 1;
  const totalsField = getTotals(`${q.subject}/${q.field}`);
  totalsField.answered += 1;
  if (correct) totalsField.correct += 1;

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
    store = loadStoreFromObject(parsed);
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

function loadStoreFromObject(parsed) {
  if (!parsed.totals) parsed.totals = {};
  if (!parsed.kakomonHistory) parsed.kakomonHistory = {};
  return parsed;
}

el.resetButton.addEventListener("click", () => {
  if (!confirm("この端末に保存された進捗をすべて削除します。よろしいですか？")) return;
  store = { version: 1, progress: {}, levels: {}, totals: {}, kakomonHistory: {} };
  saveStore();
  state.session = { answered: 0, correct: 0 };
  renderBadges();
  renderStats();
  loadNextQuestion();
});

// ---------------------------------------------------------------------------
// 過去問モード（本番の過去問題を出題順どおりに解く）
// ---------------------------------------------------------------------------
function renderKakomonPicker() {
  const k = state.kakomon;
  if (k.running) {
    renderKakomonPlay();
    return;
  }
  el.kakomonPlay.innerHTML = "";

  const subjectIds = Object.keys(KAKOMON[k.sittingId] ?? {});
  const picker = document.createElement("div");
  picker.className = "kakomon-picker-card";

  const sittingLabel = SITTINGS.find((s) => s.id === k.sittingId)?.label ?? k.sittingId;
  const title = document.createElement("h2");
  title.textContent = `過去問演習：${sittingLabel}`;
  picker.appendChild(title);

  const desc = document.createElement("p");
  desc.className = "kakomon-desc";
  desc.textContent =
    "一般財団法人電気技術者試験センターが公表した本番の過去問題を、出題順どおりに解きます。配点は実際の試験に基づいています。";
  picker.appendChild(desc);

  const subjectRow = document.createElement("div");
  subjectRow.className = "kakomon-subject-row";
  for (const subjectId of subjectIds) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kakomon-subject-button";
    btn.textContent = SUBJECT_LABEL_JA[subjectId];
    btn.setAttribute("aria-pressed", String(k.subjectId === subjectId));
    btn.addEventListener("click", () => {
      k.subjectId = subjectId;
      k.selectChoice = null;
      renderKakomonPicker();
    });
    subjectRow.appendChild(btn);
  }
  picker.appendChild(subjectRow);

  const otherSubjects = ["riron", "denryoku", "kikai", "houki"].filter((s) => !subjectIds.includes(s));
  if (otherSubjects.length > 0) {
    const note = document.createElement("p");
    note.className = "kakomon-note";
    note.textContent = `${otherSubjects.map((s) => SUBJECT_LABEL_JA[s]).join("・")}は準備中です。`;
    picker.appendChild(note);
  }

  if (k.subjectId) {
    const data = getSitting(k.sittingId, k.subjectId);
    if (data?.selectGroup) {
      const groupBox = document.createElement("div");
      groupBox.className = "kakomon-select-group";
      const groupLabel = document.createElement("p");
      groupLabel.textContent = data.selectGroup.label;
      groupBox.appendChild(groupLabel);
      for (const qid of data.selectGroup.ids) {
        const q = data.questions.find((q) => q.id === qid);
        const label = document.createElement("label");
        label.className = "kakomon-radio";
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "kakomonSelectGroup";
        input.value = qid;
        input.checked = k.selectChoice === qid;
        input.addEventListener("change", () => {
          k.selectChoice = qid;
          renderKakomonPicker();
        });
        label.appendChild(input);
        label.append(` 問${q.no}を解答する`);
        groupBox.appendChild(label);
      }
      picker.appendChild(groupBox);
    }

    const startBtn = document.createElement("button");
    startBtn.type = "button";
    startBtn.className = "kakomon-start-button";
    const needsChoice = Boolean(data?.selectGroup) && !k.selectChoice;
    startBtn.textContent = "開始する";
    startBtn.disabled = needsChoice;
    startBtn.addEventListener("click", () => startKakomon());
    picker.appendChild(startBtn);

    const historyKey = `${k.sittingId}/${k.subjectId}`;
    const history = store.kakomonHistory[historyKey] ?? [];
    if (history.length > 0) {
      const last = history[history.length - 1];
      const histP = document.createElement("p");
      histP.className = "kakomon-note";
      histP.textContent = `前回の結果：${last.earned}/${last.total}点 (${last.pct}%)・挑戦回数 ${history.length}回`;
      picker.appendChild(histP);
    }
  }

  el.kakomonPicker.innerHTML = "";
  el.kakomonPicker.appendChild(picker);
}

function startKakomon() {
  const k = state.kakomon;
  const data = getSitting(k.sittingId, k.subjectId);
  if (!data) return;

  const flat = [];
  for (const q of data.questions) {
    if (data.selectGroup?.ids.includes(q.id) && q.id !== k.selectChoice) continue;
    q.parts.forEach((part, partIndex) => {
      flat.push({
        questionId: q.id,
        no: q.no,
        partLabel: q.parts.length > 1 ? (partIndex === 0 ? "(a)" : "(b)") : "",
        stem: q.stem,
        figureSvg: q.figureSvg,
        modified: q.modified,
        citation: q.citation,
        points: part.points,
        text: part.text,
        choices: part.choices,
        answer: part.answer,
        explanation: part.explanation,
      });
    });
  }

  k.flatList = flat;
  k.pos = 0;
  k.earnedPoints = 0;
  k.totalPoints = flat.reduce((sum, item) => sum + item.points, 0);
  k.results = [];
  k.running = true;
  k.answered = false;
  renderKakomonPlay();
}

function renderKakomonPlay() {
  const k = state.kakomon;
  el.kakomonPicker.innerHTML = "";

  if (k.pos >= k.flatList.length) {
    renderKakomonResult();
    return;
  }

  const item = k.flatList[k.pos];
  const wrap = document.createElement("div");
  wrap.className = "question-card kakomon-card";

  const meta = document.createElement("p");
  meta.className = "question-meta";
  meta.textContent = `問${item.no}${item.partLabel} ／ ${item.points}点 ／ ${k.pos + 1}/${k.flatList.length}問`;
  wrap.appendChild(meta);

  if (item.stem) {
    const stemP = document.createElement("p");
    stemP.className = "kakomon-stem";
    stemP.textContent = item.stem;
    wrap.appendChild(stemP);
  }

  if (item.figureSvg) {
    const figWrap = document.createElement("div");
    figWrap.className = "kakomon-figure";
    figWrap.innerHTML = item.figureSvg;
    wrap.appendChild(figWrap);
    if (item.modified) {
      const modNote = document.createElement("p");
      modNote.className = "kakomon-modified-note";
      modNote.textContent = "（図は本サイトで簡略化・再現したものです）";
      wrap.appendChild(modNote);
    }
  }

  const textP = document.createElement("p");
  textP.className = "question-text";
  textP.textContent = item.text;
  wrap.appendChild(textP);

  const choicesDiv = document.createElement("div");
  choicesDiv.className = "choices";
  item.choices.forEach((choiceText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = `${index + 1}. ${choiceText}`;
    button.addEventListener("click", () => handleKakomonAnswer(index));
    choicesDiv.appendChild(button);
  });
  wrap.appendChild(choicesDiv);

  const explanationDiv = document.createElement("div");
  explanationDiv.className = "explanation";
  explanationDiv.id = "kakomonExplanation";
  explanationDiv.hidden = true;
  wrap.appendChild(explanationDiv);

  el.kakomonPlay.innerHTML = "";
  el.kakomonPlay.appendChild(wrap);
}

function handleKakomonAnswer(selectedIndex) {
  const k = state.kakomon;
  if (k.answered) return;
  k.answered = true;

  const item = k.flatList[k.pos];
  const correct = selectedIndex === item.answer;
  if (correct) k.earnedPoints += item.points;
  k.results.push({ no: item.no, partLabel: item.partLabel, correct, points: item.points });

  const choicesDiv = el.kakomonPlay.querySelector(".choices");
  [...choicesDiv.children].forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add("correct");
    else if (index === selectedIndex) button.classList.add("wrong");
  });

  const explanationDiv = el.kakomonPlay.querySelector("#kakomonExplanation");
  explanationDiv.innerHTML = "";
  const resultLabel = document.createElement("p");
  resultLabel.className = `result-label ${correct ? "correct" : "wrong"}`;
  resultLabel.textContent = correct ? "正解" : "不正解";
  explanationDiv.appendChild(resultLabel);
  const explanationText = document.createElement("p");
  explanationText.textContent = item.explanation;
  explanationDiv.appendChild(explanationText);
  const citationP = document.createElement("p");
  citationP.className = "source-note";
  citationP.textContent = item.citation + (item.modified ? "（一部改変）" : "");
  explanationDiv.appendChild(citationP);

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.id = "kakomonNextButton";
  nextBtn.textContent = k.pos + 1 < k.flatList.length ? "次の問題" : "結果を見る";
  nextBtn.addEventListener("click", () => {
    k.pos += 1;
    k.answered = false;
    renderKakomonPlay();
  });
  explanationDiv.appendChild(nextBtn);
  explanationDiv.hidden = false;
}

function renderKakomonResult() {
  const k = state.kakomon;
  const pct = k.totalPoints > 0 ? Math.round((k.earnedPoints / k.totalPoints) * 100) : 0;
  const pass = pct >= 60;

  const historyKey = `${k.sittingId}/${k.subjectId}`;
  if (!store.kakomonHistory[historyKey]) store.kakomonHistory[historyKey] = [];
  store.kakomonHistory[historyKey].push({
    date: new Date().toISOString(),
    earned: k.earnedPoints,
    total: k.totalPoints,
    pct,
  });
  saveStore();

  const wrap = document.createElement("div");
  wrap.className = "question-card kakomon-result";

  const title = document.createElement("h2");
  title.textContent = "結果";
  wrap.appendChild(title);

  const scoreP = document.createElement("p");
  scoreP.className = "kakomon-score";
  scoreP.textContent = `${k.earnedPoints} / ${k.totalPoints}点 (${pct}%)`;
  wrap.appendChild(scoreP);

  const passP = document.createElement("p");
  passP.className = `result-label ${pass ? "correct" : "wrong"}`;
  passP.textContent = pass ? "合格ライン(60点)を超えています" : "合格ライン(60点)に届いていません";
  wrap.appendChild(passP);

  const note = document.createElement("p");
  note.className = "kakomon-note";
  note.textContent = "※合格基準は年度により変動します（60点は目安です）。";
  wrap.appendChild(note);

  const list = document.createElement("ul");
  list.className = "kakomon-result-list";
  for (const r of k.results) {
    const li = document.createElement("li");
    li.className = r.correct ? "correct" : "wrong";
    li.textContent = `問${r.no}${r.partLabel}：${r.correct ? "正解" : "不正解"} (${r.points}点)`;
    list.appendChild(li);
  }
  wrap.appendChild(list);

  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.textContent = "一覧に戻る";
  backBtn.addEventListener("click", () => {
    k.running = false;
    renderKakomonPicker();
  });
  wrap.appendChild(backBtn);

  const retryBtn = document.createElement("button");
  retryBtn.type = "button";
  retryBtn.textContent = "もう一度解く";
  retryBtn.addEventListener("click", () => startKakomon());
  wrap.appendChild(retryBtn);

  el.kakomonPlay.innerHTML = "";
  el.kakomonPlay.appendChild(wrap);
}

// ---------------------------------------------------------------------------
// 統計モード
// ---------------------------------------------------------------------------
function renderStatsDashboard() {
  el.statsDashboard.innerHTML = "";

  const grid = document.createElement("div");
  grid.className = "stats-grid";

  for (const subject of SUBJECTS) {
    const card = document.createElement("div");
    card.className = "stats-card";

    const h3 = document.createElement("h3");
    h3.textContent = subject.label;
    card.appendChild(h3);

    const totals = getTotals(subject.id);
    const pct = totals.answered > 0 ? Math.round((totals.correct / totals.answered) * 100) : 0;
    const overallP = document.createElement("p");
    overallP.textContent = `累計: ${totals.answered}問 / 正解${totals.correct} (${pct}%)`;
    card.appendChild(overallP);

    const now = Date.now();
    const dueCount = subject.questions.filter(
      (q) => store.progress[q.id] && isDue(store.progress[q.id], now)
    ).length;
    const dueP = document.createElement("p");
    dueP.textContent = `復習待ち: ${dueCount}問`;
    card.appendChild(dueP);

    const fieldList = document.createElement("ul");
    fieldList.className = "stats-field-list";
    for (const field of subject.fields) {
      const fTotals = getTotals(`${subject.id}/${field}`);
      const fPct = fTotals.answered > 0 ? Math.round((fTotals.correct / fTotals.answered) * 100) : null;
      const levelState = getLevelState(subject.id, field);
      const li = document.createElement("li");
      li.textContent =
        fPct === null
          ? `${field}：Lv.${levelState.level}（未回答）`
          : `${field}：Lv.${levelState.level}・正答率${fPct}%（${fTotals.answered}問）`;
      if (fPct !== null && fPct < 60) li.classList.add("stats-weak");
      fieldList.appendChild(li);
    }
    card.appendChild(fieldList);

    grid.appendChild(card);
  }
  el.statsDashboard.appendChild(grid);

  const kakomonKeys = Object.keys(store.kakomonHistory);
  if (kakomonKeys.length > 0) {
    const kakoCard = document.createElement("div");
    kakoCard.className = "stats-card stats-kakomon-card";
    const h3 = document.createElement("h3");
    h3.textContent = "過去問演習の記録";
    kakoCard.appendChild(h3);
    const list = document.createElement("ul");
    for (const key of kakomonKeys) {
      const history = store.kakomonHistory[key];
      const last = history[history.length - 1];
      const [sittingId, subjectId] = key.split("/");
      const sittingLabel = SITTINGS.find((s) => s.id === sittingId)?.label ?? sittingId;
      const li = document.createElement("li");
      li.textContent = `${sittingLabel} ${SUBJECT_LABEL_JA[subjectId]}：最新 ${last.earned}/${last.total}点 (${last.pct}%)・挑戦${history.length}回`;
      list.appendChild(li);
    }
    kakoCard.appendChild(list);
    el.statsDashboard.appendChild(kakoCard);
  }
}

// ---------------------------------------------------------------------------
// 初期化
// ---------------------------------------------------------------------------
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch((err) => console.error("SW登録失敗", err));
  });
}

renderModeTabs();
renderSubjectTabs();
renderFieldSelect();
loadNextQuestion();
