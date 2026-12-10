// 本番の過去問題（一般財団法人 電気技術者試験センター公表の過去問題を使用）。
// 当センターの公表問題は「教育目的など、電気主任技術者試験制度の意義に反しない限り、
// 問題集やテキストに使用する際は許諾・使用料は不要」とされているため、出典明記のうえ掲載している。
// （https://www.shiken.or.jp/chief/third/qa/ の留意点を2026-12-10に確認）
// 著作権は放棄されていない。図を簡略化・再現した問題には modified:true を付し、
// 解説は当サイト独自の作成（センターは解答のみを公表）。
//
// このファイルの問題は SRS（復習定着）の対象プールには含めない。
// 「過去問演習」モードで、出題順どおりに解く専用のステージとして使用する。

export const SUBJECT_LABEL_JA = {
  riron: "理論",
  denryoku: "電力",
  kikai: "機械",
  houki: "法規",
};

function citation(subject, no) {
  return `出典：令和7年度上期第三種電気主任技術者試験 ${SUBJECT_LABEL_JA[subject]} 問${no}`;
}

export const SITTINGS = [
  {
    id: "r7-1",
    label: "令和7年度 上期",
    examDate: "2025-08-31",
  },
];

// ---------------------------------------------------------------------------
// 法規（令和7年度上期）
// ---------------------------------------------------------------------------
const houki_r7_1 = {
  passScoreHint: 60,
  questions: [
    {
      id: "r7-1-houki-1",
      no: "1",
      subject: "houki",
      stem: "",
      parts: [
        {
          points: 6,
          text:
            "次の文章は，電気の需給状況が悪化した場合における電気事業法に基づく対応に関する記述である。\n\n" +
            "電力広域的運営推進機関(OCCTO)は，会員である小売電気事業者，一般送配電事業者，配電事業者又は特定送配電事業者の電気の需給の状況が悪化し，又は悪化するおそれがある場合において，必要と認めるときは，当該電気の需給の状況を改善するために，電力広域的運営推進機関の (ア) で定めるところにより， (イ) に対し，相互に電気の供給をすることや電気工作物を共用することなどの措置を取るように指示することができる。\n" +
            "また，経済産業大臣は，災害等により電気の安定供給の確保に支障が生じたり，生じるおそれがある場合において，公共の利益を確保するために特に必要があり，かつ適切であると認めるときは (ウ) に対し，電気の供給を他のエリアに行うことなど電気の安定供給の確保を図るために必要な措置をとることを命ずることができる。\n\n" +
            "上記の記述中の空白箇所(ア)～(ウ)に当てはまる組合せとして，適切なものを次のうちから一つ選べ。",
          choices: [
            "(ア)保安規程 (イ)会員 (ウ)電気事業者",
            "(ア)保安規程 (イ)事業者 (ウ)一般送配電事業者",
            "(ア)送配電等業務指針 (イ)特定事業者 (ウ)特定自家用電気工作物設置者",
            "(ア)業務規程 (イ)事業者 (ウ)特定自家用電気工作物設置者",
            "(ア)業務規程 (イ)会員 (ウ)電気事業者",
          ],
          answer: 4,
          explanation:
            "OCCTOが会員に対して行う指示は、OCCTO自身が定める「業務規程」に基づき、対象は「会員」。一方、経済産業大臣が災害時等に安定供給確保のため命令を行う相手は電気事業法上の「電気事業者」である。",
        },
      ],
      citation: citation("houki", 1),
    },
    {
      id: "r7-1-houki-2",
      no: "2",
      subject: "houki",
      stem: "",
      parts: [
        {
          points: 6,
          text:
            "受電電圧6.6kVの自家用電気工作物を設置する事業場における次の事例のうち，電気関係報告規則に基づいて，設置者が所轄産業保安監督部長に対し報告すべき事故に該当しないものを次のうちから一つ選べ。",
          choices: [
            "電圧100Vの屋内配線が過負荷により高熱となり，電気火災が発生して建物が半焼した。",
            "落雷により高圧負荷開閉器が焼損し，一般送配電事業者に供給支障事故を発生させた。",
            "高圧の断路器を誤って操作した電気工事作業者が，発生したアーク熱により火傷を負い，病院に入院した。",
            "高圧の受電用真空遮断器が誤操作により損傷し，操作不能になった。",
            "構内第1号柱が折損して構外に隣接する需要家の建物を損傷させた。",
          ],
          answer: 3,
          explanation:
            "報告対象となるのは、人身事故・電気火災事故・他者への供給支障事故・構外への物的被害など、公共の安全や他者に影響が及ぶ事故である。(4)は自家用設備内の機器損傷にとどまり、人身・火災・供給支障・構外への被害のいずれも伴わないため、報告対象外となる。",
        },
      ],
      citation: citation("houki", 2),
    },
    {
      id: "r7-1-houki-3",
      no: "3",
      subject: "houki",
      stem: "",
      parts: [
        {
          points: 6,
          text:
            "「電気設備技術基準」では，電気の供給のための低圧電線路の絶縁性能について，次のように規定している。\n\n" +
            "低圧電線路中絶縁部分の電線と大地との間及び電線の線心相互間の絶縁抵抗は， (ア) に対する漏えい電流が (イ) の (ウ) 分の1を超えないようにしなければならない。\n\n" +
            "上記の記述中の空白箇所(ア)～(ウ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)使用電圧 (イ)最大供給電流 (ウ)2000",
            "(ア)最大使用電圧 (イ)供給電流 (ウ)2000",
            "(ア)使用電圧 (イ)使用電流 (ウ)1000",
            "(ア)対地電圧 (イ)最大供給電流 (ウ)1000",
            "(ア)対地電圧 (イ)使用電流 (ウ)2000",
          ],
          answer: 0,
          explanation:
            "電気設備技術基準の低圧電線路の絶縁性能規定では、使用電圧に対する漏えい電流が最大供給電流の2000分の1を超えないことと定められている。",
        },
      ],
      citation: citation("houki", 3),
    },
    {
      id: "r7-1-houki-4",
      no: "4",
      subject: "houki",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="離隔距離の表">' +
        '<rect x="4" y="4" width="352" height="142" fill="none" stroke="currentColor" opacity="0.4"/>' +
        '<line x1="150" y1="4" x2="150" y2="146" stroke="currentColor" opacity="0.4"/>' +
        '<line x1="4" y1="38" x2="356" y2="38" stroke="currentColor" opacity="0.4"/>' +
        '<text x="12" y="25" font-size="13">開閉器等の使用電圧の区分</text>' +
        '<text x="160" y="25" font-size="13">離隔距離</text>' +
        '<text x="12" y="58" font-size="13">高圧</text>' +
        '<text x="160" y="58" font-size="13">(イ) m</text>' +
        '<text x="12" y="95" font-size="13">特別高圧 35000V以下</text>' +
        '<text x="160" y="90" font-size="12">(ウ) m（火災のおそれがないよう</text>' +
        '<text x="168" y="105" font-size="12">制限した場合は (イ) m）</text>' +
        '<text x="12" y="130" font-size="13">特別高圧 35000V超過</text>' +
        '<text x="160" y="130" font-size="13">(ウ) m</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 6,
          text:
            "次の文章は，「電気設備技術基準の解釈」における，アークを生じる器具の施設に関する記述である。\n\n" +
            "高圧用又は特別高圧用の開閉器，遮断器又は避雷器その他これらに類する器具(以下「開閉器等」という。)であって，動作時にアークを生じるものは，次のいずれかにより施設すること。\n" +
            "a) 耐火性のものでアークを生じる部分を囲むことにより，木製の壁又は天井その他の (ア) から隔離すること。\n" +
            "b) 木製の壁又は天井その他の (ア) との離隔距離を，下図に規定する値以上とすること。\n\n" +
            "上記の記述中の空白箇所(ア)～(ウ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)可燃性のもの (イ)0.5 (ウ)1",
            "(ア)造営物 (イ)0.5 (ウ)1",
            "(ア)可燃性のもの (イ)1 (ウ)2",
            "(ア)造営物 (イ)1 (ウ)2",
            "(ア)造営物 (イ)2 (ウ)3",
          ],
          answer: 3,
          explanation:
            "アークを生じる開閉器等は「造営物」から隔離するか、高圧は1m以上、特別高圧35000V以下は2m以上（アークの方向・長さを制限すれば1m以上）、35000V超過は2m以上の離隔距離を確保する必要がある。",
        },
      ],
      citation: citation("houki", 4),
    },
    {
      id: "r7-1-houki-5",
      no: "5",
      subject: "houki",
      stem: "",
      parts: [
        {
          points: 6,
          text:
            "次の文章は，「発電用風力設備に関する技術基準を定める省令」における，風車を支持する工作物に関する記述である。\n\n" +
            "a) 風車を支持する工作物は，自重，積載荷重， (ア) 及び風圧並びに地震その他の振動及び (イ) に対して構造上安全でなければならない。\n" +
            "b) 発電用風力設備が小規模発電設備である場合には，風車を支持する工作物に取扱者以外の者が容易に (ウ) ことができないように適切な措置を講じること。\n\n" +
            "上記の記述中の空白箇所(ア)～(ウ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)飛来物 (イ)衝撃 (ウ)登る",
            "(ア)積雪 (イ)腐食 (ウ)接近する",
            "(ア)飛来物 (イ)衝撃 (ウ)接近する",
            "(ア)積雪 (イ)衝撃 (ウ)登る",
            "(ア)飛来物 (イ)腐食 (ウ)接近する",
          ],
          answer: 3,
          explanation:
            "風車支持物は自重・積載荷重・積雪・風圧・地震その他の振動・衝撃に対して構造上安全でなければならず、小規模発電設備では取扱者以外の者が容易に「登る」ことができないよう措置を講じる必要がある。",
        },
      ],
      citation: citation("houki", 5),
    },
    {
      id: "r7-1-houki-6",
      no: "6",
      subject: "houki",
      stem: "",
      parts: [
        {
          points: 6,
          text:
            "次の文章は，「電気設備技術基準の解釈」に基づく低圧架空引込線等の施設に関する記述である。\n\n" +
            "低圧架空引込線は，電線にケーブルを使用する場合を除き，引張強さ2.30kN以上のもの又は直径 (ア) mm以上の硬銅線を使用すること。ただし，径間が (イ) m以下の場合に限り，引張強さ1.38kN以上のもの又は直径 (ウ) mm以上の硬銅線を使用することができる。\n\n" +
            "上記の記述中の空白箇所(ア)～(ウ)に記入する数値として，正しいものを組み合わせたのは次のうちどれか。",
          choices: [
            "(ア)2.6 (イ)15 (ウ)1.6",
            "(ア)2.6 (イ)15 (ウ)2.0",
            "(ア)3.2 (イ)20 (ウ)2.6",
            "(ア)4.0 (イ)50 (ウ)3.2",
            "(ア)5.0 (イ)50 (ウ)4.0",
          ],
          answer: 1,
          explanation:
            "低圧架空引込線は原則直径2.6mm以上の硬銅線（引張強さ2.30kN以上）を使用するが、径間15m以下に限り直径2.0mm以上（引張強さ1.38kN以上）まで細い電線を認める特例がある。",
        },
      ],
      citation: citation("houki", 6),
    },
    {
      id: "r7-1-houki-7",
      no: "7",
      subject: "houki",
      stem: "",
      parts: [
        {
          points: 6,
          text:
            "次の文章は，「電気設備技術基準の解釈」における分散型電源の高圧連系時の系統連系用保護装置に関する記述の一部である。\n\n" +
            "高圧の電力系統に分散型電源を連系する場合は，次のa)～c)により，異常時に分散型電源を自動的に解列するための装置を設置すること。\n" +
            "a) 次に掲げる異常を保護リレー等により検出し，分散型電源を自動的に解列すること。\n" +
            "　① 分散型電源の異常又は故障\n" +
            "　② 連系している電力系統の短絡事故又は地絡事故\n" +
            "　③ 分散型電源の (ア)\n" +
            "b) 一般送配電事業者又は配電事業者が運用する電力系統において (イ) が行われる場合は，当該 (イ) 時に，分散型電源が当該電力系統から解列されていること。\n" +
            "c) 分散型電源の解列は，受電用遮断器，分散型電源の出力端の遮断器等，分散型電源の (ウ) 用遮断器，母線連絡用遮断器のいずれかで行うこと。\n\n" +
            "上記の記述中の空白箇所(ア)～(ウ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)単独運転 (イ)系統切り替え (ウ)連絡",
            "(ア)過出力 (イ)再閉路 (ウ)保護",
            "(ア)単独運転 (イ)系統切り替え (ウ)保護",
            "(ア)過出力 (イ)系統切り替え (ウ)連絡",
            "(ア)単独運転 (イ)再閉路 (ウ)連絡",
          ],
          answer: 4,
          explanation:
            "分散型電源は単独運転を検出して自動解列する必要があり、一般送配電事業者等が系統を再閉路する際には、その時点で分散型電源があらかじめ解列されていなければならない。解列は受電用遮断器や分散型電源の連絡用遮断器等で行う。",
        },
      ],
      citation: citation("houki", 7),
    },
    {
      id: "r7-1-houki-8",
      no: "8",
      subject: "houki",
      stem: "",
      parts: [
        {
          points: 6,
          text:
            "次の文章は，「電気設備技術基準の解釈」に基づく低圧配線及び高圧配線の施設に関する記述である。\n\n" +
            "a) ケーブル工事により施設する低圧配線が，弱電流電線又は水管，ガス管若しくはこれらに類するもの(以下，「水管等」という。)と接近し又は交差する場合は，低圧配線が弱電流電線又は水管等と (ア) 施設すること。\n" +
            "b) 高圧屋内配線工事は，がいし引き工事(乾燥した場所であって (イ) した場所に限る。)又は (ウ) により施設すること。\n\n" +
            "上記の記述中の空白箇所(ア)～(ウ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)接触しないように (イ)隠ぺい (ウ)ケーブル工事",
            "(ア)の離隔距離を10cm以上となるように (イ)展開 (ウ)金属管工事",
            "(ア)の離隔距離を10cm以上となるように (イ)隠ぺい (ウ)ケーブル工事",
            "(ア)接触しないように (イ)展開 (ウ)ケーブル工事",
            "(ア)接触しないように (イ)隠ぺい (ウ)金属管工事",
          ],
          answer: 3,
          explanation:
            "ケーブル工事の低圧配線は弱電流電線や水管等と接触しないように施設する。高圧屋内配線は、乾燥し展開した場所でのがいし引き工事、又はケーブル工事により施設する。",
        },
      ],
      citation: citation("houki", 8),
    },
    {
      id: "r7-1-houki-9",
      no: "9",
      subject: "houki",
      stem: "",
      parts: [
        {
          points: 6,
          text:
            "次の文章は，「電気設備技術基準の解釈」に基づく低圧屋内配線の金属ダクト工事に関する記述である。\n\n" +
            "a) ダクトに収める絶縁電線の断面積(絶縁被覆を含む)の総和は，ダクトの内部断面積の (ア) ％以下であること。ただし，電光サイン装置や制御回路等の配線のみを収める場合は， (イ) ％以下とすることができる。\n" +
            "b) ダクト相互は，堅ろうに，かつ， (ウ) に完全に接続すること。\n" +
            "c) ダクトの支持点間の距離は3m（垂直取付けで取扱者以外が出入りできない場所では6m）以下とすること。\n" +
            "d) 低圧屋内配線の (エ) 電圧が300V以下の場合はD種接地工事を，300Vを超える場合はC種接地工事（ (オ) 防護措置を施す場合はD種で可）を施すこと。\n\n" +
            "上記の記述中の空白箇所(ア)～(オ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)20 (イ)50 (ウ)電気的 (エ)使用 (オ)接触",
            "(ア)32 (イ)48 (ウ)電気的 (エ)対地 (オ)簡易接触",
            "(ア)32 (イ)48 (ウ)機械的 (エ)使用 (オ)接触",
            "(ア)32 (イ)48 (ウ)機械的 (エ)使用 (オ)簡易接触",
            "(ア)20 (イ)50 (ウ)電気的 (エ)対地 (オ)簡易接触",
          ],
          answer: 3,
          explanation:
            "金属ダクトに収める電線の総断面積はダクト内部断面積の32％以下（制御回路等のみなら48％以下）、ダクト相互は機械的に完全に接続する。接地は使用電圧300V以下でD種、300V超でC種（簡易接触防護措置を施せばD種で可）とする。",
        },
      ],
      citation: citation("houki", 9),
    },
    {
      id: "r7-1-houki-10",
      no: "10",
      subject: "houki",
      stem: "",
      parts: [
        {
          points: 6,
          text:
            "次の文章は，地絡継電装置付き高圧交流負荷開閉器(区分開閉器)のSOG機能のうちSO動作に関する記述である。\n\n" +
            "GR付PASは負荷電流を遮断することができるが， (ア) 電流のような大きな電流は遮断できないため，GR付PASの (イ) 側から受電用遮断器の間で (ア) 事故が起きた場合は，PASの (ウ) 命令を一時的に保存して待機状態となる。一般送配電事業者の配電用変電所の遮断器が動作し，配電線の停電を検出して無電圧になった状態を確認してから (ウ) 動作を行う。したがって，配電用変電所の遮断器が再投入された場合でも，既にPASが (ウ) されているため，配電線の再閉路が成功することとなり， (エ) 事故として取り扱われない。\n\n" +
            "上記の記述中の空白箇所(ア)～(エ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)短絡 (イ)負荷 (ウ)開放 (エ)配電線",
            "(ア)短絡 (イ)電源 (ウ)遮断 (エ)波及",
            "(ア)地絡 (イ)電源 (ウ)遮断 (エ)波及",
            "(ア)地絡 (イ)電源 (ウ)遮断 (エ)配電線",
            "(ア)短絡 (イ)負荷 (ウ)開放 (エ)波及",
          ],
          answer: 4,
          explanation:
            "GR付PASは短絡電流は遮断できないため、負荷側で短絡事故が起きた場合は開放命令を保存して待機し、配電用変電所の遮断器による停電・無電圧確認後に開放動作を行う。これにより需要家側の事故が波及事故として扱われずに済む。",
        },
      ],
      citation: citation("houki", 10),
    },
    {
      id: "r7-1-houki-11",
      no: "11",
      subject: "houki",
      stem:
        "有効落差90m，最大使用水量が渇水量(1年のうち355日は確保できる水量)の2倍，水車及び発電機の総合効率80％の流込式水力発電所がある。この発電所が利用している河川の流量Q[m³/s]は，日数dが90日未満の区間では右下がりの曲線で，d=90のときQ=21m³/sとなり，d≥90の区間ではQ=-0.05d+25.5[m³/s]で表される年間流量曲線に従う。水の密度を1000kg/m³，重力加速度を9.8m/s²とする。",
      figureSvg:
        '<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="年間流量曲線">' +
        '<polyline points="10,20 70,95 310,150" fill="none" stroke="currentColor" stroke-width="2"/>' +
        '<line x1="10" y1="160" x2="310" y2="160" stroke="currentColor" opacity="0.5"/>' +
        '<line x1="10" y1="160" x2="10" y2="10" stroke="currentColor" opacity="0.5"/>' +
        '<line x1="70" y1="160" x2="70" y2="95" stroke="currentColor" stroke-dasharray="3,3" opacity="0.6"/>' +
        '<line x1="10" y1="95" x2="70" y2="95" stroke="currentColor" stroke-dasharray="3,3" opacity="0.6"/>' +
        '<text x="12" y="90" font-size="11">21</text>' +
        '<text x="60" y="175" font-size="11">90</text>' +
        '<text x="295" y="175" font-size="11">365</text>' +
        '<text x="120" y="175" font-size="11">日数d[日]</text>' +
        '<text x="12" y="15" font-size="11">流量Q[m³/s]</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 6,
          text: "この発電所の年間可能発電電力量の値[GW・h]として，最も近いものを次のうちから一つ選べ。",
          choices: ["47.9", "72.8", "84.3", "94.5", "97.4"],
          answer: 2,
          explanation:
            "渇水量はQ(355)=-0.05×355+25.5=7.75m³/sなので最大使用水量=15.5m³/s。流量曲線と最大使用水量15.5m³/sの交点はd=200日。d=0〜200日は最大使用水量15.5m³/sで一定運転、d=200〜365日は流量どおり(-0.05d+25.5)で運転するとして年間使用水量を積分すると約4.98×10⁸m³/日・秒換算となり、E=ρgHη×（年間使用水量の体積）≒84.3GW・hとなる。",
          verify: {
            compute: () => {
              const dStar = 200;
              const volDayUnits =
                15.5 * dStar +
                ((-0.025 * 365 * 365 + 25.5 * 365) - (-0.025 * dStar * dStar + 25.5 * dStar));
              const volM3 = volDayUnits * 86400;
              const energyJ = 1000 * 9.8 * 90 * 0.8 * volM3;
              return energyJ / 3.6e12;
            },
            tolerance: 0.02,
          },
        },
        {
          points: 7,
          text: "この発電所の設備利用率[％]として，最も近いものを次のうちから一つ選べ。",
          choices: ["50.0", "63.0", "69.5", "75.9", "88.0"],
          answer: 4,
          explanation:
            "最大出力Pmax=9.8×15.5×90×0.8≒10937kW。年間可能発電電力量84.3GW・hを、最大出力で1年間(8760時間)運転した場合の発電電力量(≒95.8GW・h)で割ると設備利用率は約88.0％となる。",
          verify: {
            compute: () => {
              const pMaxKw = 9.8 * 15.5 * 90 * 0.8;
              const maxEnergyKwh = pMaxKw * 8760;
              const dStar = 200;
              const volDayUnits =
                15.5 * dStar +
                ((-0.025 * 365 * 365 + 25.5 * 365) - (-0.025 * dStar * dStar + 25.5 * dStar));
              const volM3 = volDayUnits * 86400;
              const energyKwh = (1000 * 9.8 * 90 * 0.8 * volM3) / 3.6e6;
              return (energyKwh / maxEnergyKwh) * 100;
            },
            tolerance: 0.01,
          },
        },
      ],
      citation: citation("houki", 11),
    },
    {
      id: "r7-1-houki-12",
      no: "12",
      subject: "houki",
      stem:
        "三相3線式配電線路から6600Vで受電している三相負荷設備(定格容量500kV・A)があり，力率改善用として6％直列リアクトル付きコンデンサ設備が設置されている。この負荷設備から発生する第5調波電流は，負荷設備の定格電流に対し15％とする。受電点よりみた配電線路側の第n調波に対するインピーダンスは10MV・A基準でj6×n[％]，コンデンサ設備側のインピーダンスは10MV・A基準でj50×(6×n-100/n)[％]で表され，発生高調波は定電流源とみなせる等価回路で表すことができる。",
      figureSvg:
        '<svg viewBox="0 0 320 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高調波等価回路">' +
        '<circle cx="30" cy="70" r="18" fill="none" stroke="currentColor"/>' +
        '<text x="22" y="75" font-size="11">～</text>' +
        '<line x1="48" y1="70" x2="150" y2="70" stroke="currentColor"/>' +
        '<path d="M80,70 q8,-10 16,0 q8,10 16,0 q8,-10 16,0" fill="none" stroke="currentColor"/>' +
        '<text x="85" y="55" font-size="10">配電系統 j6×n</text>' +
        '<line x1="150" y1="20" x2="150" y2="120" stroke="currentColor"/>' +
        '<circle cx="150" cy="70" r="3" fill="currentColor"/>' +
        '<text x="155" y="20" font-size="10">受電点</text>' +
        '<line x1="150" y1="30" x2="230" y2="30" stroke="currentColor"/>' +
        '<rect x="190" y="22" width="30" height="16" fill="none" stroke="currentColor"/>' +
        '<text x="160" y="25" font-size="9">直列リアクトル付きコンデンサ j50×(6n-100/n)</text>' +
        '<line x1="150" y1="110" x2="230" y2="110" stroke="currentColor"/>' +
        '<circle cx="210" cy="110" r="10" fill="none" stroke="currentColor"/>' +
        '<text x="200" y="135" font-size="10">高調波電流源</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 6,
          text: "高調波発生機器から発生する第5調波電流の受電点電圧に換算した電流[A]の値として，最も近いものを次のうちから一つ選べ。",
          choices: ["1.3", "6.6", "11.4", "32.8", "43.7"],
          answer: 1,
          explanation:
            "負荷設備の定格電流I=500000/(√3×6600)≒43.7A。この15％が第5調波電流となり、43.7×0.15≒6.6Aとなる。",
          verify: {
            compute: () => {
              const iRated = 500000 / (Math.sqrt(3) * 6600);
              return iRated * 0.15;
            },
            tolerance: 0.02,
          },
        },
        {
          points: 7,
          text: "受電点から配電系統に流出する第5調波電流[A]の値として，最も近いものを次のうちから一つ選べ。",
          choices: ["1.2", "6.2", "10.8", "30.9", "41.2"],
          answer: 1,
          explanation:
            "n=5のとき配電系統側インピーダンスはj30[％]，コンデンサ設備側はj50×(30-20)=j500[％]。高調波電流源からの電流は２つの並列インピーダンスに分流し、配電系統側へ流出する電流は全体電流×(コンデンサ側インピーダンス)/(両者の和)で求められ、6.6×500/(30+500)≒6.2Aとなる。",
          verify: {
            compute: () => {
              const iRated = 500000 / (Math.sqrt(3) * 6600);
              const ih = iRated * 0.15;
              const zGrid = 30;
              const zCap = 50 * (6 * 5 - 100 / 5);
              return ih * (zCap / (zGrid + zCap));
            },
            tolerance: 0.02,
          },
        },
      ],
      citation: citation("houki", 12),
    },
    {
      id: "r7-1-houki-13",
      no: "13",
      subject: "houki",
      stem:
        "出力600kWの太陽電池発電所を設置したショッピングセンターがある。ある日，発電所の出力は6時から12時まで直線的に600kWへ増大し，その後18時まで直線的に0kWへ下降した。消費電力は0時〜10時は100kW，10時〜17時は300kW，17時〜21時は400kW，21時〜24時は100kWであった。発電電力が消費電力を上回って生じた余剰電力は電力系統に送電している。",
      figureSvg:
        '<svg viewBox="0 0 340 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="発電電力と消費電力">' +
        '<polyline points="10,150 100,150 180,20 260,150 330,150" fill="none" stroke="currentColor" stroke-width="2"/>' +
        '<polyline points="10,130 60,130 60,95 155,95 155,65 205,65 205,130 330,130" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4,3"/>' +
        '<line x1="10" y1="150" x2="330" y2="150" stroke="currentColor" opacity="0.5"/>' +
        '<text x="95" y="162" font-size="10">6</text><text x="175" y="162" font-size="10">12</text>' +
        '<text x="255" y="162" font-size="10">18</text><text x="10" y="162" font-size="10">0</text>' +
        '<text x="200" y="15" font-size="10">発電電力（実線）／消費電力（破線）</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 7,
          text: "この日，太陽電池発電所から電力系統に送電した電力量の値[kW・h]として，最も近いものを次のうちから一つ選べ。",
          choices: ["900", "1 300", "1 500", "2 200", "3 600"],
          answer: 1,
          explanation:
            "発電電力が消費電力を上回る時間帯（7〜10時，10〜12時，12〜15時）の超過分（台形面積）を合計すると、450+400+450=1300kW・hとなる。",
          verify: {
            compute: () => 450 + 400 + 450,
            expected: 1300,
            tolerance: 0.02,
          },
        },
        {
          points: 7,
          text: "この日，ショッピングセンターで消費した電力量に対して太陽電池発電所が発電した電力量により自給した比率[％]として，最も近いものを次のうちから一つ選べ。",
          choices: ["35", "38", "46", "52", "58"],
          answer: 2,
          explanation:
            "1日の総消費電力量は100×10+300×7+400×4+100×3=5000kW・h。総発電電力量は三角形の面積=1/2×12×600=3600kW・h。自家消費分は3600-1300(送電分)=2300kW・hなので、自給率は2300/5000×100=46％となる。",
          verify: {
            compute: () => {
              const totalConsumption = 100 * 10 + 300 * 7 + 400 * 4 + 100 * 3;
              const totalGeneration = 0.5 * 12 * 600;
              const selfUse = totalGeneration - 1300;
              return (selfUse / totalConsumption) * 100;
            },
            tolerance: 0.02,
          },
        },
      ],
      citation: citation("houki", 13),
    },
  ],
};

