// 問題データのスキーマ検査 + 計算問題の再検算。
// 使い方: node scripts/validate.mjs
import { riron } from "../js/data/riron.js";
import { denryoku } from "../js/data/denryoku.js";
import { kikai } from "../js/data/kikai.js";
import { houki } from "../js/data/houki.js";
import { KAKOMON } from "../js/data/kakomon.js";

const SUBJECT_FILES = { riron, denryoku, kikai, houki };
const VALID_SUBJECTS = new Set(Object.keys(SUBJECT_FILES));

let errorCount = 0;
let calcCheckedCount = 0;
const seenIds = new Set();

function fail(q, msg) {
  errorCount++;
  console.error(`✗ [${q?.id ?? "unknown"}] ${msg}`);
}

function firstNumber(text) {
  const m = String(text).replace(/,/g, "").match(/-?\d+(\.\d+)?/);
  return m ? Number(m[0]) : NaN;
}

for (const [subjectKey, list] of Object.entries(SUBJECT_FILES)) {
  for (const q of list) {
    if (!q.id || seenIds.has(q.id)) fail(q, `id が無いか重複している: ${q.id}`);
    seenIds.add(q.id);

    if (q.subject !== subjectKey) fail(q, `subject 不一致 (期待 ${subjectKey}, 実際 ${q.subject})`);
    if (!VALID_SUBJECTS.has(q.subject)) fail(q, `subject が不正: ${q.subject}`);
    if (!q.field || typeof q.field !== "string") fail(q, "field が無い");
    if (![1, 2, 3].includes(q.level)) fail(q, `level が 1-3 ではない: ${q.level}`);
    if (!q.question || typeof q.question !== "string") fail(q, "question が無い");
    if (q.question && q.question.includes("前問")) {
      fail(q, "question が「前問」に依存している（出題順はランダムなので単独で成立する文にすること）");
    }
    if (!Array.isArray(q.choices) || q.choices.length !== 5) fail(q, "choices は5択である必要がある");
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 4) fail(q, `answer が0-4の整数ではない: ${q.answer}`);
    if (!q.explanation || typeof q.explanation !== "string") fail(q, "explanation が無い");
    if (!q.sourceNote || typeof q.sourceNote !== "string") fail(q, "sourceNote が無い");

    if (q.verify && typeof q.verify.compute === "function") {
      calcCheckedCount++;
      const computed = q.verify.compute();
      const expectedText = q.choices?.[q.answer];
      const expectedNum = firstNumber(expectedText);
      const tolerance = q.verify.tolerance ?? 0.01;
      if (Number.isNaN(computed) || Number.isNaN(expectedNum)) {
        fail(q, `verify.compute の結果または選択肢の数値が読み取れない (computed=${computed}, choice="${expectedText}")`);
        continue;
      }
      const allowed = tolerance * Math.max(1, Math.abs(expectedNum));
      if (Math.abs(computed - expectedNum) > allowed) {
        fail(
          q,
          `計算結果が選択肢と不一致: compute()=${computed}, answer選択肢="${expectedText}" (許容誤差 ${allowed})`
        );
      }

      // 正解以外の選択肢も同じ計算結果と一致してしまう場合、正解が一意に定まらない（出題ミス）
      q.choices.forEach((choiceText, index) => {
        if (index === q.answer) return;
        const otherNum = firstNumber(choiceText);
        if (Number.isNaN(otherNum)) return;
        if (Math.abs(computed - otherNum) <= allowed) {
          fail(
            q,
            `選択肢${index + 1}「${choiceText}」もcompute()の結果(${computed})と一致しており、正解が一意に定まらない`
          );
        }
      });
    }
  }
}

// ---------------------------------------------------------------------------
// 過去問データ（kakomon.js）の検査
// ---------------------------------------------------------------------------
let kakomonQuestionCount = 0;
let kakomonPartCount = 0;
let kakomonVerifyCount = 0;
const kakomonIds = new Set();

for (const [sittingId, subjects] of Object.entries(KAKOMON)) {
  for (const [subjectId, data] of Object.entries(subjects)) {
    for (const q of data.questions) {
      kakomonQuestionCount++;
      if (!q.id || kakomonIds.has(q.id)) fail(q, `kakomon id が無いか重複している: ${q.id}`);
      kakomonIds.add(q.id);
      if (q.subject !== subjectId) fail(q, `kakomon subject 不一致 (期待 ${subjectId}, 実際 ${q.subject})`);
      if (!Array.isArray(q.parts) || q.parts.length === 0) fail(q, "kakomon parts が無い");
      if (!q.citation || typeof q.citation !== "string") fail(q, "kakomon citation が無い");

      for (const part of q.parts ?? []) {
        kakomonPartCount++;
        if (!Array.isArray(part.choices) || part.choices.length !== 5) {
          fail(q, `kakomon choices は5択である必要がある (問${q.no})`);
        }
        if (!Number.isInteger(part.answer) || part.answer < 0 || part.answer > 4) {
          fail(q, `kakomon answer が0-4の整数ではない (問${q.no}): ${part.answer}`);
        }
        if (!part.explanation || typeof part.explanation !== "string") {
          fail(q, `kakomon explanation が無い (問${q.no})`);
        }
        if (part.verify && typeof part.verify.compute === "function") {
          kakomonVerifyCount++;
          const computed = part.verify.compute();
          const expectedText = part.choices?.[part.answer];
          const expectedNum =
            typeof part.verify.expected === "number" ? part.verify.expected : firstNumber(expectedText);
          const tolerance = part.verify.tolerance ?? 0.01;
          if (Number.isNaN(computed) || Number.isNaN(expectedNum)) {
            fail(q, `kakomon verify.compute の結果が読み取れない (問${q.no})`);
            continue;
          }
          const allowed = tolerance * Math.max(1, Math.abs(expectedNum));
          if (Math.abs(computed - expectedNum) > allowed) {
            fail(
              q,
              `kakomon 計算結果が選択肢と不一致 (問${q.no}): compute()=${computed}, answer="${expectedText}"`
            );
          }
        }
      }
    }
    if (data.selectGroup) {
      for (const id of data.selectGroup.ids) {
        if (!kakomonIds.has(id) && !data.questions.some((q) => q.id === id)) {
          fail({ id }, `selectGroup が参照するid が存在しない: ${id} (${sittingId}/${subjectId})`);
        }
      }
    }
  }
}

console.log(`検査件数: ${seenIds.size}問 / 計算検証: ${calcCheckedCount}問`);
console.log(
  `過去問検査件数: ${kakomonQuestionCount}問(${kakomonPartCount}設問) / 過去問計算検証: ${kakomonVerifyCount}設問`
);
if (errorCount > 0) {
  console.error(`✗ ${errorCount} 件のエラー`);
  process.exit(1);
} else {
  console.log("✓ 全問スキーマ・計算検証OK");
}
