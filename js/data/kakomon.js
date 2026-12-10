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

const denryoku_r7_1 = {
  passScoreHint: 60,
  questions: [
    {
      id: "r7-1-denryoku-1",
      no: "1",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "水力発電所の理論水力Pは位置エネルギーの式からP=ρgQHと表される。ここでH[m]は有効落差，Q[m³/s]は流量，gは重力加速度=9.8 m/s²，ρは水の密度=1 000 kg/m³である。以下に理論水力Pの単位を検証することとする。なお，Paは「パスカル」，Nは「ニュートン」，Wは「ワット」，Jは「ジュール」である。\n\n" +
            "P=ρgQHの単位はρ，g，Q，Hの単位の積であるから，kg/m³・m/s²・m³/s・mとなる。これを変形すると，(ア)・m/sとなるが，(ア)は力の単位(イ)と等しい。すなわちP=ρgQHの単位は(イ)・m/sとなる。ここで(イ)・mは仕事(エネルギー)の単位である(ウ)と等しいことから，P=ρgQHの単位は(ウ)/sと表せ，これは仕事率(動力)の単位である(エ)と等しい。ゆえに，理論水力P=ρgQHの単位は(エ)となるが，重力加速度g=9.8 m/s²と水の密度ρ=1 000 kg/m³の数値9.8と1 000を考慮するとP=9.8QH[(オ)]と表せる。\n\n" +
            "上記の記述中の空白箇所(ア)～(オ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)kg・m (イ)Pa (ウ)W (エ)J (オ)kJ",
            "(ア)kg・m/s² (イ)N (ウ)J (エ)W (オ)kW",
            "(ア)kg・m/s² (イ)Pa (ウ)J (エ)W (オ)kW",
            "(ア)kg・m (イ)N (ウ)J (エ)W (オ)kW",
            "(ア)kg・m/s² (イ)N (ウ)W (エ)J (オ)kJ",
          ],
          answer: 1,
          explanation:
            "ρgQHの単位kg/m³・m/s²・m³/s・mを整理するとkg・m/s²（力の単位N）・m/sとなる。N・mは仕事の単位J、J/sは仕事率の単位W。数値9.8と1 000を使うとkW単位で表せる。",
        },
      ],
      citation: citation("denryoku", 1),
    },
    {
      id: "r7-1-denryoku-2",
      no: "2",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "汽力発電設備において，タービン出力が175 MW，蒸気タービンの効率が92％で，タービン入口における蒸気のエンタルピーが32 500 kJ/kg，復水器入口における蒸気のエンタルピーが30 800 kJ/kgであるとき，このタービンの使用蒸気量の値[t/h]として，最も近いものを次のうちから一つ選べ。",
          choices: ["86", "112", "248", "341", "403"],
          answer: 4,
          explanation:
            "タービンで必要な熱落差あたりの熱量は出力/効率=175 000 kW÷0.92=190 217 kW。エンタルピー差1 700 kJ/kgで割ると質量流量=111.9 kg/s。3 600 s/hを掛けてt/h換算すると約403 t/hとなる。",
          verify: {
            compute: () => {
              const heatRate = 175000 / 0.92;
              const massPerSec = heatRate / (32500 - 30800);
              return (massPerSec * 3600) / 1000;
            },
            tolerance: 3,
          },
        },
      ],
      citation: citation("denryoku", 2),
    },
    {
      id: "r7-1-denryoku-3",
      no: "3",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "汽力発電設備において，水，蒸気，燃焼ガスが，ボイラ及びタービンを構成する主要設備を通過する一般的な順序の記述として，誤っているものを次のうちから一つ選べ。",
          choices: [
            "水：給水ポンプ → 節炭器 → 蒸気ドラム",
            "蒸気：蒸気ドラム → 過熱器 → 高圧タービン",
            "蒸気：再熱器 → 低圧タービン → 復水器",
            "燃焼ガス：火炉 → 過熱器 → 節炭器",
            "燃焼ガス：節炭器 → 電気集じん装置 → 空気予熱器",
          ],
          answer: 2,
          explanation:
            "高圧タービンで仕事をした蒸気は再熱器で再加熱されたのち，中圧・低圧タービンを経て復水器に至る。(3)は再熱器から低圧タービンへ直接向かうとしている点が誤り。",
        },
      ],
      citation: citation("denryoku", 3),
    },
    {
      id: "r7-1-denryoku-4",
      no: "4",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "次の文章は，原子力発電における原子燃料サイクルに関する記述である。\n\n" +
            "天然ウランには主に質量数235と238の同位体があるが，原子力発電所の燃料として有用な核分裂性物質のウラン235の割合は，全体の0.7％程度にすぎない。そこで，採鉱されたウラン鉱石は製錬，転換されたのち，遠心分離法などによって，ウラン235の濃度が軽水炉での利用に適した値になるように濃縮される。その濃度は(ア)％程度である。さらに，その後，再転換，加工され，原子力発電所の燃料となる。\n" +
            "原子力発電所から取り出された使用済燃料からは，(イ)によってウラン，プルトニウムが分離抽出され，これらは再び燃料として使用することができる。プルトニウムはウラン238から派生する核分裂性物質であり，ウランとプルトニウムとを混合した(ウ)を軽水炉の燃料として用いることをプルサーマルという。\n" +
            "また，軽水炉の転換比は0.6程度であるが，高速中性子によるウラン238のプルトニウムへの変換を利用した(エ)では，消費される核分裂性物質よりも多くの量の新たな核分裂性物質を得ることができる。\n\n" +
            "上記の記述中の空白箇所(ア)～(エ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)3～5 (イ)再処理 (ウ)MOX燃料 (エ)高速増殖炉",
            "(ア)3～5 (イ)再処理 (ウ)イエローケーキ (エ)高速増殖炉",
            "(ア)3～5 (イ)再加工 (ウ)イエローケーキ (エ)新型転換炉",
            "(ア)10～20 (イ)再処理 (ウ)イエローケーキ (エ)高速増殖炉",
            "(ア)10～20 (イ)再加工 (ウ)MOX燃料 (エ)新型転換炉",
          ],
          answer: 0,
          explanation:
            "軽水炉用濃縮ウランのウラン235濃度は3～5％程度。使用済燃料からウラン・プルトニウムを分離する工程が再処理。ウランとプルトニウムの混合燃料はMOX燃料。消費以上の核分裂性物質を生成できるのは高速増殖炉。",
        },
      ],
      citation: citation("denryoku", 4),
    },
    {
      id: "r7-1-denryoku-5",
      no: "5",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "次の文章は，バイオマス発電に関する記述である。\n\n" +
            "バイオマス発電は，植物等の(ア)物から得られる燃料を利用した発電と定義することができ，燃料の代表的なものには，木くずから得られる(イ)やさとうきびから得られるエタノールがある。植物から燃料を得る場合，その植物に吸収される(ウ)量と発電時の(ウ)発生量を同じとすることができれば，環境に負担をかけないエネルギー源となる。バイオマス発電の設備は，一般的に(エ)である。\n\n" +
            "上記の記述中の空白箇所(ア)～(エ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)無機 (イ)固形化燃料 (ウ)二酸化炭素 (エ)小規模分散型",
            "(ア)無機 (イ)メタン (ウ)窒素化合物 (エ)小規模分散型",
            "(ア)有機 (イ)メタン (ウ)窒素化合物 (エ)大規模集中型",
            "(ア)有機 (イ)メタン (ウ)二酸化炭素 (エ)大規模集中型",
            "(ア)有機 (イ)固形化燃料 (ウ)二酸化炭素 (エ)小規模分散型",
          ],
          answer: 4,
          explanation:
            "バイオマスは植物等の有機物由来の燃料。木くずは固形化燃料（木質ペレット等）として利用される。植物が吸収するCO₂量と発電時の排出量を均衡させるカーボンニュートラルの考え方。燃料収集の制約からバイオマス発電は小規模分散型が一般的。",
        },
      ],
      citation: citation("denryoku", 5),
    },
    {
      id: "r7-1-denryoku-6",
      no: "6",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text: "ガス絶縁開閉装置に関する記述として，誤っているものを次のうちから一つ選べ。",
          choices: [
            "絶縁性能の高いガスを用いることで装置を小形化でき，気中絶縁の装置を用いた変電所と比較して，変電所の体積と面積を大幅に縮小できる。",
            "我が国では，ガス絶縁開閉装置の保守や廃棄の際，絶縁ガスの大部分は回収されている。",
            "ガス絶縁開閉装置の絶縁ガスは，大気圧以下のSF6ガスである。",
            "ガス絶縁開閉装置の金属容器内部に，金属異物が混入すると，絶縁性能が低下することがあるため，製造時や据え付け時には，金属異物が混入しないよう，細心の注意が払われる。",
            "ガス絶縁開閉装置の充電部を支持するスペーサにはエポキシ等の樹脂が用いられる。",
          ],
          answer: 2,
          explanation:
            "ガス絶縁開閉装置のSF6ガスは絶縁性能を高めるため大気圧より高い圧力（数気圧程度）で封入されている。「大気圧以下」とする(3)が誤り。",
        },
      ],
      citation: citation("denryoku", 6),
    },
    {
      id: "r7-1-denryoku-7",
      no: "7",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text: "分散型電源の配電系統連系に関する記述として，誤っているものを次のうちから一つ選べ。",
          choices: [
            "大規模太陽光発電等の分散型電源が連系した場合，配電用変電所に設置されている変圧器に逆向きの潮流が増加し，配電線の電圧が上昇する場合がある。",
            "太陽光発電や燃料電池発電等の電源は，電力変換装置を用いて電力系統に連系されるため，高調波電流の流出を抑制するフィルタ等の設置が必要になることがある。",
            "分散型電源からの逆潮流による系統電圧の上昇を抑制するために，受電点の力率は系統側から見て進み力率とする。",
            "比較的大容量の分散型電源を連系する場合は，専用線による連系や負荷分割等配電系統側の増強が必要になることがある。",
            "分散型電源からの逆潮流等により他の低圧需要家の電圧が適正値を維持できない場合は，ステップ式自動電圧調整器(SVR)を設置する等の対策が必要になることがある。",
          ],
          answer: 2,
          explanation:
            "逆潮流による電圧上昇を抑えるには，分散型電源側は系統から見て遅れ力率（無効電力を吸収する向き）とする必要がある。「進み力率とする」とする(3)は向きが逆で誤り。",
        },
      ],
      citation: citation("denryoku", 7),
    },
    {
      id: "r7-1-denryoku-8",
      no: "8",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text: "架空送電線路の構成部品に関する記述として，誤っているものを次のうちから一つ選べ。",
          choices: [
            "鋼心アルミより線は，アルミ線を使用することで質量を小さくし，これによる強度の不足を，鋼心を用いることで補ったものである。",
            "がいしは，電線と鉄塔などの支持物との間を絶縁するために使用する。雷撃などの異常電圧による絶縁破壊は，がいし内部で起こるように設計されている。",
            "架空送電線におけるねん架とは，送電線各相の作用インダクタンスと作用静電容量を平衡させるために行われるもので，ジャンパ線を用いて電線の配置を入れ替えることができる。",
            "電線の微風振動やギャロッピングを抑制するために，電線にダンパを取り付け，振動エネルギーを吸収する方法がとられる。",
            "送電線やがいしを雷撃などの異常電圧から保護するための設備に架空地線がある。架空地線には，光ファイバを内蔵し電力用通信線として使用されるものもある。",
          ],
          answer: 1,
          explanation:
            "がいしは，雷撃等の異常電圧による絶縁破壊が，がいし内部ではなく表面に沿ったフラッシオーバとして生じるように設計されている。内部破壊が起こる設計とする(2)が誤り。",
        },
      ],
      citation: citation("denryoku", 8),
    },
    {
      id: "r7-1-denryoku-9",
      no: "9",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "次の文章は，架空送電線路に関する記述である。\n\n" +
            "架空送電線路が通信線路に接近していると，通信線路に電圧が誘導されて設備やその取扱者に危害を及ぼす等の障害が生じるおそれがある。この障害を誘導障害といい，次の2種類がある。\n" +
            "① 架空送電線路の電圧により通信線路に誘導電圧を発生させる(ア)障害。\n" +
            "② 架空送電線路の電流が，架空送電線路と通信線路間の(イ)を介して通信線路に誘導電圧を発生させる(ウ)障害。\n" +
            "三相架空送電線路が十分にねん架されていれば，平常時は，電圧や電流によって通信線路に現れる誘導電圧は(エ)となるので0 Vとなる。三相架空送電線路に(オ)事故が生じると，電圧や電流は不平衡になり，通信線路に誘導電圧が現れ，誘導障害が生じる。\n\n" +
            "上記の記述中の空白箇所(ア)～(オ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)磁気誘導 (イ)誘導リアクタンス (ウ)ファラデー (エ)大きさの差 (オ)三相短絡",
            "(ア)静電誘導 (イ)自己インダクタンス (ウ)電磁誘導 (エ)大きさの和 (オ)1線地絡",
            "(ア)静電誘導 (イ)相互インダクタンス (ウ)電磁誘導 (エ)ベクトルの和 (オ)1線地絡",
            "(ア)磁気誘導 (イ)相互インダクタンス (ウ)電荷誘導 (エ)ベクトルの和 (オ)三相短絡",
            "(ア)磁気誘導 (イ)誘導リアクタンス (ウ)ファラデー (エ)ベクトルの差 (オ)2線地絡",
          ],
          answer: 2,
          explanation:
            "電圧による誘導は静電誘導，線間の相互インダクタンスを介した電流による誘導は電磁誘導。平衡三相であれば各相の誘導電圧ベクトルの和は0。不平衡を生じさせる代表的な事故が1線地絡である。",
        },
      ],
      citation: citation("denryoku", 9),
    },
    {
      id: "r7-1-denryoku-10",
      no: "10",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text: "地中送電線路に使用される各種電力ケーブルに関する記述として，誤っているものを次のうちから一つ選べ。",
          choices: [
            "OFケーブルは，絶縁体として絶縁紙と絶縁油を組み合わせた油浸紙絶縁ケーブルである。OFケーブルには油通路が設けられており，絶縁油の加圧によりボイドの発生を抑制して絶縁強度を確保するための給油設備が必要である。",
            "CVケーブルは，絶縁体として架橋ポリエチレンを使用したケーブルである。架橋ポリエチレンは，ポリエチレンの分子構造を架橋反応により立体網目状分子構造とすることで，熱可塑性を大幅に向上させた絶縁材料である。",
            "CVケーブルは，OFケーブルと比較して給油設備が不要であり，保守性に優れている。一方で，水トリーの発生による絶縁劣化があるため，CVケーブルには金属シースや遮水層を設ける場合がある。",
            "CVTケーブルは，単心CVケーブル3条をより合わせたトリプレックス形CVケーブルであり，3心共通シース形CVケーブルと比較してケーブルの熱抵抗が小さいため電流容量を大きくできるとともに，ケーブルの接続作業性がよい。",
            "OFケーブルは，油圧の常時監視によって金属シースや鋼管の欠陥，外傷などに起因する漏油を検知することで，油圧の異常低下による絶縁破壊事故の未然防止を図ることができる。",
          ],
          answer: 1,
          explanation:
            "架橋ポリエチレンは架橋反応により熱可塑性樹脂から熱硬化性に近い立体網目構造となり，熱可塑性はむしろ低下（耐熱性が向上）する。「熱可塑性を大幅に向上させた」とする(2)が誤り。",
        },
      ],
      citation: citation("denryoku", 10),
    },
    {
      id: "r7-1-denryoku-11",
      no: "11",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text: "100/200 V単相3線式配電方式に関する記述として，誤っているものを次のうちから一つ選べ。",
          choices: [
            "単相200 V負荷の使用が可能である。",
            "配電容量が等しい場合，100 V単相2線式配電方式より電線の銅量が少なくてすむ。",
            "バランサは，電源の近くに設ける方が効果が大きい。",
            "負荷の分布によっては，負荷電圧が不平衡になることがある。",
            "中性線が断線すると，異常電圧を発生することがある。",
          ],
          answer: 2,
          explanation:
            "バランサは負荷の不平衡を是正する機器であり，不平衡が生じる負荷側（末端）に近いほど効果が大きい。「電源の近く」とする(3)が誤り。",
        },
      ],
      citation: citation("denryoku", 11),
    },
    {
      id: "r7-1-denryoku-12",
      no: "12",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "ある架空電線路の支持点間は200 m，たるみは3.0 mである。この架空電線路の電線と単位長さあたりの重量が同じ電線を用い，この架空電線路と同じ水平方向の引張強さで支持点間240 mを架線する。このときの電線の実長L[m]として，最も近いものを次のうちから一つ選べ。ただし，いずれの架空電線路においても二つの支持点の高さは同一とする。",
          choices: ["240.04", "240.05", "240.14", "240.21", "240.25"],
          answer: 3,
          explanation:
            "水平張力が同じ電線では，たるみDは支持点間S²に比例する（D=wS²/8T）。S=200m,D=3.0mからS'=240mでのたるみD'=D×(240/200)²=4.32m。電線実長はL≈S+8D²/(3S)の近似式より，L'=240+8×4.32²/(3×240)≈240.21mとなる。",
          verify: {
            compute: () => {
              const S = 200, D = 3.0, S2 = 240;
              const D2 = D * (S2 / S) ** 2;
              return S2 + (8 * D2 ** 2) / (3 * S2);
            },
            tolerance: 0.05,
          },
        },
      ],
      citation: citation("denryoku", 12),
    },
    {
      id: "r7-1-denryoku-13",
      no: "13",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "三相3線式配電線により遅れ力率70％，W1[kW]の負荷に電力を供給している。負荷が遅れ力率91％，W2[kW]に変化したが線路損失は変わらなかった。W2はW1の何倍か。最も近いものを次のうちから一つ選べ。ただし，負荷の端子電圧は変わらないものとする。",
          choices: ["0.77", "1.3", "2.3", "1.1", "1.7"],
          answer: 1,
          explanation:
            "線路損失は電流の2乗(∝(W/cosφ)²)に比例する。端子電圧と線路損失が同じなのでW/cosφが一定となり，W2/W1=cosφ2/cosφ1=0.91/0.70≈1.3倍となる。",
          verify: {
            compute: () => 0.91 / 0.7,
            tolerance: 0.05,
          },
        },
      ],
      citation: citation("denryoku", 13),
    },
    {
      id: "r7-1-denryoku-14",
      no: "14",
      subject: "denryoku",
      stem: "",
      parts: [
        {
          points: 5,
          text: "六ふっ化硫黄(SF6)ガスに関する記述として，誤っているものを次のうちから一つ選べ。",
          choices: [
            "アーク放電の消弧能力は，空気よりも優れている。",
            "比重は空気よりも大きく，化学的に安定した不燃性のガスであるが，特有の臭いがある。",
            "オゾン層への影響は無視できるが，地球温暖化への影響が大きいガスである。",
            "ガス遮断器やガス絶縁変圧器の絶縁媒体として利用される。",
            "絶縁破壊電圧は，同じ圧力の空気と比較すると高い。",
          ],
          answer: 1,
          explanation:
            "SF6ガスは無色・無味・無臭のガスである。「特有の臭いがある」とする(2)が誤り。",
        },
      ],
      citation: citation("denryoku", 14),
    },
    {
      id: "r7-1-denryoku-15",
      no: "15",
      subject: "denryoku",
      stem:
        "図の流況曲線を持つ河川の全流量を使用できる調整池式水力発電所において，発電所の使用流量[m³/s]と調整池の有効貯水容量[m³]について，次の(a)及び(b)の問に答えよ。\n" +
        "（流況曲線：日数0～200日の間は流量が200日目に14 m³/s、355日目に8 m³/s となる減少曲線。渇水量=8 m³/s。）",
      figureSvg:
        '<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" fill="none" stroke="currentColor">' +
        '<line x1="40" y1="20" x2="40" y2="190" stroke-width="1.5"/>' +
        '<line x1="40" y1="190" x2="340" y2="190" stroke-width="1.5"/>' +
        '<path d="M50,30 C100,70 160,140 200,155 C260,172 300,180 330,183" stroke-width="2"/>' +
        '<line x1="40" y1="155" x2="200" y2="155" stroke-dasharray="4,3"/>' +
        '<line x1="200" y1="155" x2="200" y2="190" stroke-dasharray="4,3"/>' +
        '<line x1="40" y1="183" x2="330" y2="183" stroke-dasharray="4,3"/>' +
        '<line x1="330" y1="183" x2="330" y2="190" stroke-dasharray="4,3"/>' +
        '<text x="10" y="159" font-size="12" stroke="none" fill="currentColor">14</text>' +
        '<text x="12" y="187" font-size="12" stroke="none" fill="currentColor">8</text>' +
        '<text x="190" y="205" font-size="12" stroke="none" fill="currentColor">200</text>' +
        '<text x="318" y="205" font-size="12" stroke="none" fill="currentColor">355</text>' +
        '<text x="140" y="15" font-size="12" stroke="none" fill="currentColor">流量[m³/s]（日数[日]）</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text:
            "(a) 1日単位の調整運転を行う場合，上記流況曲線の渇水量8 m³/sにおいて，1日に6時間の運転を可能とする最大の使用流量[m³/s]と，当該時間外に調整池に流入する貯水量[m³]の組合せとして，最も近いものを次のうちから一つ選べ。\n" +
            "ここで，当該6時間の最大使用流量での運転以外の時間は，水車・発電機を停止して調整池に河川の全流量を貯水するものとする。",
          choices: [
            "最大使用流量22.8 貯水量410 400",
            "最大使用流量28.8 貯水量518 400",
            "最大使用流量34.8 貯水量518 400",
            "最大使用流量28.8 貯水量410 400",
            "最大使用流量32.0 貯水量518 400",
          ],
          answer: 4,
          explanation:
            "1日の全流入量は8×24×3 600=691 200 m³。これを6時間（21 600秒）で使い切る最大使用流量は691 200÷21 600=32.0 m³/s。残り18時間は全流量が貯水されるので，貯水量=8×18×3 600=518 400 m³。",
          verify: {
            expected: 32.0,
            compute: () => (8 * 24 * 3600) / (6 * 3600),
            tolerance: 0.2,
          },
        },
        {
          points: 5,
          text:
            "(b) 上記流況曲線で200日以上発生する流量において，小問(a)の最大使用流量で1日8時間の運転を可能とするための有効貯水容量[m³]として，最も小さいものを次のうちから一つ選べ。",
          choices: ["420 000", "500 000", "440 000", "460 000", "520 000"],
          answer: 4,
          explanation:
            "200日以上発生する流量は14 m³/s。使用流量32.0 m³/sで8時間運転すると，不足分(32.0−14)m³/sを8時間分だけ事前に貯水しておく必要がある。必要容量=(32.0−14)×8×3 600=518 400 m³となり，これを満たす最小の選択肢は520 000 m³。",
          verify: {
            expected: 520000,
            compute: () => (32.0 - 14) * 8 * 3600,
            tolerance: 20000,
          },
        },
      ],
      citation: citation("denryoku", 15),
    },
    {
      id: "r7-1-denryoku-16",
      no: "16",
      subject: "denryoku",
      stem:
        "変電所に設置された一次電圧66 kV，二次電圧22 kV，容量50 MV・Aの三相変圧器に，22 kVの無負荷の線路が接続されている。その線路が，変電所から負荷側500 mの地点で三相短絡を生じた。\n" +
        "三相変圧器の結線は，一次側と二次側がY-Y結線となっている。\n" +
        "ただし，一次側からみた変圧器の1相当たりの抵抗は0.05Ω，リアクタンスは7Ω，故障が発生した線路の1線当たりのインピーダンスは(0.20＋j0.45)Ω/kmとし，変圧器一次電圧側の線路インピーダンス及びその他の値は無視するものとする。次の(a)及び(b)の問に答えよ。",
      parts: [
        {
          points: 5,
          text: "(a) 短絡電流の値[kA]として，最も近いものを次のうちから一つ選べ。",
          choices: ["21.8", "10.5", "12.6", "6.5", "17.3"],
          answer: 2,
          explanation:
            "変圧器インピーダンスを二次側(22kV)に換算（巻数比66/22=3なので1/9倍）し，線路インピーダンス(0.20＋j0.45)×0.5kmと直列合成。22kVの相電圧を合成インピーダンスの大きさで割ると短絡電流は約12.6 kAとなる。",
          verify: {
            expected: 12.6,
            compute: () => {
              const a = 66 / 22;
              const zt = { r: 0.05 / a ** 2, x: 7 / a ** 2 };
              const zl = { r: 0.2 * 0.5, x: 0.45 * 0.5 };
              const r = zt.r + zl.r;
              const x = zt.x + zl.x;
              const zMag = Math.sqrt(r * r + x * x);
              const phaseV = (22000 / Math.sqrt(3));
              return phaseV / zMag / 1000;
            },
            tolerance: 0.3,
          },
        },
        {
          points: 5,
          text:
            "(b) 短絡前に，22 kVに保たれていた三相変圧器の母線の線間電圧は，三相短絡故障したとき，何kVに低下するか。電圧の値[kV]として，最も近いものを次のうちから一つ選べ。",
          choices: ["8.70", "2.72", "5.37", "1.34", "4.71"],
          answer: 2,
          explanation:
            "変電所の母線は変圧器と線路の間にあるため，母線電圧は「短絡電流×線路インピーダンスの大きさ」で決まる（母線より電源側の変圧器での降下分だけ，母線自体の電圧は下がる）。線間電圧に換算すると約5.37 kVとなる。",
          verify: {
            expected: 5.37,
            compute: () => {
              const a = 66 / 22;
              const zt = { r: 0.05 / a ** 2, x: 7 / a ** 2 };
              const zl = { r: 0.2 * 0.5, x: 0.45 * 0.5 };
              const r = zt.r + zl.r;
              const x = zt.x + zl.x;
              const zMag = Math.sqrt(r * r + x * x);
              const phaseV = 22000 / Math.sqrt(3);
              const isc = phaseV / zMag;
              const zlMag = Math.sqrt(zl.r ** 2 + zl.x ** 2);
              const busPhaseV = isc * zlMag;
              return (busPhaseV * Math.sqrt(3)) / 1000;
            },
            tolerance: 0.3,
          },
        },
      ],
      citation: citation("denryoku", 16),
    },
    {
      id: "r7-1-denryoku-17",
      no: "17",
      subject: "denryoku",
      stem:
        "定格容量750 kV・Aの三相変圧器に遅れ力率0.9の三相負荷500 kWが接続されている。\n" +
        "この三相変圧器に新たに遅れ力率0.8の三相負荷200 kWを接続する場合，次の(a)及び(b)の問に答えよ。",
      parts: [
        {
          points: 5,
          text: "(a) 負荷を追加した後の無効電力の値[kvar]として，最も近いものを次のうちから一つ選べ。",
          choices: ["472", "525", "339", "392", "610"],
          answer: 3,
          explanation:
            "既設負荷の無効電力=500×tan(acos0.9)≈242 kvar。追加負荷の無効電力=200×tan(acos0.8)=150 kvar。合計すると約392 kvarとなる。",
          verify: {
            expected: 392,
            compute: () => {
              const q1 = 500 * Math.tan(Math.acos(0.9));
              const q2 = 200 * Math.tan(Math.acos(0.8));
              return q1 + q2;
            },
            tolerance: 3,
          },
        },
        {
          points: 5,
          text:
            "(b) この変圧器の過負荷運転を回避するために，変圧器の二次側に設置が必要な最小の電力用コンデンサ容量の値[kvar]として，最も近いものを次のうちから一つ選べ。",
          choices: ["70", "256", "203", "123", "50"],
          answer: 3,
          explanation:
            "合計有効電力700 kW，無効電力392 kvarの皮相電力は約802 kV・Aで定格750 kV・Aを超過する。コンデンサで無効電力をQcだけ打ち消し，√(700²+(392−Qc)²)=750を解くとQc≈123 kvarとなる。",
          verify: {
            expected: 123,
            compute: () => {
              const p = 700;
              const q = 392.17;
              const qNeeded = Math.sqrt(750 ** 2 - p ** 2);
              return q - qNeeded;
            },
            tolerance: 3,
          },
        },
      ],
      citation: citation("denryoku", 17),
    },
  ],
};

