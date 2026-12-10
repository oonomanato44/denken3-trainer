import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createProgress,
  reviewAnswer,
  isDue,
  nextLevel,
  clampLevel,
  pickNextQuestion,
  updateLevelState,
  nextDueAt,
  BOX_INTERVAL_DAYS,
  MAX_BOX,
  ACCURACY_WINDOW,
} from "../js/srs.js";

const DAY_MS = 24 * 60 * 60 * 1000;

test("createProgress は box=1 で即時 due", () => {
  const now = 1000;
  const p = createProgress(now);
  assert.equal(p.box, 1);
  assert.equal(isDue(p, now), true);
});

test("正解すると box が進み、次回は間隔分先が due", () => {
  const now = 10_000;
  let p = createProgress(now);
  p = reviewAnswer(p, true, now);
  assert.equal(p.box, 2);
  assert.equal(p.dueAt, now + BOX_INTERVAL_DAYS[1] * DAY_MS);
  assert.equal(isDue(p, now), false);
  assert.equal(isDue(p, p.dueAt), true);
});

test("不正解だと box が 1 に戻る", () => {
  const now = 0;
  let p = createProgress(now);
  p = reviewAnswer(p, true, now);
  p = reviewAnswer(p, true, p.dueAt);
  assert.ok(p.box >= 3);
  p = reviewAnswer(p, false, p.dueAt);
  assert.equal(p.box, 1);
});

test("box は MAX_BOX を超えない", () => {
  let p = createProgress(0);
  let now = 0;
  for (let i = 0; i < 10; i++) {
    p = reviewAnswer(p, true, now);
    now = p.dueAt;
  }
  assert.equal(p.box, MAX_BOX);
});

test("直近10回の正答率80%以上でレベルアップ", () => {
  const results = Array(ACCURACY_WINDOW).fill(true);
  assert.equal(nextLevel(1, results), 2);
});

test("直近10回の正答率50%未満でレベルダウン", () => {
  const results = [true, true, true, false, false, false, false, false, false, false];
  assert.equal(nextLevel(2, results), 1);
});

test("履歴がACCURACY_WINDOW未満ならレベル変化なし", () => {
  const results = [false, false, false];
  assert.equal(nextLevel(2, results), 2);
});

test("レベルは1〜3にクランプされる", () => {
  assert.equal(clampLevel(0), 1);
  assert.equal(clampLevel(4), 3);
  assert.equal(clampLevel(2), 2);
});

test("pickNextQuestion: 期限の来た復習問題を最優先で返す", () => {
  const now = 1000;
  const questions = [
    { id: "a", level: 1 },
    { id: "b", level: 1 },
  ];
  const progressMap = {
    a: { box: 2, dueAt: 2000 }, // 未来
    b: { box: 1, dueAt: 500 }, // 期限切れ = 復習対象
  };
  const picked = pickNextQuestion(questions, progressMap, 1, now);
  assert.equal(picked.id, "b");
});

test("pickNextQuestion: 復習が無ければ現在レベルの未出題を返す", () => {
  const now = 1000;
  const questions = [
    { id: "a", level: 1 },
    { id: "b", level: 2 },
  ];
  const picked = pickNextQuestion(questions, {}, 2, now);
  assert.equal(picked.id, "b");
});

test("pickNextQuestion: 現在レベルの未出題が無ければ近いレベルにフォールバック", () => {
  const now = 1000;
  const questions = [
    { id: "a", level: 1 },
    { id: "b", level: 3 },
  ];
  const picked = pickNextQuestion(questions, {}, 2, now);
  assert.ok(["a", "b"].includes(picked.id));
});

test("pickNextQuestion: 問題が空なら null", () => {
  assert.equal(pickNextQuestion([], {}, 1, 0), null);
});

test("pickNextQuestion: 全問出題済みでどれも期限前なら null（繰り返し出題しない）", () => {
  const now = 1000;
  const questions = [
    { id: "a", level: 1 },
    { id: "b", level: 1 },
  ];
  const progressMap = {
    a: { box: 2, dueAt: 5000 },
    b: { box: 3, dueAt: 9000 },
  };
  assert.equal(pickNextQuestion(questions, progressMap, 1, now), null);
});

test("nextDueAt: 進捗がなければ null", () => {
  assert.equal(nextDueAt([{ id: "a" }], {}), null);
});

test("nextDueAt: 最も近い dueAt を返す", () => {
  const questions = [{ id: "a" }, { id: "b" }];
  const progressMap = { a: { dueAt: 5000 }, b: { dueAt: 3000 } };
  assert.equal(nextDueAt(questions, progressMap), 3000);
});

test("updateLevelState: 10回連続正解でレベルが上がり、recentがリセットされる", () => {
  let levelState = { level: 1, recent: [] };
  for (let i = 0; i < ACCURACY_WINDOW; i++) {
    levelState = updateLevelState(levelState, true);
  }
  assert.equal(levelState.level, 2);
  assert.deepEqual(levelState.recent, []);
});

test("updateLevelState: レベルが上がった直後は、もう1問正解してもレベルは変わらない（連続昇格バグの防止）", () => {
  let levelState = { level: 1, recent: [] };
  for (let i = 0; i < ACCURACY_WINDOW; i++) {
    levelState = updateLevelState(levelState, true);
  }
  assert.equal(levelState.level, 2);
  levelState = updateLevelState(levelState, true);
  assert.equal(levelState.level, 2);
  assert.deepEqual(levelState.recent, [true]);
});

test("updateLevelState: レベルが変わらない間はrecentが積み上がる", () => {
  let levelState = { level: 1, recent: [] };
  levelState = updateLevelState(levelState, true);
  levelState = updateLevelState(levelState, false);
  assert.equal(levelState.level, 1);
  assert.deepEqual(levelState.recent, [true, false]);
});
