// SRS (Leitner) と自動難易度調整の純粋ロジック。DOM に依存しないので Node からもテストできる。

export const BOX_INTERVAL_DAYS = [0, 1, 3, 7, 14]; // index = box-1
export const MAX_BOX = BOX_INTERVAL_DAYS.length;
export const MIN_LEVEL = 1;
export const MAX_LEVEL = 3;
export const ACCURACY_WINDOW = 10;
export const LEVEL_UP_THRESHOLD = 0.8;
export const LEVEL_DOWN_THRESHOLD = 0.5;

const DAY_MS = 24 * 60 * 60 * 1000;

export function createProgress(now = Date.now()) {
  return { box: 1, dueAt: now, lastResult: null, seenCount: 0, correctCount: 0 };
}

export function reviewAnswer(progress, correct, now = Date.now()) {
  const p = progress ?? createProgress(now);
  const box = correct ? Math.min(p.box + 1, MAX_BOX) : 1;
  const dueAt = now + BOX_INTERVAL_DAYS[box - 1] * DAY_MS;
  return {
    box,
    dueAt,
    lastResult: correct,
    seenCount: p.seenCount + 1,
    correctCount: p.correctCount + (correct ? 1 : 0),
  };
}

export function isDue(progress, now = Date.now()) {
  if (!progress) return true;
  return progress.dueAt <= now;
}

// recentResults: 直近の正誤配列（新しい順でなくてよい）。古いものは呼び出し側で window 分だけ渡す。
export function nextLevel(currentLevel, recentResults) {
  const level = clampLevel(currentLevel);
  if (!recentResults || recentResults.length < ACCURACY_WINDOW) return level;
  const window = recentResults.slice(-ACCURACY_WINDOW);
  const accuracy = window.filter(Boolean).length / window.length;
  if (accuracy >= LEVEL_UP_THRESHOLD) return clampLevel(level + 1);
  if (accuracy < LEVEL_DOWN_THRESHOLD) return clampLevel(level - 1);
  return level;
}

export function clampLevel(level) {
  return Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, level));
}

// 正誤を反映したレベル状態を返す純粋関数。レベルが変化したら recent をリセットする
// （直後にもう一度しきい値を超えて連続でレベルが動いてしまうのを防ぐため）。
export function updateLevelState(levelState, correct, now = Date.now()) {
  const recent = [...(levelState?.recent ?? []), correct].slice(-ACCURACY_WINDOW);
  const currentLevel = clampLevel(levelState?.level ?? 1);
  const newLevel = nextLevel(currentLevel, recent);
  if (newLevel !== currentLevel) {
    return { level: newLevel, recent: [] };
  }
  return { level: currentLevel, recent };
}

// 出題候補の選定: 期限の来た復習 → 現在レベルの未出題 → レベルが空ならフォールバック。
// 復習待ちも未出題もなければ null を返す（「今日は出し切った」を意味する）。
// questions: 対象フィールドの問題配列。progressMap: id -> progress。level: 現在の自動難易度。now: 現在時刻。
export function pickNextQuestion(questions, progressMap, level, now = Date.now()) {
  if (!questions || questions.length === 0) return null;

  const due = questions
    .filter((q) => progressMap[q.id] && isDue(progressMap[q.id], now))
    .sort((a, b) => progressMap[a.id].dueAt - progressMap[b.id].dueAt);
  if (due.length > 0) return due[0];

  const unseenAtLevel = questions.filter((q) => !progressMap[q.id] && q.level === level);
  if (unseenAtLevel.length > 0) return pickRandom(unseenAtLevel);

  // フォールバック: 近いレベルの未出題を探す（レベル差が小さい順）
  const byDistance = [...questions]
    .filter((q) => !progressMap[q.id])
    .sort((a, b) => Math.abs(a.level - level) - Math.abs(b.level - level));
  if (byDistance.length > 0) return byDistance[0];

  // 復習待ちも未出題もない（＝今日出せる問題を出し切った）
  return null;
}

// pickNextQuestion が null を返したときに、次にいつ復習できるかを調べるための補助関数。
export function nextDueAt(questions, progressMap) {
  const dueAts = questions.map((q) => progressMap[q.id]?.dueAt).filter((v) => typeof v === "number");
  if (dueAts.length === 0) return null;
  return Math.min(...dueAts);
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