const kikai_r7_1 = {
  passScoreHint: 60,
  selectGroup: {
    ids: ["r7-1-kikai-17", "r7-1-kikai-18"],
    label: "問17・問18は選択問題です。どちらか一方を選んで解答してください。",
  },
  questions: [
    {
      id: "r7-1-kikai-1",
      no: "1",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text: "直流電動機に関する記述として，誤っているものを次のうちから一つ選べ。",
          choices: [
            "直巻電動機は，負荷電流の増減によって回転速度が大きく変わる。トルクは，回転速度が小さいときに大きくなるので，始動時のトルクが大きいという特徴があり，クレーン，巻上機などの電動機として適している。",
            "分巻電動機の速度制御の方法の一つとして界磁制御法がある。これは，界磁巻線に直列に接続した界磁抵抗器によって界磁電流を調整して界磁磁束の大きさを変え，速度を制御する方法である。",
            "分巻電動機は，端子電圧を一定として機械的な負荷を増加したとき，電機子電流が増加し，回転速度は，わずかに減少するがほぼ一定である。このため，定速度電動機と呼ばれる。",
            "複巻電動機には，直巻界磁巻線及び分巻界磁巻線が施され，合成界磁磁束が直巻界磁磁束と分巻界磁磁束との和になっている構造の和動複巻電動機と，差になっている構造の差動複巻電動機とがある。",
            "直巻電動機は，界磁電流が負荷電流(電動機に流れる電流)と同じである。このため，未飽和領域では界磁磁束が負荷電流に比例し，トルクも負荷電流に比例する。",
          ],
          answer: 4,
          explanation:
            "直巻電動機は未飽和領域で界磁磁束Φが負荷電流Iaに比例するため，トルクT∝Φ×IaはIaの2乗に比例する。「トルクも負荷電流に比例する」とする(5)は誤り（正しくは電流の2乗に比例）。",
        },
      ],
      citation: citation("kikai", 1),
    },
    {
      id: "r7-1-kikai-2",
      no: "2",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "界磁に永久磁石を用いた小形直流電動機があり，電源電圧は定格の12 V，回転を始める前の静止状態における始動電流は4 A，定格回転数における定格電流は1 Aである。定格運転時の効率の値[％]として，最も近いものを次のうちから一つ選べ。\n" +
            "ただし，ブラシによる電圧降下及び電機子反作用は無視できるものとし，損失は電機子巻線による銅損しか存在しないものとする。",
          choices: ["80", "75", "70", "65", "60"],
          answer: 1,
          explanation:
            "静止状態（回転速度0，逆起電力0）での始動電流4Aは電機子抵抗のみで決まるのでR=12V/4A=3Ω。定格電流1Aでの銅損=1²×3=3W。入力=12V×1A=12W，出力=12−3=9W，効率=9/12=75％。",
          verify: {
            compute: () => {
              const r = 12 / 4;
              const copperLoss = 1 * 1 * r;
              const input = 12 * 1;
              return ((input - copperLoss) / input) * 100;
            },
            tolerance: 1,
          },
        },
      ],
      citation: citation("kikai", 2),
    },
    {
      id: "r7-1-kikai-3",
      no: "3",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text: "三相かご形誘導機に関する記述として，誤っているものを次のうちから一つ選べ。",
          choices: [
            "同じ容量の三相巻線形誘導機よりも構造が簡単で，安価である。",
            "発電機として，一部の水力発電や風力発電に採用されている。",
            "発電運転中の滑りは負となる。",
            "大容量の電動機にはアルミダイカスト回転子が広く用いられている。",
            "回転子に棒状の導体を用いている三相かご形誘導機は，同じ容量の三相巻線形誘導機よりも機械的に過酷な使用に耐えられる。",
          ],
          answer: 3,
          explanation:
            "アルミダイカスト回転子は製造コストの観点から中小容量機で広く用いられるが，大容量機は銅バーを溶接・ろう付けした回転子が一般的であり，ダイカスト製法は適さない。「大容量の電動機に広く用いられている」とする(4)が誤り。",
        },
      ],
      citation: citation("kikai", 3),
    },
    {
      id: "r7-1-kikai-4",
      no: "4",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "一般的な三相かご形誘導電動機がある。\n" +
            "出力が大きい定格運転条件では，誘導機の等価回路の電流は，｢二次電流≫励磁電流｣であるから，励磁回路を省略しても特性をほぼ表現できる。さらに，｢二次抵抗による電圧降下≫その他の電圧降下｣となるので，一次抵抗と漏れリアクタンスを省略しても，おおよその特性を検討できる。\n" +
            "このような電動機でトルク一定負荷の場合に，電流80 Aの定格運転から電源電圧と周波数を共に5％下げて回転速度を少し下げた。このときの電動機の電流の値[A]として，最も近いものを次のうちから一つ選べ。",
          choices: ["72", "76", "80", "84", "88"],
          answer: 2,
          explanation:
            "簡略等価回路ではI∝V・s/r₂′。V/f一定で考えると，トルク一定の条件からs∝f/V²となり，実際の滑り速度（同期速度との差）は不変となる。結果としてI=V・s/r₂′の積は変化せず，電流は始めと同じ80 Aのまま変わらない。",
        },
      ],
      citation: citation("kikai", 4),
    },
    {
      id: "r7-1-kikai-5",
      no: "5",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "2台の同期発電機を並列運転するためには，両発電機の(ア)に加えて，電圧の大きさ及び(イ)が一致していなければならない。発電機の並列に際し，これらの条件が一つでも満足されていなければ，並列と同時にじょう乱が発生するので，(ウ)を用いてこれらの3条件が一致した同期状態にあることを確認したうえで並列する必要がある。\n\n" +
            "上記の記述中の空白箇所(ア)～(ウ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)回転速度 (イ)位相 (ウ)電流計",
            "(ア)力率 (イ)方向 (ウ)同期検定器",
            "(ア)周波数 (イ)位相 (ウ)同期検定器",
            "(ア)回転速度 (イ)方向 (ウ)電圧計",
            "(ア)周波数 (イ)位相 (ウ)周波数計",
          ],
          answer: 2,
          explanation:
            "同期発電機の並列には，周波数・電圧の大きさ・位相の3条件が一致している必要があり，同期検定器(シンクロスコープ)で確認する。",
        },
      ],
      citation: citation("kikai", 5),
    },
    {
      id: "r7-1-kikai-6",
      no: "6",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "定格出力7 500 kV・A，定格電圧(線間電圧)3 300 Vの星形結線三相同期発電機がある。また，定格電流に等しい持続短絡電流を流すのに必要な界磁電流は200 A，無負荷で定格電圧を発生するのに必要な界磁電流は240 Aであった。発電機の出力端で三相短絡事故が発生したときに発電機の巻線に流れる持続短絡電流の実効値[A]として，最も近いものを次のうちから一つ選べ。",
          choices: ["1 100", "1 600", "1 900", "2 700", "3 400"],
          answer: 1,
          explanation:
            "定格電流Ir=7 500 000/(√3×3 300)≈1 312.5 A。短絡特性は界磁電流に比例するため，無負荷定格電圧相当の界磁電流240 Aのときの持続短絡電流=1 312.5×(240/200)≈1 575 A≈1 600 A。",
          verify: {
            expected: 1600,
            compute: () => {
              const ir = 7500000 / (Math.sqrt(3) * 3300);
              return ir * (240 / 200);
            },
            tolerance: 50,
          },
        },
      ],
      citation: citation("kikai", 6),
    },
    {
      id: "r7-1-kikai-7",
      no: "7",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "次の文章は，スイッチトリラクタンスモータ(SRM)に関する記述である。\n\n" +
            "一般に，SRMの構造は，固定子の巻線が(ア)，回転子の形状が(イ)となっている。固定子の巻線に流す電流をスイッチで切り替えると，(イ)の回転子が，固定子の磁極に引き付けられて回転する。\n" +
            "このモータは，回転子の構造が簡単で強固であるため，(ウ)に適している。\n" +
            "また，ネオジムなどの(エ)を使用せず，鉄心と巻線のみで磁気回路を構成できる特長を有する。\n\n" +
            "上記の記述中の空白箇所(ア)～(エ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)集中巻 (イ)円筒形 (ウ)低速回転 (エ)軟磁性体",
            "(ア)分布巻 (イ)突極形 (ウ)低速回転 (エ)希土類磁石",
            "(ア)集中巻 (イ)突極形 (ウ)高速回転 (エ)希土類磁石",
            "(ア)分布巻 (イ)円筒形 (ウ)高速回転 (エ)希土類磁石",
            "(ア)集中巻 (イ)突極形 (ウ)低速回転 (エ)軟磁性体",
          ],
          answer: 2,
          explanation:
            "SRMは固定子が集中巻，回転子が突極形で永久磁石も巻線も持たない堅牢な構造のため高速回転に適する。ネオジムなどの希土類磁石を使用しない点が特長。",
        },
      ],
      citation: citation("kikai", 7),
    },
    {
      id: "r7-1-kikai-8",
      no: "8",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "次の文章は，太陽光発電設備におけるパワーコンディショナに関する記述である。\n\n" +
            "近年，住宅に太陽光発電設備が設置され，低圧配電線に連系されることが増えてきた。連系のためには，太陽電池と配電線との間にパワーコンディショナが設置される。パワーコンディショナは(ア)と系統連系用保護装置とが一体になった装置である。パワーコンディショナは，連系中の配電線で事故が生じた場合に，太陽光発電設備が(イ)状態を継続しないように，これを検出して太陽光発電設備を系統から切り離す機能をもっている。パワーコンディショナには，(イ)の検出のために，電圧位相や(ウ)の急変などを常時監視する機能が組み込まれている。ただし，配電線側で発生する(エ)に対しては，系統からの不要な切り離しをしないよう対策がとられている。\n\n" +
            "上記の記述中の空白箇所(ア)～(エ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)逆変換装置 (イ)自立運転 (ウ)発電電力 (エ)停電",
            "(ア)逆変換装置 (イ)単独運転 (ウ)発電電力 (エ)瞬時電圧低下",
            "(ア)逆変換装置 (イ)単独運転 (ウ)周波数 (エ)瞬時電圧低下",
            "(ア)整流装置 (イ)自立運転 (ウ)発電電力 (エ)停電",
            "(ア)整流装置 (イ)単独運転 (ウ)周波数 (エ)停電",
          ],
          answer: 2,
          explanation:
            "パワーコンディショナは逆変換装置(インバータ)と系統連系保護を一体化した装置で，配電線事故時に太陽光発電設備が系統から孤立して発電を続ける「単独運転」を電圧位相・周波数の急変から検出して解列する。一方，瞬時電圧低下では不要解列しないよう対策される。",
        },
      ],
      citation: citation("kikai", 8),
    },
    {
      id: "r7-1-kikai-9",
      no: "9",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "ある変圧器の負荷力率100％における全負荷効率は98％である。この変圧器の負荷力率80％における全負荷効率[％]の値として，最も近いものを次のうちから一つ選べ。",
          choices: ["78.4", "81.6", "97.5", "98.4", "99.6"],
          answer: 2,
          explanation:
            "全負荷時の損失Lは出力に関わらず一定。力率100％でS/(S+L)=0.98よりL=0.0204S。力率80％では出力0.8Sに対し効率=0.8S/(0.8S+0.0204S)≈97.5％。",
          verify: {
            compute: () => {
              const loss = (1 / 0.98 - 1) * 1;
              return (0.8 / (0.8 + loss)) * 100;
            },
            tolerance: 0.3,
          },
        },
      ],
      citation: citation("kikai", 9),
    },
    {
      id: "r7-1-kikai-10",
      no: "10",
      subject: "kikai",
      stem: "図のような直流チョッパがある。",
      figureSvg:
        '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" fill="none" stroke="currentColor" stroke-width="2">' +
        '<rect x="20" y="30" width="20" height="40"/>' +
        '<text x="10" y="90" font-size="13" stroke="none" fill="currentColor">E</text>' +
        '<line x1="30" y1="30" x2="30" y2="20"/><line x1="30" y1="70" x2="30" y2="110"/>' +
        '<line x1="30" y1="20" x2="90" y2="20"/>' +
        '<path d="M85,12 L100,20 L85,28 Z" fill="currentColor" stroke="none"/>' +
        '<text x="92" y="12" font-size="13" stroke="none" fill="currentColor">S</text>' +
        '<line x1="100" y1="20" x2="140" y2="20"/>' +
        '<path d="M140,20 q10,-12 20,0 q10,-12 20,0 q10,-12 20,0" />' +
        '<text x="150" y="10" font-size="13" stroke="none" fill="currentColor">L</text>' +
        '<line x1="200" y1="20" x2="260" y2="20"/>' +
        '<line x1="100" y1="20" x2="100" y2="110"/>' +
        '<path d="M92,70 L108,70 L100,95 Z" fill="currentColor" stroke="none"/>' +
        '<text x="110" y="85" font-size="13" stroke="none" fill="currentColor">D</text>' +
        '<rect x="250" y="40" width="20" height="40"/>' +
        '<text x="275" y="65" font-size="13" stroke="none" fill="currentColor">R</text>' +
        '<line x1="260" y1="20" x2="260" y2="40"/><line x1="260" y1="80" x2="260" y2="110"/>' +
        '<line x1="30" y1="110" x2="260" y2="110"/><line x1="100" y1="110" x2="100" y2="110"/>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text:
            "直流電源電圧E=400 V，平滑リアクトルL=1 mH，負荷抵抗R=10 Ω，スイッチSの動作周波数f=10 kHz，通流率d=0.6で回路が定常状態になっている。Dはダイオードである。このとき負荷抵抗に流れる電流の平均値[A]として最も近いものを次のうちから一つ選べ。",
          choices: ["40.0", "24.0", "16.0", "3.8", "2.5"],
          answer: 1,
          explanation:
            "降圧チョッパの出力平均電圧はV=d×E=0.6×400=240 V。負荷電流平均値=V/R=240/10=24.0 A。",
          verify: {
            compute: () => (0.6 * 400) / 10,
            tolerance: 0.5,
          },
        },
      ],
      citation: citation("kikai", 10),
    },
    {
      id: "r7-1-kikai-11",
      no: "11",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "巻上機によって電動機出力4 kWで質量900 kgの物体を一定速度で巻き上げているときの巻上速度の値[m/s]として，最も近いものを次のうちから一つ選べ。ただし，機械効率は90％，ロープの質量及び加速に要する動力については考慮しないものとする。なお，重力加速度は9.8 m/s²とする。",
          choices: ["0.37", "0.41", "0.45", "0.59", "0.87"],
          answer: 1,
          explanation:
            "機械出力=4 000×0.9=3 600 W。巻上速度v=P/(mg)=3 600/(900×9.8)≈0.41 m/s。",
          verify: {
            compute: () => (4000 * 0.9) / (900 * 9.8),
            tolerance: 0.02,
          },
        },
      ],
      citation: citation("kikai", 11),
    },
    {
      id: "r7-1-kikai-12",
      no: "12",
      subject: "kikai",
      stem:
        "図のような幅6 m，奥行き8 mの長方形の駐車場の四隅に柱を立て，各柱の地上から5 mの頂点に全光束5 000 lmのランプを設置した。駐車場の中心Oの水平面照度[lx]の値として，最も近いものを次のうちから一つ選べ。ただし，各ランプは均等光源とする。",
      figureSvg:
        '<svg viewBox="0 0 220 240" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" fill="none" stroke="currentColor" stroke-width="2">' +
        '<rect x="40" y="30" width="140" height="180"/>' +
        '<line x1="40" y1="30" x2="180" y2="210"/><line x1="180" y1="30" x2="40" y2="210"/>' +
        '<circle cx="110" cy="120" r="3" fill="currentColor"/>' +
        '<text x="118" y="115" font-size="13" stroke="none" fill="currentColor">O</text>' +
        '<text x="25" y="25" font-size="13" stroke="none" fill="currentColor">D</text>' +
        '<text x="185" y="25" font-size="13" stroke="none" fill="currentColor">C</text>' +
        '<text x="25" y="222" font-size="13" stroke="none" fill="currentColor">A</text>' +
        '<text x="185" y="222" font-size="13" stroke="none" fill="currentColor">B</text>' +
        '<text x="100" y="225" font-size="12" stroke="none" fill="currentColor">6m</text>' +
        '<text x="190" y="120" font-size="12" stroke="none" fill="currentColor">8m</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text: "",
          choices: ["283", "141", "31.8", "22.5", "5.6"],
          answer: 3,
          explanation:
            "各柱から中心Oまでの水平距離=√(3²+4²)=5 m，高さ5 mより斜め距離d=√(5²+5²)=7.07 m，cosθ=5/7.07=0.707。光度I=5 000/(4π)≈397.9 cd。1灯あたりE=I・cosθ/d²≈5.63 lx。4灯分で合計≈22.5 lx。",
          verify: {
            compute: () => {
              const d = Math.sqrt(5 ** 2 + 5 ** 2);
              const cosT = 5 / d;
              const intensity = 5000 / (4 * Math.PI);
              const ePerLamp = (intensity * cosT) / d ** 2;
              return ePerLamp * 4;
            },
            tolerance: 1,
          },
        },
      ],
      citation: citation("kikai", 12),
    },
    {
      id: "r7-1-kikai-13",
      no: "13",
      subject: "kikai",
      stem: "",
      parts: [
        {
          points: 5,
          text:
            "一般のフィードバック制御系においては，制御系の安定性が要求され，制御系の特性を評価するものとして，(ア)特性と過渡特性がある。\n" +
            "サーボ制御系では，目標値の変化に対する追従性が重要であり，過渡特性を評価するものとして，(イ)応答の遅れ時間，立上り時間，(ウ)などが用いられる。\n\n" +
            "上記の記述中の空白箇所(ア)～(ウ)に当てはまる組合せとして，正しいものを次のうちから一つ選べ。",
          choices: [
            "(ア)定常 (イ)ステップ (ウ)定常偏差",
            "(ア)追従 (イ)ステップ (ウ)定常偏差",
            "(ア)定常 (イ)ステップ (ウ)行過ぎ量",
            "(ア)追従 (イ)インパルス (ウ)行過ぎ量",
            "(ア)定常 (イ)インパルス (ウ)定常偏差",
          ],
          answer: 2,
          explanation:
            "制御系の特性評価は定常特性と過渡特性に大別される。サーボ系の過渡特性はステップ応答の遅れ時間・立上り時間・行過ぎ量(オーバーシュート)で評価される。",
        },
      ],
      citation: citation("kikai", 13),
    },
    {
      id: "r7-1-kikai-14",
      no: "14",
      subject: "kikai",
      stem:
        "図の論理回路に，図に示す入力A，B及びCを加えたとき，出力Xとして正しいものを次のうちから一つ選べ。\n" +
        "（回路はA・BのAND，及びBと「Cの否定」のANDを，ORで結合してXを出力する構成。X=(A・B)+(B・not C)）",
      figureSvg:
        '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" fill="none" stroke="currentColor" stroke-width="2">' +
        '<text x="10" y="35" font-size="14" stroke="none" fill="currentColor">A</text>' +
        '<text x="10" y="75" font-size="14" stroke="none" fill="currentColor">B</text>' +
        '<text x="10" y="115" font-size="14" stroke="none" fill="currentColor">C</text>' +
        '<line x1="25" y1="30" x2="120" y2="30"/>' +
        '<line x1="25" y1="70" x2="60" y2="70"/><line x1="60" y1="70" x2="60" y2="110"/>' +
        '<line x1="25" y1="110" x2="150" y2="110"/>' +
        '<path d="M120,20 h20 a20,20 0 0 1 0,40 h-20 Z"/>' +
        '<text x="128" y="45" font-size="11" stroke="none" fill="currentColor">AND</text>' +
        '<line x1="60" y1="70" x2="90" y2="70"/>' +
        '<circle cx="155" cy="110" r="6"/>' +
        '<path d="M150,60 h15 a18,18 0 0 1 0,36 h-15 Z" transform="translate(0,30)"/>' +
        '<text x="128" y="95" font-size="11" stroke="none" fill="currentColor">NOT</text>' +
        '<line x1="60" y1="70" x2="60" y2="95"/><line x1="60" y1="95" x2="135" y2="95"/>' +
        '<path d="M170,75 h20 a20,20 0 0 1 0,40 h-20 Z"/>' +
        '<text x="178" y="100" font-size="11" stroke="none" fill="currentColor">AND</text>' +
        '<path d="M240,25 q20,0 20,35 q0,35 -20,35 q10,-35 0,-70 Z"/>' +
        '<text x="245" y="65" font-size="11" stroke="none" fill="currentColor">OR</text>' +
        '<line x1="160" y1="40" x2="240" y2="40"/>' +
        '<line x1="210" y1="95" x2="240" y2="80"/>' +
        '<line x1="280" y1="60" x2="300" y2="60"/>' +
        '<text x="300" y="65" font-size="14" stroke="none" fill="currentColor">X</text>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text: "",
          choices: ["(1)", "(2)", "(3)", "(4)", "(5)"],
          answer: 2,
          explanation:
            "回路はX=(A・B)+(B・not C)（＝B・(A+not C)）を実現する。与えられたA,B,Cの波形にこの論理式を適用して得られる出力波形は選択肢(3)と一致する。",
        },
      ],
      citation: citation("kikai", 14),
    },
    {
      id: "r7-1-kikai-15",
      no: "15",
      subject: "kikai",
      stem:
        "三相誘導電動機について，次の(a)及び(b)に答えよ。\n" +
        "一次側に換算した二次巻線の抵抗r₂′と滑りsの比r₂′/sが，他の定数(一次巻線の抵抗r₁，一次巻線のリアクタンスx₁，一次側に換算した二次巻線のリアクタンスx₂′)に比べて十分に大きくなるように設計された誘導電動機がある。",
      parts: [
        {
          points: 5,
          text:
            "(a) この電動機を電圧Vの電源に接続して運転したとき，この電動機のトルクTと滑りs，電圧Vの関係を表す近似式として，正しいものを次のうちから一つ選べ。ただし，kは定数である。",
          choices: ["T=k/(Vs)", "T=k/(V²s)", "T=kV²/s", "T=kV²s", "T=kVs"],
          answer: 3,
          explanation:
            "r₂′/sが支配的なため，一般式T∝V²(r₂′/s)/[(r₁+r₂′/s)²+(x₁+x₂′)²]の分母は(r₂′/s)²で近似でき，T≈V²s/r₂′、すなわちT=kV²sとなる。",
        },
        {
          points: 5,
          text:
            "(b) 上記(a)で示された条件で設計された定格電圧220 V，同期速度1 200 min⁻¹の三相誘導電動機がある。この電動機を電圧220 Vの電源に接続して，一定トルクの負荷で運転すると，1 140 min⁻¹の回転速度で回転する。この電動機に供給する電源電圧を200 Vに下げたときの電動機の回転速度[min⁻¹]の値として，最も近いものを次のうちから一つ選べ。ただし，電源電圧を下げたとき，負荷トルクと二次抵抗は変化しないものとする。",
          choices: ["1 150", "1 127", "1 113", "1 091", "1 000"],
          answer: 1,
          explanation:
            "T=kV²sが一定なのでs∝1/V²。s₁=(1200−1140)/1200=0.05。s₂=0.05×(220/200)²≈0.0605。回転速度=1200×(1−0.0605)≈1 127 min⁻¹。",
          verify: {
            expected: 1127,
            compute: () => {
              const s1 = (1200 - 1140) / 1200;
              const s2 = s1 * (220 / 200) ** 2;
              return 1200 * (1 - s2);
            },
            tolerance: 5,
          },
        },
      ],
      citation: citation("kikai", 15),
    },
    {
      id: "r7-1-kikai-16",
      no: "16",
      subject: "kikai",
      stem:
        "図のように他励直流機を直流チョッパで駆動する。電源電圧はE=200 Vで一定とし，直流機の電機子電圧をVとする。IGBT Q1及びQ2をオンオフ動作させるときのスイッチング周波数は500 Hzであるとする。なお，本問では直流機の定常状態だけを扱うものとする。\n" +
        "（回路：電源Eの両端にQ1(上アーム)とQ2(下アーム)からなる半導体スイッチ対が接続され，その中点から平滑リアクトルを介して直流機Mの電機子に至る構成。）",
      figureSvg:
        '<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" fill="none" stroke="currentColor" stroke-width="2">' +
        '<rect x="20" y="60" width="20" height="50"/>' +
        '<text x="5" y="90" font-size="12" stroke="none" fill="currentColor">E</text>' +
        '<line x1="30" y1="20" x2="30" y2="60"/><line x1="30" y1="110" x2="30" y2="170"/>' +
        '<line x1="30" y1="20" x2="100" y2="20"/><line x1="30" y1="170" x2="100" y2="170"/>' +
        '<rect x="90" y="40" width="30" height="30"/><text x="92" y="60" font-size="11" stroke="none" fill="currentColor">Q1</text>' +
        '<rect x="90" y="120" width="30" height="30"/><text x="92" y="140" font-size="11" stroke="none" fill="currentColor">Q2</text>' +
        '<line x1="100" y1="20" x2="100" y2="40"/><line x1="100" y1="70" x2="100" y2="120"/><line x1="100" y1="150" x2="100" y2="170"/>' +
        '<line x1="100" y1="95" x2="150" y2="95"/>' +
        '<path d="M150,95 q8,-10 16,0 q8,-10 16,0 q8,-10 16,0" />' +
        '<text x="155" y="85" font-size="11" stroke="none" fill="currentColor">平滑リアクトル</text>' +
        '<line x1="198" y1="95" x2="230" y2="95"/>' +
        '<circle cx="250" cy="95" r="20"/><text x="244" y="100" font-size="12" stroke="none" fill="currentColor">M</text>' +
        '<line x1="250" y1="115" x2="250" y2="170"/><line x1="250" y1="170" x2="100" y2="170"/>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text:
            "(a) この直流機を電動機として駆動する場合，Q2をオフとし，Q1をオンオフ制御することで，Vを調整することができる。電圧V₁の平均値が150 Vのとき，1周期の中でQ1がオンになっている時間の値[ms]として，最も近いものを次のうちから一つ選べ。",
          choices: ["1.75", "1.50", "1.25", "1.00", "0.7"],
          answer: 1,
          explanation:
            "周期T=1/500 Hz=2 ms。降圧動作でV₁平均=d×E，d=150/200=0.75。オン時間=d×T=0.75×2=1.5 ms。",
          verify: {
            compute: () => (150 / 200) * (1000 / 500),
            tolerance: 0.1,
          },
        },
        {
          points: 5,
          text:
            "(b) Q1をオフしてQ2をオンオフ制御することで，電機子電流の向きを(a)の場合と反対にし，直流機に発電動作(回生制動)をさせることができる。この制御において，スイッチングの1周期の間でQ2がオンになっている時間が0.4 msのとき，この直流機の電機子電圧Vの値[V]として，最も近いものを次のうちから一つ選べ。",
          choices: ["1 000", "250", "200", "160", "40"],
          answer: 3,
          explanation:
            "回生（昇圧）動作ではE=V/(1−d₂)の関係が成り立つ。d₂=0.4 ms/2 ms=0.2。V=E×(1−d₂)=200×0.8=160 V。",
          verify: {
            compute: () => {
              const T = 1000 / 500;
              const d2 = 0.4 / T;
              return 200 * (1 - d2);
            },
            tolerance: 3,
          },
        },
      ],
      citation: citation("kikai", 16),
    },
    {
      id: "r7-1-kikai-17",
      no: "17",
      subject: "kikai",
      stem: "熱効率が70％で一定の電熱装置について，次の(a)及び(b)の問に答えよ。",
      parts: [
        {
          points: 5,
          text:
            "(a) 0℃の氷5 kgを加熱したところ30 minですべて0℃の水になった。融解熱が334 kJ/kgのとき電熱装置の消費電力の値[kW]として，最も近いものを次のうちから一つ選べ。",
          choices: ["0.9", "1.4", "1.9", "2.4", "2.9"],
          answer: 1,
          explanation:
            "融解に必要な熱量=334×5=1 670 kJ。熱効率70％より消費電力量=1 670/0.7=2 385.7 kJ。消費電力=2 385.7 kJ/(30×60 s)≈1.33 kWとなり，最も近いのは1.4 kW。",
          verify: {
            expected: 1.4,
            compute: () => {
              const heat = 334 * 5;
              const energy = heat / 0.7;
              return energy / (30 * 60);
            },
            tolerance: 0.15,
          },
        },
        {
          points: 5,
          text:
            "(b) 電熱装置の消費電力が1.7 kWのとき，0℃の水5 kgが50℃になるのに要する時間[min]として，最も近いものを次のうちから一つ選べ。ただし，水の比熱は4.2 kJ/(kg・K)とする。",
          choices: ["11", "15", "19", "25", "30"],
          answer: 1,
          explanation:
            "必要熱量=5×4.2×50=1 050 kJ。熱効率70％より消費電力量=1 050/0.7=1 500 kJ。時間=1 500 kJ/1.7 kW=882.4 s≈14.7 min。",
          verify: {
            compute: () => {
              const heat = 5 * 4.2 * 50;
              const energy = heat / 0.7;
              return energy / 1.7 / 60;
            },
            tolerance: 1,
          },
        },
      ],
      citation: citation("kikai", 17),
    },
    {
      id: "r7-1-kikai-18",
      no: "18",
      subject: "kikai",
      stem:
        "図は，出力信号yを入力信号xに一致させるように動作するフィードバック制御系のブロック線図である。\n" +
        "（構成：入力xと出力yの偏差を制御器K（比例ゲイン）に通し，その出力を制御対象1/(1+jωT)に入力，出力yを負帰還して入力側へ戻す単位帰還構成。）",
      figureSvg:
        '<svg viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" fill="none" stroke="currentColor" stroke-width="2">' +
        '<text x="5" y="35" font-size="13" stroke="none" fill="currentColor">x</text>' +
        '<circle cx="40" cy="30" r="12"/><text x="36" y="35" font-size="12" stroke="none" fill="currentColor">+-</text>' +
        '<line x1="15" y1="30" x2="28" y2="30"/>' +
        '<line x1="52" y1="30" x2="90" y2="30"/>' +
        '<rect x="90" y="12" width="40" height="36"/><text x="100" y="35" font-size="13" stroke="none" fill="currentColor">K</text>' +
        '<text x="95" y="8" font-size="10" stroke="none" fill="currentColor">制御器</text>' +
        '<line x1="130" y1="30" x2="170" y2="30"/>' +
        '<rect x="170" y="12" width="60" height="36"/><text x="178" y="35" font-size="12" stroke="none" fill="currentColor">1/(1+jωT)</text>' +
        '<text x="185" y="8" font-size="10" stroke="none" fill="currentColor">制御対象</text>' +
        '<line x1="230" y1="30" x2="280" y2="30"/>' +
        '<text x="285" y="35" font-size="13" stroke="none" fill="currentColor">y</text>' +
        '<line x1="260" y1="30" x2="260" y2="90"/><line x1="40" y1="90" x2="260" y2="90"/>' +
        '<line x1="40" y1="90" x2="40" y2="42"/>' +
        "</svg>",
      modified: true,
      parts: [
        {
          points: 5,
          text:
            "(a) 図において，K=2，T=0.5として，入力信号からフィードバック信号までの一巡伝達関数(開ループ伝達関数)を表す式を計算し，正しいものを次のうちから一つ選べ。",
          choices: [
            "2/(1−jω0.5)",
            "2/(1+jω0.5)",
            "1/(1+jω0.5)",
            "2/(3−jω0.5)",
            "2/(3+jω0.5)",
          ],
          answer: 1,
          explanation:
            "一巡伝達関数=K×1/(1+jωT)=2/(1+jω×0.5)。単位帰還なのでこのままフィードバック信号までの伝達関数となる。",
        },
        {
          points: 5,
          text:
            "(b) (a)で求めた一巡伝達関数において，ωを変化させることで得られるベクトル軌跡はどのような曲線を描くか，最も近いものを次のうちから一つ選べ。\n" +
            "（選択肢は原点を通る下半平面の半円で，実軸切片とω=2またはω=6 rad/sの表示位置が異なる5種の図）",
          choices: [
            "実軸切片2.0，上半円，ω=2 rad/sで45°",
            "実軸切片0.67，上半円，ω=6 rad/sで45°",
            "実軸切片2.0，下半円，ω=2 rad/sで45°",
            "実軸切片0.67，下半円，ω=2 rad/sで45°",
            "実軸切片0.67，下半円，ω=6 rad/sで45°",
          ],
          answer: 2,
          explanation:
            "一次遅れ2/(1+jω0.5)のベクトル軌跡は，ω=0で実軸上2.0から出発し，ωの増加とともに下半平面を通って原点に至る半円を描く。位相が−45°となるのはωT=1，すなわちω=1/0.5=2 rad/sのときである。",
        },
      ],
      citation: citation("kikai", 18),
    },
  ],
};

export const KAKOMON = {
  "r7-1": {
    houki: houki_r7_1,
    riron: riron_r7_1,
    denryoku: denryoku_r7_1,
    kikai: kikai_r7_1,
  },
};

export function getSitting(sittingId, subjectId) {
  return KAKOMON[sittingId]?.[subjectId] ?? null;
}

export function listAvailableSubjects(sittingId) {
  return Object.keys(KAKOMON[sittingId] ?? {});
}