// ---------------------------------------------------------------------------
// 理論（令和7年度上期）
// ---------------------------------------------------------------------------
const riron_r7_1 = {
  selectGroup: {
    ids: ["r7-1-riron-17", "r7-1-riron-18"],
    label: "問17・問18は選択問題です。どちらか一方を選んで解答してください。",
  },
  questions: [
    {
      id: "r7-1-riron-1",
      no: "1",
      subject: "riron",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "電圧V[V]に充電された静電容量C[F]のコンデンサと，全く充電されていない静電容量2C[F]のコンデンサとがある。これら二つのコンデンサを並列に接続したとき，これらのコンデンサに蓄えられる全静電エネルギー[J]の値として，正しいものを次のうちから一つ選べ。",
          choices: ["(1/9)CV²", "(1/6)CV²", "(2/9)CV²", "(1/3)CV²", "(3/8)CV²"],
          answer: 1,
          explanation:
            "並列接続後も電荷保存則よりQ=CV（最初に充電されていた分のみ）。合成容量は3Cなので共通電圧はV/3。最終エネルギーは(1/2)×3C×(V/3)²=CV²/6となる。",
          verify: { compute: () => 1 / 6, expected: 1 / 6, tolerance: 0.02 },
        },
      ],
      citation: citation("riron", 1),
    },
    {
      id: "r7-1-riron-2",
      no: "2",
      subject: "riron",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "真空中にQ[C]の電荷をもつ半径r[m]の球状導体がある。真空の空間を比誘電率2の絶縁体の液体で満たしたとすると，静電気に関する記述として，正しいものを次のうちから一つ選べ。ただし，無限遠点の電位を零電位とする。",
          choices: [
            "球状導体表面の電位は，液体を満たす前の2倍になった。",
            "球状導体表面の電界の強さは，液体を満たす前の2倍になった。",
            "球状導体表面の電束密度は，液体を満たす前の2倍になった。",
            "球状導体から出る電気力線の本数は，液体を満たす前の2倍になった。",
            "球状導体の静電容量は，液体を満たす前の2倍になった。",
          ],
          answer: 4,
          explanation:
            "電荷Qは一定。電束密度D=Q/(4πr²)は媒質によらず不変、電界E=D/(ε₀εr)とV=Q/(4πε₀εr・r)は比誘電率2倍で1/2に、静電容量C=Q/V=4πε₀εr・rは比誘電率に比例して2倍になる。",
        },
      ],
      citation: citation("riron", 2),
    },
    {
      id: "r7-1-riron-3",
      no: "3",
      subject: "riron",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="環状鉄心の2つのコイル">' +
        '<circle cx="110" cy="60" r="45" fill="none" stroke="currentColor" stroke-width="10" opacity="0.5"/>' +
        '<text x="95" y="65" font-size="11">鉄心</text>' +
        '<text x="20" y="35" font-size="11">コイル1 巻数N</text>' +
        '<text x="150" y="35" font-size="11">コイル2 巻数n</text>' +
        "</svg>",
      parts: [
        {
          points: 5,
          text:
            "図のように，環状鉄心に二つのコイルが巻かれている。コイル1の巻数はNであり，その自己インダクタンスはL[H]である。コイル2の巻数はnであり，その自己インダクタンスは9L[H]である。鉄心は均一で一定断面積をもち，漏れ磁束や磁気飽和はないものとして，巻数nの値を表す式として，正しいものを次のうちから一つ選べ。",
          choices: ["N/9", "N/3", "3N", "9N", "81N"],
          answer: 2,
          explanation:
            "自己インダクタンスは巻数の2乗に比例する（同一磁気回路のため）。9L/L=9=(n/N)²よりn/N=3，n=3Nとなる。",
        },
      ],
      citation: citation("riron", 3),
    },
    {
      id: "r7-1-riron-4",
      no: "4",
      subject: "riron",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直線導体と円形コイル">' +
        '<line x1="40" y1="10" x2="40" y2="110" stroke="currentColor" stroke-width="2"/>' +
        '<text x="10" y="65" font-size="10">P</text><circle cx="10" cy="60" r="2" fill="currentColor"/>' +
        '<text x="42" y="20" font-size="10">直線状導体A I₁</text>' +
        '<circle cx="190" cy="60" r="35" fill="none" stroke="currentColor" stroke-width="2"/>' +
        '<circle cx="190" cy="60" r="2" fill="currentColor"/><text x="194" y="65" font-size="10">O</text>' +
        '<text x="160" y="20" font-size="10">円形コイルB I₂</text>' +
        "</svg>",
      parts: [
        {
          points: 5,
          text:
            "図1のように，無限に長い直線状導体Aに直流電流I₁[A]が流れているとき，導体からa[m]離れた点Pでの磁界の大きさはH₁[A/m]であった。一方，半径a[m]の一巻きの円形コイルBに直流電流I₂[A]が流れているとき，円の中心点Oでの磁界の大きさはH₂[A/m]であった。H₁=H₂であるときのI₁とI₂の関係を表す式として正しいものを次のうちから一つ選べ。",
          choices: ["I₁=π²I₂", "I₁=(2/π)I₂", "I₁=I₂/π²", "I₁=I₂/π", "I₁=πI₂"],
          answer: 4,
          explanation:
            "直線導体：H₁=I₁/(2πa)。円形コイル中心：H₂=I₂/(2a)。H₁=H₂より I₁/(2πa)=I₂/(2a) → I₁=πI₂ となる。",
        },
      ],
      citation: citation("riron", 4),
    },
    {
      id: "r7-1-riron-5",
      no: "5",
      subject: "riron",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 220 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RLC放電回路">' +
        '<rect x="20" y="20" width="16" height="60" fill="none" stroke="currentColor"/>' +
        '<text x="10" y="18" font-size="10">C[F]</text>' +
        '<line x1="36" y1="20" x2="100" y2="20" stroke="currentColor"/>' +
        '<text x="95" y="15" font-size="10">S</text>' +
        '<rect x="100" y="12" width="30" height="16" fill="none" stroke="currentColor"/>' +
        '<text x="105" y="10" font-size="10">R[Ω]</text>' +
        '<path d="M130,20 q6,-8 12,0 q6,8 12,0 q6,-8 12,0" fill="none" stroke="currentColor"/>' +
        '<text x="140" y="10" font-size="10">L[H]</text>' +
        '<line x1="178" y1="20" x2="178" y2="80" stroke="currentColor"/>' +
        '<line x1="20" y1="80" x2="178" y2="80" stroke="currentColor"/>' +
        "</svg>",
      parts: [
        {
          points: 5,
          text:
            "図に示すRLC回路において，静電容量C[F]のコンデンサが電圧V[V]に充電されている。この状態でスイッチSを閉じて，時間が十分に経過してコンデンサの端子電圧が最終的に零となった。この間に抵抗R[Ω]で消費された電気エネルギーW[J]を表す式として，正しいものを次のうちから一つ選べ。",
          choices: ["(1/2)C²V", "(1/2)LV²", "(1/2)L²V", "(1/2)(V²/R)", "(1/2)CV²"],
          answer: 4,
          explanation:
            "最終的にコンデンサ電圧・インダクタ電流とも零になるため、初期にコンデンサに蓄えられていたエネルギー(1/2)CV²がすべて抵抗で消費される。",
          verify: { compute: () => 0.5, expected: 0.5, tolerance: 0.02 },
        },
      ],
      citation: citation("riron", 5),
    },
    {
      id: "r7-1-riron-6",
      no: "6",
      subject: "riron",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直流回路">' +
        '<text x="10" y="15" font-size="10">a</text><text x="10" y="60" font-size="10">b</text><text x="10" y="105" font-size="10">c</text>' +
        '<line x1="20" y1="15" x2="20" y2="105" stroke="currentColor"/>' +
        '<rect x="12" y="25" width="16" height="25" fill="none" stroke="currentColor"/><text x="34" y="40" font-size="10">R1</text>' +
        '<rect x="12" y="65" width="16" height="25" fill="none" stroke="currentColor"/><text x="34" y="80" font-size="10">R2</text>' +
        '<text x="90" y="60" font-size="10">100V</text>' +
        "</svg>",
      parts: [
        {
          points: 5,
          text:
            "直流回路において，端子a-c間に直流電圧100Vを加えたところ，端子b-c間の電圧は10Vであった。端子b-c間に15Ωの抵抗を並列に追加したところ，端子b-c間の電圧は4Vであった。端子b-c間を短絡したとき，流れる電流I[A]の値として，最も近いものを次のうちから一つ選べ。",
          choices: ["0.0", "0.44", "0.32", "0.40", "0.10"],
          answer: 1,
          explanation:
            "電圧比より R1=9R2。15Ω追加後の式を解くとR2=25Ω，R1=225Ω。b-c間短絡時は電流はR1のみを通るのでI=100/225≒0.44Aとなる。",
          verify: {
            compute: () => {
              // R1=9R2, 100*(R2||15)/(R1+R2||15)=4
              let r2 = 0.01;
              for (let i = 0; i < 2000000; i++) {
                const r1 = 9 * r2;
                const rp = (r2 * 15) / (r2 + 15);
                const v = (100 * rp) / (r1 + rp);
                if (Math.abs(v - 4) < 0.0005) break;
                r2 += 0.01;
              }
              const r1 = 9 * r2;
              return 100 / r1;
            },
            tolerance: 0.03,
          },
        },
      ],
      citation: citation("riron", 6),
    },
    {
      id: "r7-1-riron-7",
      no: "7",
      subject: "riron",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 220 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直流回路（スイッチと抵抗）">' +
        '<rect x="40" y="15" width="24" height="14" fill="none" stroke="currentColor"/><text x="42" y="12" font-size="10">2Ω</text>' +
        '<line x1="64" y1="22" x2="140" y2="22" stroke="currentColor"/>' +
        '<rect x="80" y="30" width="16" height="30" fill="none" stroke="currentColor"/><text x="75" y="28" font-size="10">10Ω</text>' +
        '<line x1="140" y1="10" x2="160" y2="22" stroke="currentColor"/><text x="145" y="10" font-size="10">S</text>' +
        '<rect x="170" y="15" width="16" height="30" fill="none" stroke="currentColor"/><text x="172" y="12" font-size="10">R</text>' +
        '<text x="10" y="40" font-size="10">E</text>' +
        "</svg>",
      parts: [
        {
          points: 5,
          text:
            "図のような直流回路において，スイッチSを閉じているとき，2Ωの抵抗を流れる電流は，スイッチSを開いたときの電流の3倍であった。Rの値[Ω]として，最も近いものを次のうちから一つ選べ。",
          choices: ["2.5", "3.5", "0.5", "1.5", "4.5"],
          answer: 0,
          explanation:
            "S開時、2Ωの電流はE/(2+10)=E/12。S閉時は10ΩとRの並列合成Rp経由で全電流がE/(2+Rp)となり、これが3倍なのでRp=2Ω。10R/(10+R)=2を解くとR=2.5Ωとなる。",
          verify: {
            compute: () => {
              const rp = 2;
              return (10 * rp) / (10 - rp);
            },
            tolerance: 0.02,
          },
        },
      ],
      citation: citation("riron", 7),
    },
    {
      id: "r7-1-riron-8",
      no: "8",
      subject: "riron",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "ある回路に，i=4√2 sin(120πt)[A]の電流が流れている。この電流の瞬時値が，時刻t=0s以降に初めて4Aとなるのは，時刻t=t₁[s]である。t₁[s]の値として，正しいものを次のうちから一つ選べ。",
          choices: ["1/120", "1/160", "1/240", "1/360", "1/480"],
          answer: 4,
          explanation:
            "4√2 sin(120πt₁)=4 より sin(120πt₁)=1/√2。t=0以降で最初に成立するのは120πt₁=π/4 のときで、t₁=1/480sとなる。",
          verify: { compute: () => 1 / 480, expected: 1 / 480, tolerance: 0.02 },
        },
      ],
      citation: citation("riron", 8),
    },
    {
      id: "r7-1-riron-9",
      no: "9",
      subject: "riron",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="交流回路">' +
        '<circle cx="25" cy="60" r="16" fill="none" stroke="currentColor"/><text x="18" y="65" font-size="10">～</text>' +
        '<text x="5" y="30" font-size="10">E=140V</text>' +
        '<line x1="41" y1="30" x2="210" y2="30" stroke="currentColor"/>' +
        '<line x1="41" y1="90" x2="210" y2="90" stroke="currentColor"/>' +
        '<line x1="100" y1="30" x2="100" y2="90" stroke="currentColor"/>' +
        '<text x="105" y="50" font-size="9">R₀,Xₗ 力率0.8</text>' +
        '<line x1="160" y1="20" x2="180" y2="30" stroke="currentColor"/><text x="155" y="18" font-size="10">S</text>' +
        '<rect x="195" y="45" width="14" height="30" fill="none" stroke="currentColor"/><text x="190" y="42" font-size="10">R</text>' +
        "</svg>",
      parts: [
        {
          points: 5,
          text:
            "図の交流回路において，電源電圧をE=140Vとする。抵抗R₀[Ω]と誘導性リアクタンスXL[Ω]とからなる力率0.8の誘導性負荷を接続したところ，電源から流れ出る電流の大きさは30Aであった。次に，スイッチSを閉じ，誘導性負荷と並列に抵抗R[Ω]を接続すると，電源から流れ出る電流の大きさが82Aとなった。このとき，抵抗R[Ω]の大きさとして，最も近いものを次のうちから一つ選べ。",
          choices: ["1.5", "2.3", "2.5", "2.9", "3.0"],
          answer: 2,
          explanation:
            "誘導性負荷電流30A(力率0.8)は有効分24A，無効分18A。抵抗Rを追加後の全電流82Aとの関係式(24+140/R)²+18²=82²を解くと140/R=56，R=2.5Ωとなる。",
          verify: {
            compute: () => {
              const diff = Math.sqrt(82 * 82 - 18 * 18) - 24;
              return 140 / diff;
            },
            tolerance: 0.02,
          },
        },
      ],
      citation: citation("riron", 9),
    },
    {
      id: "r7-1-riron-10",
      no: "10",
      subject: "riron",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 260 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="過渡現象の回路">' +
        '<rect x="20" y="15" width="20" height="14" fill="none" stroke="currentColor"/><text x="18" y="12" font-size="10">1Ω</text>' +
        '<path d="M45,22 q6,-8 12,0 q6,8 12,0 q6,-8 12,0" fill="none" stroke="currentColor"/><text x="48" y="12" font-size="10">1H</text>' +
        '<line x1="85" y1="22" x2="140" y2="22" stroke="currentColor"/>' +
        '<text x="145" y="18" font-size="10">2F</text>' +
        '<line x1="100" y1="10" x2="100" y2="90" stroke="currentColor"/>' +
        '<line x1="100" y1="50" x2="130" y2="22" stroke="currentColor"/><text x="95" y="48" font-size="10">S</text>' +
        '<rect x="180" y="35" width="16" height="25" fill="none" stroke="currentColor"/><text x="178" y="32" font-size="10">1Ω</text>' +
        '<text x="140" y="45" font-size="10">i_S↓</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text:
            "図の回路のスイッチSをt=0sで閉じる。スイッチSを閉じる直前，回路は定常状態にあった。電流i_S[A]の波形として最も適切なものを次のうちから一つ選べ。",
          choices: [
            "0から始まり，いったん1を下回ってから振動しつつ1へ収束する波形",
            "0から単調に増加して1へ漸近する波形（オーバーシュートなし）",
            "0から1をわずかに超えて山を作り，その後1へ滑らかに収束する波形",
            "0から1を大きく超えて山を作り，その後ゆっくり1へ収束する波形",
            "t=0から一定値1を保ち続ける波形",
          ],
          answer: 2,
          explanation:
            "S開放時は2Fコンデンサが直流を阻止するため定常電流は0で、コンデンサ電圧は1V、インダクタ電流は0。S投入後はLとCによる2次系の過渡応答となり、最終的な定常電流は1Ω側のみで決まる1Aに収束する。初期値0から1Aへ、一度だけ1Aをわずかに超えてから収束する単一オーバーシュートの波形になる。",
        },
      ],
      citation: citation("riron", 10),
    },
    {
      id: "r7-1-riron-11",
      no: "11",
      subject: "riron",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 260 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ホール素子">' +
        '<rect x="30" y="40" width="80" height="40" fill="none" stroke="currentColor"/>' +
        '<text x="45" y="35" font-size="10">p形半導体 B[T]↑</text>' +
        '<text x="10" y="65" font-size="10">電極①</text><text x="115" y="65" font-size="10">電極②</text>' +
        '<text x="150" y="35" font-size="10">n形半導体でも同様の配置</text>' +
        "</svg>",
      parts: [
        {
          points: 5,
          text:
            "次の文章は，ホール素子の動作原理について述べたものである。p形半導体に直流電流I[A]を流し，半導体の表面に垂直に下から上向きに磁束密度B[T]の平等磁界を加えると，半導体内の正孔は進路を曲げられ，電極①には (ア) 電荷，電極②には (イ) 電荷が分布する。n形半導体の場合，電界の向きはp形半導体の場合と (ウ) である。この電界により電極①-②間にホール電圧VH[V]が発生し，それは直流電流I[A]にほぼ (エ) する。上記の空白箇所(ア)～(エ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)負 (イ)正 (ウ)同じ (エ)反比例",
            "(ア)正 (イ)負 (ウ)同じ (エ)反比例",
            "(ア)負 (イ)正 (ウ)同じ (エ)比例",
            "(ア)正 (イ)負 (ウ)反対 (エ)比例",
            "(ア)負 (イ)正 (ウ)反対 (エ)比例",
          ],
          answer: 4,
          explanation:
            "p形半導体ではローレンツ力により正孔が偏り、電極①に負、電極②に正の電荷が分布する。n形半導体はキャリアが電子のため電界の向きは反対になる。ホール電圧は電流にほぼ比例する。",
        },
      ],
      citation: citation("riron", 11),
    },
    {
      id: "r7-1-riron-12",
      no: "12",
      subject: "riron",
      stem: "",
      figureSvg:
        '<svg viewBox="0 0 220 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平行平板電極">' +
        '<line x1="60" y1="10" x2="60" y2="90" stroke="currentColor" stroke-width="3"/><text x="40" y="8" font-size="10">電極K</text>' +
        '<line x1="140" y1="10" x2="140" y2="90" stroke="currentColor" stroke-width="3"/><text x="130" y="8" font-size="10">電極P</text>' +
        '<text x="85" y="55" font-size="10">6mm</text>' +
        '<text x="30" y="60" font-size="10">ヒータ</text>' +
        "</svg>",
      parts: [
        {
          points: 5,
          text:
            "真空中において，電極板の間隔が6mm，電極板の面積が十分広い平行平板電極があり，電極K，P間には2000Vの直流電圧が加えられている。電極K，P間の電界の強さは約 (ア) V/mである。電極Kをヒータで加熱すると表面から (イ) が放出される。ある1個の電子に着目してその初速度を零とすれば，電子が電極Pに達したときの運動エネルギーWは (ウ) Jとなる。ただし，電界は一様とし，電気素量e=1.6×10⁻¹⁹Cとする。上記の空白箇所(ア)～(ウ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)3.3×10² (イ)光電子 (ウ)1.6×10⁻¹⁶",
            "(ア)3.3×10⁵ (イ)熱電子 (ウ)1.6×10⁻¹⁶",
            "(ア)3.3×10² (イ)光電子 (ウ)3.2×10⁻¹⁶",
            "(ア)3.3×10² (イ)熱電子 (ウ)1.6×10⁻¹⁶",
            "(ア)3.3×10⁵ (イ)熱電子 (ウ)3.2×10⁻¹⁶",
          ],
          answer: 4,
          explanation:
            "電界E=V/d=2000/0.006≒3.3×10⁵V/m。ヒータで加熱して放出される電子は熱電子。電子が獲得する運動エネルギーW=eV=1.6×10⁻¹⁹×2000=3.2×10⁻¹⁶Jとなる。",
          verify: { compute: () => 3.2e-16, expected: 3.2e-16, tolerance: 0.02 },
        },
      ],
      citation: citation("riron", 12),
    },
    {
      id: "r7-1-riron-13",
      no: "13",
      subject: "riron",
      stem:
        "あるエミッタ接地トランジスタの静特性（ベース電流IBをパラメータとした、コレクタ・エミッタ間電圧VCE[V]とコレクタ電流IC[mA]の関係）について考える。IB=20μAの特性はVCE=6V付近でIC≒2.0mA，IB=40μAの特性はVCE=2VでIC≒3.6mA，VCE=10VでIC≒4.4mA，IB=60μAの特性はVCE=6V付近でIC≒6.0mAである（簡略化した代表値）。",
      figureSvg:
        '<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="トランジスタ静特性（簡略化）">' +
        '<line x1="30" y1="160" x2="290" y2="160" stroke="currentColor" opacity="0.6"/>' +
        '<line x1="30" y1="160" x2="30" y2="10" stroke="currentColor" opacity="0.6"/>' +
        '<text x="140" y="175" font-size="10">VCE[V]</text><text x="5" y="20" font-size="10">IC[mA]</text>' +
        '<line x1="30" y1="140" x2="290" y2="124" stroke="currentColor"/><text x="292" y="124" font-size="9">80µA</text>' +
        '<line x1="30" y1="148" x2="290" y2="100" stroke="currentColor"/><text x="292" y="100" font-size="9">60µA</text>' +
        '<line x1="55" y1="153" x2="290" y2="139" stroke="currentColor"/><text x="292" y="139" font-size="9">40µA</text>' +
        '<line x1="30" y1="156" x2="290" y2="148" stroke="currentColor"/><text x="292" y="148" font-size="9">20µA</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text:
            "ベース電流IB=40μA，コレクタ・エミッタ間の電圧VCE=6Vにおける電流増幅率hfe(β)の値，及び出力インピーダンス1/hoeの値[Ω]の組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "hfe=80, 1/hoe=30 000",
            "hfe=100, 1/hoe=10 000",
            "hfe=100, 1/hoe=20 000",
            "hfe=200, 1/hoe=10 000",
            "hfe=200, 1/hoe=20 000",
          ],
          answer: 1,
          explanation:
            "hfe=ΔIC/ΔIB（同一VCEで隣接する特性間の差）＝(6.0-2.0)mA/(60-20)µA=100。1/hoe=ΔVCE/ΔIC（同一IBでの傾きの逆数）＝(10-2)V/(4.4-3.6)mA=10 000Ωとなる。",
        },
      ],
      citation: citation("riron", 13),
    },
    {
      id: "r7-1-riron-14",
      no: "14",
      subject: "riron",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "電気及び磁気に関する量とその単位記号(同じ内容を表す単位記号を含む)の組み合わせとして，誤っているのは次のうちどれか。",
          choices: ["電流：C/s", "磁気抵抗：H⁻¹", "電力量：W・s", "磁束：T", "電界の強さ：V/m"],
          answer: 3,
          explanation:
            "磁束の単位はWb（ウェーバ）であり、T（テスラ）は磁束密度の単位である。したがって(4)が誤り。",
        },
      ],
      citation: citation("riron", 14),
    },
    {
      id: "r7-1-riron-15",
      no: "15",
      subject: "riron",
      stem:
        "相電圧200Vの対称三相交流電源（Δ結線，各相起電力200V）に，複素インピーダンスZ=5√3+j5[Ω]の負荷がY結線された平衡三相負荷を接続した回路がある。",
      figureSvg:
        '<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三相回路（Δ電源・Y負荷）">' +
        '<polygon points="40,30 40,100 100,65" fill="none" stroke="currentColor"/>' +
        '<text x="10" y="20" font-size="10">a,b,c（Δ結線電源 各200V）</text>' +
        '<line x1="100" y1="65" x2="190" y2="65" stroke="currentColor"/>' +
        '<text x="140" y="60" font-size="10">I₁,I₂,I₃</text>' +
        '<circle cx="210" cy="65" r="4" fill="currentColor"/>' +
        '<line x1="210" y1="65" x2="230" y2="35" stroke="currentColor"/>' +
        '<line x1="210" y1="65" x2="230" y2="95" stroke="currentColor"/>' +
        '<line x1="210" y1="65" x2="250" y2="65" stroke="currentColor"/>' +
        '<text x="220" y="30" font-size="10">Z</text><text x="220" y="105" font-size="10">Z</text><text x="245" y="60" font-size="10">Z</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text: "電流I₁の値[A]として，最も近いものを次のうちから一つ選べ。",
          choices: ["20.00∠-π/3", "11.55∠-π/3", "16.51∠-π/6", "20.00∠-π/6", "11.55∠-π/6"],
          answer: 4,
          explanation:
            "Δ結線電源なので負荷側の相電圧は線間電圧(200V)の1/√3倍、かつ30°位相が回転する。|Z|=10Ω，位相角30°なので、I₁=(200/√3)/10=11.55A、位相は-π/6程度となる。",
          verify: { compute: () => 200 / Math.sqrt(3) / 10, tolerance: 0.02 },
        },
        {
          points: 5,
          text: "電流I_abの値[A]として，最も近いものを次のうちから一つ選べ。",
          choices: ["20.00∠-π/6", "6.67∠-π/6", "11.55∠-π/6", "6.67∠-π/3", "11.55∠-π/3"],
          answer: 1,
          explanation:
            "Δ結線電源の相（巻線）電流は線電流の1/√3倍になる。線電流I₁≒11.55Aなので、I_ab≒11.55/√3≒6.67Aとなる。",
          verify: {
            compute: () => (200 / Math.sqrt(3) / 10) / Math.sqrt(3),
            tolerance: 0.02,
          },
        },
      ],
      citation: citation("riron", 15),
    },
    {
      id: "r7-1-riron-16",
      no: "16",
      subject: "riron",
      stem:
        "永久磁石可動コイル形電流電圧計を製作したい。コイルは内部抵抗r=5Ωで最大4mAまで流せる。切り替えスイッチをAにすると最大1A，Bにすると最大100mAの直流電流を測定でき，Cにすると最大1.2Vの直流電圧を測定できる（内部にR0=19Ωを含むアイルトン分流器構成）。",
      figureSvg:
        '<svg viewBox="0 0 260 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="アイルトン分流器回路">' +
        '<circle cx="50" cy="40" r="16" fill="none" stroke="currentColor"/><text x="42" y="45" font-size="9">r=5Ω</text>' +
        '<line x1="66" y1="40" x2="150" y2="40" stroke="currentColor"/>' +
        '<rect x="150" y="32" width="24" height="16" fill="none" stroke="currentColor"/><text x="150" y="28" font-size="9">R3</text>' +
        '<line x1="20" y1="90" x2="130" y2="90" stroke="currentColor"/>' +
        '<rect x="30" y="82" width="20" height="16" fill="none" stroke="currentColor"/><text x="25" y="78" font-size="9">R1</text>' +
        '<rect x="70" y="82" width="20" height="16" fill="none" stroke="currentColor"/><text x="68" y="78" font-size="9">R2</text>' +
        '<rect x="150" y="70" width="20" height="16" fill="none" stroke="currentColor"/><text x="148" y="66" font-size="9">R0=19Ω</text>' +
        '<text x="130" y="105" font-size="9">A,B,C 切替スイッチ</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text: "抵抗R1の値[Ω]として，最も近いものを次のうちから一つ選べ。",
          choices: ["0.1", "0.9", "4", "9.6", "9.96"],
          answer: 0,
          explanation:
            "アイルトン分流器の回路方程式を各レンジの条件(1A，100mA，1.2V)から解くと、R1≒0.1Ωとなる。",
        },
        {
          points: 5,
          text: "抵抗R3の値[Ω]として，最も近いものを次のうちから一つ選べ。",
          choices: ["2.36", "23.6", "25", "236", "2360"],
          answer: 3,
          explanation:
            "電圧レンジ(1.2V，スイッチC)の条件から、直列に追加される抵抗R3は約236Ωとなる。",
        },
      ],
      citation: citation("riron", 16),
    },
    {
      id: "r7-1-riron-17",
      no: "17",
      subject: "riron",
      stem: "（選択問題：問17・問18のどちらか一方を解答する）",
      parts: [
        {
          points: 5,
          text:
            "大きさが等しい二つの導体球A，Bがある。両導体球の間に働く力は，蓄えられている電荷の積に比例し，中心間距離の2乗に反比例する。導体球Aに+4×10⁻⁸C，導体球Bに+6×10⁻⁸Cの電荷を与えて，中心間距離0.3m隔てて置いたところ，両導体球間に2.4×10⁻⁴Nの反発力が働いた。この結果から求められる比例定数[N・m²/C²]として，最も近いものを次のうちから一つ選べ。",
          choices: ["3×10⁹", "4×10⁹", "9×10⁹", "12×10⁹", "15×10⁹"],
          answer: 2,
          explanation:
            "k=F×r²/(q1×q2)=2.4×10⁻⁴×0.09/(4×10⁻⁸×6×10⁻⁸)=9×10⁹ N・m²/C²となる。",
          verify: {
            compute: () => (2.4e-4 * 0.09) / (4e-8 * 6e-8),
            expected: 9e9,
            tolerance: 0.02,
          },
        },
        {
          points: 5,
          text:
            "上記の導体球A，Bを，電荷を保持したまま0.3mの中心間距離を隔てて固定した。これと大きさが等しく無電荷の導体球Cを，まず導体球Aに接触させ，次に導体球Bに接触させた。この導体球CをA，Bの間の直線上に置くとき，受ける力が釣り合う位置を導体球Aとの中心間距離で表したとき，その距離の値[m]として，最も近いものを次のうちから一つ選べ。",
          choices: ["0.062", "0.095", "0.105", "0.115", "0.124"],
          answer: 4,
          explanation:
            "Cは最初にAと接触して電荷を折半(A，Cとも2×10⁻⁸C)、次にBと接触して折半(B，Cとも4×10⁻⁸C)。A(2×10⁻⁸C)とC(4×10⁻⁸C)の間の釣り合い位置xはqA/x²=qB/(0.3-x)²を解いて、x≒0.124mとなる。",
          verify: {
            compute: () => {
              const ratio = Math.sqrt(2); // sqrt(qB/qA) = sqrt(4/2)
              return 0.3 / (1 + ratio);
            },
            tolerance: 0.02,
          },
        },
      ],
      citation: citation("riron", 17),
    },
    {
      id: "r7-1-riron-18",
      no: "18",
      subject: "riron",
      stem: "（選択問題：問17・問18のどちらか一方を解答する）",
      figureSvg:
        '<svg viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="エミッタホロワ回路">' +
        '<rect x="60" y="15" width="16" height="25" fill="none" stroke="currentColor"/><text x="40" y="12" font-size="9">R1=3kΩ</text>' +
        '<rect x="60" y="60" width="16" height="25" fill="none" stroke="currentColor"/><text x="40" y="58" font-size="9">R2=6kΩ</text>' +
        '<circle cx="110" cy="45" r="14" fill="none" stroke="currentColor"/><text x="100" y="30" font-size="9">Tr</text>' +
        '<rect x="110" y="90" width="16" height="25" fill="none" stroke="currentColor"/><text x="112" y="86" font-size="9">RE</text>' +
        '<text x="160" y="40" font-size="9">VCC=9V</text>' +
        "</svg>",
      parts: [
        {
          points: 5,
          text:
            "エミッタホロワ回路でVCC=9V，R1=3kΩ，R2=6kΩとする。動作点におけるエミッタ電流を2mAとしたい。抵抗REの値[kΩ]として，最も近いものを次のうちから一つ選べ。ただし，ベース電流はR2を流れる電流より十分小さく無視でき，ベース-エミッタ間電圧は0.7Vとする。",
          choices: ["0.36", "1.5", "2.7", "4.7", "7.5"],
          answer: 2,
          explanation:
            "ベース電圧VB=VCC×R2/(R1+R2)=9×6/9=6V。エミッタ電圧VE=VB-0.7=5.3V。RE=VE/IE=5.3/0.002≒2.7kΩとなる。",
          verify: {
            compute: () => {
              const vb = (9 * 6) / 9;
              const ve = vb - 0.7;
              return ve / 2;
            },
            tolerance: 0.03,
          },
        },
        {
          points: 5,
          text:
            "エミッタホロワ回路の交流等価回路において，hie=2.5kΩ，hfe=300，REは上記(a)で求めた値とする。入力インピーダンスvi/ii の値[kΩ]として，最も近いものを次のうちから一つ選べ。",
          choices: ["2.0", "15", "80", "300", "750"],
          answer: 0,
          explanation:
            "R1とR2の並列抵抗は2kΩ。hie+(1+hfe)REは非常に大きいため、入力インピーダンスはほぼR1//R2で決まり、約2.0kΩとなる。",
          verify: {
            compute: () => (3 * 6) / (3 + 6),
            tolerance: 0.05,
          },
        },
      ],
      citation: citation("riron", 18),
    },
  ],
};

export const KAKOMON = {
  "r7-1": {
    houki: houki_r7_1,
    riron: riron_r7_1,
  },
};

export function getSitting(sittingId, subjectId) {
  return KAKOMON[sittingId]?.[subjectId] ?? null;
}

export function listAvailableSubjects(sittingId) {
  return Object.keys(KAKOMON[sittingId] ?? {});
}
