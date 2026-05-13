const STORAGE_KEY = "product-maturity-dashboard-v1";
const MOBILE_RESULT_QUERY = "(max-width: 820px)";

const DECISION_TERMS = [
  "決定", "合意", "承認", "採用", "確定", "方針", "決めた", "決まり", "fix", "approved", "decided"
];

const OPEN_TERMS = [
  "未定", "保留", "要確認", "要検討", "検討中", "課題", "懸念", "リスク", "TODO", "todo", "宿題", "未解決", "pending", "tbd"
];

const OWNER_TERMS = [
  "担当", "責任者", "オーナー", "owner", "PM", "PdM", "期限", "期日", "まで", "次回", "アクション", "action"
];

const METRIC_TERMS = [
  "KPI", "KGI", "指標", "数値", "目標", "CVR", "ARR", "MRR", "売上", "利益", "粗利", "継続率", "解約率", "利用率", "NPS", "SLO", "%"
];

const SCORE_TIERS = [
  { min: 70, className: "tier-strong", label: "70%+", color: "#0f9d8d", status: "強い", tone: "good" },
  { min: 50, className: "tier-progress", label: "50-69%", color: "#3867d6", status: "前進中", tone: "info" },
  { min: 30, className: "tier-risk", label: "30-49%", color: "#d89118", status: "弱い", tone: "warn" },
  { min: 0, className: "tier-critical", label: "0-29%", color: "#d65a4a", status: "未議論", tone: "danger" }
];

const CATEGORIES = [
  {
    id: "strategy",
    name: "戦略・目的",
    description: "解く課題、事業目的、提供価値の芯",
    contextSignals: ["利益", "成長", "戦略", "優先", "経営", "投資", "LTV"],
    criteria: [
      {
        id: "problem",
        label: "顧客課題が明確",
        keywords: ["課題", "ペイン", "問題", "困り", "不満", "ニーズ", "needs", "pain", "job"]
      },
      {
        id: "goal",
        label: "目的・北極星が明確",
        keywords: ["目的", "ゴール", "北極星", "north star", "KGI", "成果", "狙い", "ミッション", "事業目標"]
      },
      {
        id: "value",
        label: "提供価値・差別化が明確",
        keywords: ["提供価値", "価値", "差別化", "強み", "競合", "独自", "優位", "選ばれる"]
      },
      {
        id: "priority",
        label: "優先順位が明確",
        keywords: ["優先", "スコープ", "MVP", "ロードマップ", "後回し", "フェーズ", "優先度"]
      }
    ]
  },
  {
    id: "customer",
    name: "顧客・市場",
    description: "ターゲット、利用シーン、検証済み学習",
    contextSignals: ["顧客", "既存顧客", "市場", "セグメント", "リテンション", "LTV"],
    criteria: [
      {
        id: "segment",
        label: "ターゲット顧客が明確",
        keywords: ["ターゲット", "顧客", "ユーザー", "ペルソナ", "セグメント", "業種", "部署", "利用者"]
      },
      {
        id: "usecase",
        label: "ユースケースが明確",
        keywords: ["ユースケース", "利用シーン", "業務フロー", "シナリオ", "使い方", "ジャーニー", "導入場面"]
      },
      {
        id: "research",
        label: "顧客検証がある",
        keywords: ["ヒアリング", "インタビュー", "検証", "PoC", "アンケート", "ユーザーテスト", "フィードバック"]
      },
      {
        id: "market",
        label: "市場・競合理解がある",
        keywords: ["市場", "競合", "代替", "TAM", "SAM", "SOM", "シェア", "比較"]
      }
    ]
  },
  {
    id: "requirements",
    name: "機能・仕様",
    description: "要求、受け入れ条件、MVP範囲",
    contextSignals: ["MVP", "短期", "リリース", "品質", "要件", "スピード"],
    criteria: [
      {
        id: "requirements",
        label: "要件が具体化済み",
        keywords: ["要件", "要求", "仕様", "機能", "できる", "入力", "出力", "画面", "API"]
      },
      {
        id: "acceptance",
        label: "受け入れ条件が明確",
        keywords: ["受け入れ条件", "完了条件", "Definition of Done", "DoD", "テスト条件", "成功条件", "確認観点"]
      },
      {
        id: "scope",
        label: "MVPと対象外が明確",
        keywords: ["MVP", "対象外", "やらない", "除外", "初期版", "v1", "フェーズ1", "スコープ"]
      },
      {
        id: "dependency",
        label: "依存関係が把握済み",
        keywords: ["依存", "連携", "前提", "制約", "ブロッカー", "外部", "既存システム", "API"]
      }
    ]
  },
  {
    id: "ux",
    name: "UX・導線",
    description: "体験、画面、操作負荷、失敗時の扱い",
    contextSignals: ["UX", "体験", "利用率", "オンボーディング", "顧客満足", "NPS"],
    criteria: [
      {
        id: "flow",
        label: "主要導線が明確",
        keywords: ["導線", "フロー", "画面遷移", "操作", "ステップ", "ユーザーフロー", "遷移"]
      },
      {
        id: "wireframe",
        label: "画面・プロトタイプがある",
        keywords: ["ワイヤー", "プロトタイプ", "モック", "Figma", "画面案", "デザイン", "UI"]
      },
      {
        id: "edgecase",
        label: "例外・失敗時が議論済み",
        keywords: ["エラー", "例外", "失敗", "空状態", "権限なし", "キャンセル", "リトライ"]
      },
      {
        id: "accessibility",
        label: "使いやすさの基準がある",
        keywords: ["アクセシビリティ", "可用性", "分かりやすい", "負荷", "オンボーディング", "習熟", "操作性"]
      }
    ]
  },
  {
    id: "technology",
    name: "技術・データ",
    description: "実装方式、データ、非機能、運用可能性",
    contextSignals: ["セキュリティ", "データ", "AI", "運用負荷", "コスト", "技術負債", "SLO"],
    criteria: [
      {
        id: "architecture",
        label: "技術方針が明確",
        keywords: ["アーキテクチャ", "設計", "技術方針", "構成", "スタック", "実装方針", "方式"]
      },
      {
        id: "data",
        label: "データ設計が明確",
        keywords: ["データ", "DB", "テーブル", "スキーマ", "ログ", "イベント", "計測", "データモデル"]
      },
      {
        id: "nonfunctional",
        label: "非機能要件がある",
        keywords: ["性能", "可用性", "SLA", "SLO", "負荷", "レイテンシ", "セキュリティ", "監査", "権限"]
      },
      {
        id: "feasibility",
        label: "実現性・工数が見えている",
        keywords: ["工数", "見積", "実現性", "調査", "技術検証", "リードタイム", "リソース", "難易度"]
      }
    ]
  },
  {
    id: "business",
    name: "事業性・指標",
    description: "売上、原価、価格、KPI、投資対効果",
    contextSignals: ["売上", "利益", "粗利", "価格", "単価", "ARR", "コスト", "ROI"],
    criteria: [
      {
        id: "revenue",
        label: "売上・収益仮説がある",
        keywords: ["売上", "収益", "ARR", "MRR", "単価", "価格", "課金", "アップセル", "契約"]
      },
      {
        id: "cost",
        label: "コスト・原価が見えている",
        keywords: ["コスト", "原価", "人件費", "運用負荷", "サーバー費", "ライセンス", "投資", "採算"]
      },
      {
        id: "kpi",
        label: "KPIが定義済み",
        keywords: ["KPI", "指標", "CVR", "利用率", "継続率", "解約率", "NPS", "LTV", "CAC"]
      },
      {
        id: "roi",
        label: "投資対効果が議論済み",
        keywords: ["ROI", "回収", "投資対効果", "効果", "インパクト", "優先度", "費用対効果"]
      }
    ]
  },
  {
    id: "risk",
    name: "リスク・法務",
    description: "法務、セキュリティ、個人情報、品質リスク",
    contextSignals: ["法務", "リスク", "セキュリティ", "個人情報", "監査", "コンプライアンス"],
    criteria: [
      {
        id: "legal",
        label: "法務・規約観点がある",
        keywords: ["法務", "規約", "契約", "知財", "著作権", "ライセンス", "コンプライアンス", "約款"]
      },
      {
        id: "security",
        label: "セキュリティ観点がある",
        keywords: ["セキュリティ", "脆弱性", "認証", "認可", "権限", "暗号化", "監査", "SOC"]
      },
      {
        id: "privacy",
        label: "個人情報・データ保護が明確",
        keywords: ["個人情報", "プライバシー", "PII", "同意", "保存期間", "削除", "匿名化", "データ保護"]
      },
      {
        id: "qualityRisk",
        label: "品質・障害リスクが議論済み",
        keywords: ["障害", "品質", "テスト", "QA", "リグレッション", "監視", "復旧", "インシデント"]
      }
    ]
  },
  {
    id: "launch",
    name: "リリース・運用",
    description: "Go-to-market、運用、サポート、改善サイクル",
    contextSignals: ["リリース", "営業", "CS", "運用", "サポート", "導入", "短期"],
    criteria: [
      {
        id: "release",
        label: "リリース計画がある",
        keywords: ["リリース", "ローンチ", "公開", "β", "ベータ", "スケジュール", "日程", "マイルストーン"]
      },
      {
        id: "gtm",
        label: "販売・導入計画がある",
        keywords: ["営業", "販売", "GTM", "Go-to-market", "導入", "告知", "マーケ", "キャンペーン"]
      },
      {
        id: "support",
        label: "運用・サポート体制がある",
        keywords: ["運用", "サポート", "CS", "問い合わせ", "FAQ", "マニュアル", "監視", "オンコール"]
      },
      {
        id: "feedback",
        label: "改善サイクルがある",
        keywords: ["改善", "振り返り", "フィードバック", "分析", "週次", "レビュー", "計測", "学習"]
      }
    ]
  },
  {
    id: "governance",
    name: "意思決定・体制",
    description: "決裁、担当、期限、未決論点の管理",
    contextSignals: ["決裁", "責任", "経営会議", "稟議", "体制", "ガバナンス"],
    criteria: [
      {
        id: "owner",
        label: "責任者が明確",
        keywords: ["担当", "責任者", "オーナー", "owner", "PM", "PdM", "責務", "体制"]
      },
      {
        id: "deadline",
        label: "期限・次アクションが明確",
        keywords: ["期限", "期日", "次回", "アクション", "TODO", "宿題", "まで", "スケジュール"]
      },
      {
        id: "decision",
        label: "決定事項が残っている",
        keywords: ["決定事項", "決定", "合意", "承認", "方針", "決裁", "採用", "確定"]
      },
      {
        id: "openItems",
        label: "未決論点が管理されている",
        keywords: ["未決", "論点", "課題", "要確認", "保留", "リスク", "懸念", "ペンディング"]
      }
    ]
  }
];

const CONTEXT_RULES = [
  {
    label: "収益性",
    terms: ["利益", "粗利", "収益", "採算", "ARR", "MRR", "ROI", "価格"],
    categories: ["business", "strategy"]
  },
  {
    label: "既存顧客",
    terms: ["既存顧客", "LTV", "継続", "解約", "リテンション", "CS", "アップセル"],
    categories: ["customer", "launch", "business"]
  },
  {
    label: "スピード",
    terms: ["短期", "早く", "スピード", "すぐ", "MVP", "最短", "リードタイム"],
    categories: ["requirements", "launch", "governance"]
  },
  {
    label: "セキュリティ",
    terms: ["セキュリティ", "監査", "個人情報", "法務", "コンプライアンス", "権限"],
    categories: ["risk", "technology"]
  },
  {
    label: "運用負荷",
    terms: ["運用負荷", "自動化", "問い合わせ", "サポート", "コスト", "オンコール"],
    categories: ["technology", "launch", "business"]
  },
  {
    label: "顧客体験",
    terms: ["UX", "体験", "使いやす", "NPS", "満足", "オンボーディング"],
    categories: ["ux", "customer"]
  },
  {
    label: "データ活用",
    terms: ["データ", "AI", "分析", "計測", "ログ", "指標", "機械学習"],
    categories: ["technology", "business", "requirements"]
  },
  {
    label: "ガバナンス",
    terms: ["決裁", "経営会議", "稟議", "責任", "承認", "説明責任"],
    categories: ["governance", "risk", "strategy"]
  }
];

const SERVICE_BLUEPRINT_NODES = [
  { id: "customer", title: "顧客・市場", categoryId: "customer", fallback: "ターゲット未定", focus: ["ターゲット", "顧客", "ユーザー", "市場"] },
  { id: "value", title: "提供価値", categoryId: "strategy", fallback: "価値仮説未定", focus: ["目的", "価値", "課題", "差別化"] },
  { id: "core", title: "中核サービス", categoryId: "requirements", fallback: "MVP未定", focus: ["MVP", "機能", "仕様", "要件"] },
  { id: "experience", title: "UX・導線", categoryId: "ux", fallback: "体験設計未定", focus: ["導線", "画面", "操作", "プロトタイプ"] },
  { id: "data", title: "技術・データ", categoryId: "technology", fallback: "技術方針未定", focus: ["データ", "設計", "連携", "セキュリティ"] },
  { id: "business", title: "事業指標", categoryId: "business", fallback: "KPI未定", focus: ["KPI", "売上", "価格", "ROI"] },
  { id: "launch", title: "提供・運用", categoryId: "launch", fallback: "リリース未定", focus: ["リリース", "営業", "CS", "運用"] },
  { id: "risk", title: "リスク", categoryId: "risk", fallback: "確認観点未定", focus: ["法務", "リスク", "個人情報", "監査"] },
  { id: "governance", title: "体制・判断", categoryId: "governance", fallback: "責任者未定", focus: ["担当", "決定", "期限", "責任者"] }
];

const RELEASE_TERMS = ["リリース", "ローンチ", "公開", "β", "ベータ", "launch", "release"];
const ROADMAP_TERMS = [
  ...RELEASE_TERMS,
  "期限", "期日", "日程", "スケジュール", "マイルストーン", "まで", "次回", "準備", "確認", "調査", "検証", "決定"
];

const ROADMAP_FLOW_STAGES = [
  {
    id: "definition",
    title: "要件・判断",
    caption: "何を作るかを固める",
    categoryIds: ["requirements", "governance", "strategy"],
    milestoneTypes: ["decision", "action"],
    blocks: "実装・検証"
  },
  {
    id: "validation",
    title: "検証・設計",
    caption: "技術/顧客の不確実性を落とす",
    categoryIds: ["technology", "customer"],
    milestoneTypes: ["validation"],
    blocks: "開発着手"
  },
  {
    id: "risk",
    title: "リスク確認",
    caption: "法務・セキュリティ・品質",
    categoryIds: ["risk"],
    milestoneTypes: ["risk"],
    blocks: "β公開判断"
  },
  {
    id: "launch",
    title: "提供準備",
    caption: "営業/CS/運用をそろえる",
    categoryIds: ["launch", "business"],
    milestoneTypes: ["milestone"],
    blocks: "リリース"
  },
  {
    id: "release",
    title: "リリース",
    caption: "公開・初期運用",
    categoryIds: ["launch", "governance"],
    milestoneTypes: ["release"],
    blocks: "顧客提供"
  }
];

const state = loadState();
let activeHotMockScreen = "overview";
let activeArrivalChoice = "food";
let currentHotMockModel = null;

const elements = {
  fileInput: document.getElementById("fileInput"),
  dropzone: document.getElementById("dropzone"),
  overviewPanel: document.getElementById("overviewPanel"),
  phoneAccess: document.getElementById("phoneAccess"),
  phoneAccessLinks: document.getElementById("phoneAccessLinks"),
  minuteTitle: document.getElementById("minuteTitle"),
  minuteText: document.getElementById("minuteText"),
  addTextButton: document.getElementById("addTextButton"),
  contextText: document.getElementById("contextText"),
  saveContextButton: document.getElementById("saveContextButton"),
  contextChips: document.getElementById("contextChips"),
  sampleButton: document.getElementById("sampleButton"),
  resetButton: document.getElementById("resetButton"),
  overallScore: document.getElementById("overallScore"),
  overallMeter: document.getElementById("overallMeter"),
  minutesCount: document.getElementById("minutesCount"),
  latestDate: document.getElementById("latestDate"),
  missingCount: document.getElementById("missingCount"),
  highPriorityCount: document.getElementById("highPriorityCount"),
  decisionCount: document.getElementById("decisionCount"),
  maturitySpectrum: document.getElementById("maturitySpectrum"),
  spectrumScore: document.getElementById("spectrumScore"),
  spectrumTier: document.getElementById("spectrumTier"),
  weaknessGrid: document.getElementById("weaknessGrid"),
  serviceBlueprint: document.getElementById("serviceBlueprint"),
  serviceSummary: document.getElementById("serviceSummary"),
  hotMockSummary: document.getElementById("hotMockSummary"),
  hotMockNav: document.getElementById("hotMockNav"),
  hotMockStage: document.getElementById("hotMockStage"),
  hotMockProductName: document.getElementById("hotMockProductName"),
  roadmapSummary: document.getElementById("roadmapSummary"),
  releaseTarget: document.getElementById("releaseTarget"),
  daysToRelease: document.getElementById("daysToRelease"),
  roadmapProgress: document.getElementById("roadmapProgress"),
  roadmapProgressMeter: document.getElementById("roadmapProgressMeter"),
  roadmapFlow: document.getElementById("roadmapFlow"),
  roadmapTimeline: document.getElementById("roadmapTimeline"),
  categoryGrid: document.getElementById("categoryGrid"),
  categoryTableWrap: document.getElementById("categoryTableWrap"),
  categoryTableBody: document.getElementById("categoryTableBody"),
  trendChart: document.getElementById("trendChart"),
  issueList: document.getElementById("issueList"),
  minutesList: document.getElementById("minutesList"),
  historyCount: document.getElementById("historyCount"),
  emptyStateTemplate: document.getElementById("emptyStateTemplate")
};

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { context: "", minutes: [] };
    }
    const parsed = JSON.parse(stored);
    return {
      context: typeof parsed.context === "string" ? parsed.context : "",
      minutes: Array.isArray(parsed.minutes) ? parsed.minutes : []
    };
  } catch {
    return { context: "", minutes: [] };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function normalizeText(value) {
  return String(value || "")
    .replace(/[Ａ-Ｚａ-ｚ０-９]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
    .toLowerCase();
}

function includesAny(text, terms) {
  const normalized = normalizeText(text);
  return terms.some((term) => normalized.includes(normalizeText(term)));
}

function getSentences(text) {
  return String(text || "")
    .replace(/\r/g, "\n")
    .split(/[\n。；;]+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getScoreTier(score) {
  const numericScore = Number.isFinite(score) ? score : 0;
  return SCORE_TIERS.find((tier) => numericScore >= tier.min) || SCORE_TIERS[SCORE_TIERS.length - 1];
}

function setTierClass(element, score) {
  SCORE_TIERS.forEach((tier) => element.classList.remove(tier.className));
  element.classList.add(getScoreTier(score).className);
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "日付不明";
  }
  return new Intl.DateTimeFormat("ja-JP", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function formatCalendarDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "未定";
  }
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

function getLocalToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function getDaysBetween(from, to) {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const end = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.ceil((end - start) / 86400000);
}

function formatDaysUntil(date) {
  if (!date) return "-";
  const days = getDaysBetween(getLocalToday(), date);
  if (days === 0) return "今日";
  if (days > 0) return `${days}日`;
  return `${Math.abs(days)}日超過`;
}

function deriveContext(context) {
  const matched = CONTEXT_RULES.filter((rule) => includesAny(context, rule.terms));
  const categoryWeights = Object.fromEntries(CATEGORIES.map((category) => [category.id, 1]));

  matched.forEach((rule) => {
    rule.categories.forEach((categoryId) => {
      categoryWeights[categoryId] = clamp((categoryWeights[categoryId] || 1) + 0.18, 1, 1.72);
    });
  });

  CATEGORIES.forEach((category) => {
    if (includesAny(context, category.contextSignals)) {
      categoryWeights[category.id] = clamp((categoryWeights[category.id] || 1) + 0.1, 1, 1.72);
    }
  });

  return {
    matched,
    categoryWeights,
    priorityCategoryIds: CATEGORIES.filter((category) => categoryWeights[category.id] > 1.05).map((category) => category.id)
  };
}

function collectCorpus(minutes) {
  const allText = minutes.map((minute) => minute.content).join("\n");
  const sentences = [];

  minutes.forEach((minute) => {
    getSentences(minute.content).forEach((line) => {
      sentences.push({
        minuteId: minute.id,
        minuteTitle: minute.title,
        text: line
      });
    });
  });

  return { allText, sentences };
}

function scoreCriterion(criterion, corpus) {
  const matchedSentences = corpus.sentences.filter((sentence) => includesAny(sentence.text, criterion.keywords));
  const fullMention = includesAny(corpus.allText, criterion.keywords);

  if (!fullMention && matchedSentences.length === 0) {
    return {
      ...criterion,
      score: 0,
      state: "missing",
      evidence: [],
      hasDecision: false,
      hasOwner: false,
      hasMetric: false,
      hasOpenItem: false
    };
  }

  const evidencePool = matchedSentences.length
    ? matchedSentences
    : [{ minuteId: "", minuteTitle: "全体", text: criterion.label }];

  const evidenceText = evidencePool.map((item) => item.text).join("\n");
  const hasDecision = includesAny(evidenceText, DECISION_TERMS) || hasNearbyTerm(corpus.allText, criterion.keywords, DECISION_TERMS);
  const hasOwner = includesAny(evidenceText, OWNER_TERMS);
  const hasMetric = includesAny(evidenceText, METRIC_TERMS) || /\d/.test(evidenceText);
  const hasOpenItem = includesAny(evidenceText, OPEN_TERMS);

  let score = 0.43;
  if (hasDecision) score += 0.27;
  if (hasOwner) score += 0.12;
  if (hasMetric) score += 0.1;
  if (matchedSentences.length >= 2) score += 0.08;
  if (hasOpenItem && !hasDecision) score -= 0.12;

  const normalizedScore = clamp(score, 0.18, 1);
  const stateName = normalizedScore >= 0.72 ? "decided" : "partial";

  return {
    ...criterion,
    score: normalizedScore,
    state: stateName,
    evidence: evidencePool.slice(0, 2).map(formatEvidence),
    hasDecision,
    hasOwner,
    hasMetric,
    hasOpenItem
  };
}

function hasNearbyTerm(text, keywordTerms, signalTerms) {
  const normalized = normalizeText(text);
  return keywordTerms.some((keyword) => {
    const key = normalizeText(keyword);
    let index = normalized.indexOf(key);
    while (index !== -1) {
      const windowText = normalized.slice(Math.max(0, index - 90), index + key.length + 90);
      if (signalTerms.some((term) => windowText.includes(normalizeText(term)))) {
        return true;
      }
      index = normalized.indexOf(key, index + key.length);
    }
    return false;
  });
}

function formatEvidence(item) {
  const text = item.text.length > 96 ? `${item.text.slice(0, 96)}...` : item.text;
  return `【${item.minuteTitle}】${text}`;
}

function analyze(minutes, context) {
  const contextProfile = deriveContext(context);
  const corpus = collectCorpus(minutes);

  const categories = CATEGORIES.map((category) => {
    const criteria = category.criteria.map((criterion) => scoreCriterion(criterion, corpus));
    const rawScore = criteria.reduce((sum, criterion) => sum + criterion.score, 0) / criteria.length;
    const score = Math.round(rawScore * 100);
    const missing = criteria.filter((criterion) => criterion.state === "missing");
    const partial = criteria.filter((criterion) => criterion.state === "partial");
    const decided = criteria.filter((criterion) => criterion.state === "decided");
    const priority = contextProfile.priorityCategoryIds.includes(category.id);
    const status = getCategoryStatus(score, decided.length / criteria.length);
    const evidence = criteria.flatMap((criterion) => criterion.evidence).slice(0, 3);

    return {
      ...category,
      score,
      priority,
      status,
      weight: contextProfile.categoryWeights[category.id] || 1,
      criteria,
      missing,
      partial,
      decided,
      evidence
    };
  });

  const weightedTotal = categories.reduce((sum, category) => sum + category.score * category.weight, 0);
  const weightTotal = categories.reduce((sum, category) => sum + category.weight, 0);
  const overall = categories.length ? Math.round(weightedTotal / weightTotal) : 0;
  const openItems = extractOpenItems(corpus.sentences);
  const roadmap = buildRoadmap(corpus.sentences, categories);
  const issues = buildIssues(categories, openItems);
  const missingCount = categories.reduce((sum, category) => sum + category.missing.length, 0);
  const highPriorityCount = categories
    .filter((category) => category.priority)
    .reduce((sum, category) => sum + category.missing.length, 0);

  return {
    contextProfile,
    categories,
    overall,
    roadmap,
    openItems,
    issues,
    missingCount,
    highPriorityCount,
    decisionCount: openItems.length + categories.reduce((sum, category) => sum + category.partial.length, 0)
  };
}

function getCategoryStatus(score, decisionRatio) {
  const tier = getScoreTier(score);
  if (score >= 70 && decisionRatio >= 0.5) {
    return { label: "概ね明確", tone: tier.tone };
  }
  return { label: tier.status, tone: tier.tone };
}

function extractOpenItems(sentences) {
  const seen = new Set();
  return sentences
    .filter((sentence) => includesAny(sentence.text, OPEN_TERMS))
    .map((sentence) => ({
      title: sentence.minuteTitle,
      text: sentence.text.length > 120 ? `${sentence.text.slice(0, 120)}...` : sentence.text
    }))
    .filter((item) => {
      const key = `${item.title}:${item.text}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 10);
}

function buildIssues(categories, openItems) {
  const issues = [];

  categories.forEach((category) => {
    category.missing.forEach((criterion) => {
      issues.push({
        rank: category.priority ? 1 : 2,
        category: category.name,
        title: `${criterion.label}が未議論`,
        detail: category.priority
          ? "経営コンテキスト上の重点カテゴリです。次回議題に入れる優先度が高いです。"
          : "完成度を上げるには、議論の有無が分かる記録が必要です。"
      });
    });

    category.partial.forEach((criterion) => {
      const gaps = [];
      if (!criterion.hasDecision) gaps.push("決定");
      if (!criterion.hasOwner) gaps.push("担当");
      if (!criterion.hasMetric) gaps.push("数値");
      issues.push({
        rank: category.priority ? 2 : 3,
        category: category.name,
        title: `${criterion.label}は詰めが必要`,
        detail: gaps.length ? `${gaps.join("・")}の記録が不足しています。` : "論点は出ていますが、確定度がまだ低いです。"
      });
    });
  });

  openItems.forEach((item) => {
    issues.push({
      rank: 2,
      category: item.title,
      title: "保留・要確認の記録",
      detail: item.text
    });
  });

  return issues
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 12);
}

function buildTrend(minutes, context) {
  return minutes.map((minute, index) => ({
    title: minute.title,
    date: minute.createdAt,
    score: analyze(minutes.slice(0, index + 1), context).overall
  }));
}

function buildRoadmap(sentences, categories) {
  const milestones = extractMilestones(sentences);
  const releaseTarget = findReleaseTarget(milestones);
  const flow = buildRoadmapFlow(categories, milestones, releaseTarget);
  const progress = calculateRoadmapProgress(categories, milestones);

  return {
    milestones,
    releaseTarget,
    flow,
    daysToRelease: releaseTarget ? getDaysBetween(getLocalToday(), releaseTarget.date) : null,
    progress
  };
}

function buildRoadmapFlow(categories, milestones, releaseTarget) {
  const categoryById = new Map(categories.map((category) => [category.id, category]));

  return ROADMAP_FLOW_STAGES.map((stage) => {
    const stageCategories = stage.categoryIds.map((id) => categoryById.get(id)).filter(Boolean);
    const relatedMilestones = milestones.filter((milestone) => stage.milestoneTypes.includes(milestone.type));
    const score = stageCategories.length
      ? Math.round(stageCategories.reduce((sum, category) => sum + category.score, 0) / stageCategories.length)
      : 0;
    const blockers = buildStageBlockers(stage, stageCategories, relatedMilestones, releaseTarget);
    const schedule = buildStageSchedule(stage, blockers, relatedMilestones, releaseTarget);

    return {
      ...stage,
      score,
      tier: getScoreTier(score),
      schedule,
      blockers,
      relatedMilestones,
      blocked: blockers.some((blocker) => blocker.level !== "clear")
    };
  });
}

function buildStageSchedule(stage, blockers, milestones, releaseTarget) {
  const today = getLocalToday();
  const milestone = milestones.find((item) => item.date >= today) || milestones[0] || null;
  const dueDate = milestone?.date || inferStageDueDate(stage, releaseTarget);
  const blocker = blockers.find((item) => item.level !== "clear");
  const action = blocker
    ? blocker.title
    : milestone
      ? milestone.detail
      : stage.caption;

  return {
    dueDate,
    label: dueDate ? formatCalendarDate(dueDate) : "未定",
    basis: milestone ? "議事録日程" : releaseTarget ? "リリース逆算" : "日程未定",
    action: action.length > 58 ? `${action.slice(0, 58)}...` : action
  };
}

function inferStageDueDate(stage, releaseTarget) {
  if (!releaseTarget) return null;
  const offsetDays = {
    definition: 35,
    validation: 28,
    risk: 21,
    launch: 7,
    release: 0
  };
  const offset = offsetDays[stage.id] ?? 0;
  const date = new Date(releaseTarget.date);
  date.setDate(date.getDate() - offset);
  return date;
}

function buildStageBlockers(stage, categories, milestones, releaseTarget) {
  const blockers = [];
  const today = getLocalToday();

  categories.forEach((category) => {
    category.missing.slice(0, 2).forEach((criterion) => {
      blockers.push({
        level: "critical",
        title: criterion.label,
        detail: `${category.name}が未議論`
      });
    });
    category.partial.slice(0, 1).forEach((criterion) => {
      blockers.push({
        level: "warning",
        title: criterion.label,
        detail: `${category.name}の決定・担当・数値が不足`
      });
    });
  });

  milestones.forEach((milestone) => {
    if (milestone.status.key === "overdue") {
      blockers.push({
        level: "critical",
        title: `${milestone.title}が期限超過`,
        detail: formatCalendarDate(milestone.date)
      });
    } else if (milestone.status.key === "warning") {
      blockers.push({
        level: "warning",
        title: `${milestone.title}が直近`,
        detail: `${formatDaysUntil(milestone.date)}まで`
      });
    }
  });

  if (stage.id === "release" && !releaseTarget) {
    blockers.push({
      level: "critical",
      title: "リリース日が未定",
      detail: "公開日がないため逆算できません"
    });
  }

  if (stage.id !== "release" && releaseTarget) {
    const daysToRelease = getDaysBetween(today, releaseTarget.date);
    if (daysToRelease <= 14 && blockers.length) {
      blockers.unshift({
        level: "critical",
        title: "リリース直前の未解決",
        detail: `残り${Math.max(0, daysToRelease)}日で後続が詰まります`
      });
    }
  }

  if (!blockers.length) {
    blockers.push({
      level: "clear",
      title: "大きな詰まりなし",
      detail: milestones[0] ? `${formatCalendarDate(milestones[0].date)}に次の節目` : "議事録上は通過可能"
    });
  }

  return blockers.slice(0, 3);
}

function extractMilestones(sentences) {
  const today = getLocalToday();
  const seen = new Set();
  const milestones = [];

  sentences.forEach((sentence) => {
    if (!includesAny(sentence.text, ROADMAP_TERMS)) return;

    extractDateMentions(sentence.text).forEach((dateInfo) => {
      const type = classifyMilestone(sentence.text);
      const days = getDaysBetween(today, dateInfo.date);
      const status = getMilestoneStatus(days, sentence.text);
      const key = `${dateInfo.date.toISOString().slice(0, 10)}:${type.title}:${sentence.text.slice(0, 60)}`;
      if (seen.has(key)) return;
      seen.add(key);

      milestones.push({
        ...type,
        date: dateInfo.date,
        precision: dateInfo.precision,
        days,
        status,
        source: sentence.minuteTitle,
        detail: compactMilestoneText(sentence.text)
      });
    });
  });

  return milestones
    .sort((a, b) => a.date - b.date)
    .slice(0, 9);
}

function extractDateMentions(text) {
  const mentions = [];
  const today = getLocalToday();
  const normalized = String(text || "");
  const datePattern = /(?:(20\d{2})[\/\-年])?(\d{1,2})[\/月\-](?:(\d{1,2})日?|(末|上旬|中旬|下旬))?/g;
  let match = datePattern.exec(normalized);

  while (match) {
    const yearText = match[1];
    const month = Number(match[2]);
    const dayText = match[3];
    const suffix = match[4];

    if (month >= 1 && month <= 12) {
      const explicitYear = yearText ? Number(yearText) : null;
      const day = inferDay(month, dayText, suffix, explicitYear || today.getFullYear());
      const year = explicitYear || inferYear(month, day, today);
      mentions.push({
        date: new Date(year, month - 1, day),
        precision: suffix || (dayText ? "day" : "month")
      });
    }

    match = datePattern.exec(normalized);
  }

  return mentions;
}

function inferDay(month, dayText, suffix, year) {
  if (dayText) return clamp(Number(dayText), 1, 31);
  if (suffix === "末") return new Date(year, month, 0).getDate();
  if (suffix === "上旬") return 5;
  if (suffix === "中旬") return 15;
  if (suffix === "下旬") return 25;
  return 1;
}

function inferYear(month, day, today) {
  const candidate = new Date(today.getFullYear(), month - 1, day);
  const days = getDaysBetween(candidate, today);
  return days > 210 ? today.getFullYear() + 1 : today.getFullYear();
}

function classifyMilestone(text) {
  if (includesAny(text, RELEASE_TERMS)) {
    return { type: "release", title: "リリース/公開" };
  }
  if (includesAny(text, ["法務", "セキュリティ", "個人情報", "監査", "規約"])) {
    return { type: "risk", title: "リスク確認" };
  }
  if (includesAny(text, ["調査", "検証", "PoC", "確認"])) {
    return { type: "validation", title: "検証・確認" };
  }
  if (includesAny(text, DECISION_TERMS)) {
    return { type: "decision", title: "意思決定" };
  }
  if (includesAny(text, OWNER_TERMS)) {
    return { type: "action", title: "担当アクション" };
  }
  return { type: "milestone", title: "マイルストーン" };
}

function getMilestoneStatus(days, text) {
  const doneLike = includesAny(text, DECISION_TERMS) && !includesAny(text, OPEN_TERMS);
  if (days < 0) {
    return doneLike ? { key: "done", label: "完了扱い" } : { key: "overdue", label: "期限超過" };
  }
  if (days <= 10) {
    return { key: "warning", label: "直近" };
  }
  return { key: "upcoming", label: "予定" };
}

function findReleaseTarget(milestones) {
  const releaseMilestones = milestones.filter((milestone) => milestone.type === "release");
  if (!releaseMilestones.length) return null;
  const today = getLocalToday();
  const futureRelease = releaseMilestones.find((milestone) => milestone.date >= today);
  return futureRelease || releaseMilestones[releaseMilestones.length - 1];
}

function calculateRoadmapProgress(categories, milestones) {
  const categoryById = new Map(categories.map((category) => [category.id, category.score]));
  const weights = [
    ["requirements", 0.2],
    ["technology", 0.18],
    ["risk", 0.18],
    ["launch", 0.22],
    ["governance", 0.14],
    ["business", 0.08]
  ];
  const readiness = Math.round(
    weights.reduce((sum, [categoryId, weight]) => sum + (categoryById.get(categoryId) || 0) * weight, 0)
  );
  if (!milestones.length) return readiness;

  const doneCount = milestones.filter((milestone) => milestone.status.key === "done").length;
  const milestoneProgress = Math.round(doneCount / milestones.length * 100);
  return Math.round(readiness * 0.76 + milestoneProgress * 0.24);
}

function compactMilestoneText(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .replace(/^(決定事項|課題|目的|未定)[:：]\s*/, "")
    .slice(0, 110);
}

function render() {
  elements.contextText.value = state.context;
  const result = analyze(state.minutes, state.context);
  const trend = buildTrend(state.minutes, state.context);

  renderContext(result.contextProfile);
  renderMetrics(result, trend);
  renderMaturityMap(result);
  renderServiceBlueprint(result);
  renderHotMock(result);
  renderRoadmap(result.roadmap);
  renderCategories(result.categories);
  renderTrend(trend);
  renderIssues(result.issues);
  renderMinutes(trend);
}

function renderContext(contextProfile) {
  elements.contextChips.replaceChildren();
  const chips = contextProfile.matched.length
    ? contextProfile.matched.map((rule) => ({ label: rule.label, strong: true }))
    : [{ label: "標準基準", strong: false }];

  chips.forEach((chipData) => {
    const chip = document.createElement("span");
    chip.className = chipData.strong ? "chip strong" : "chip";
    chip.textContent = chipData.label;
    elements.contextChips.append(chip);
  });
}

function renderMetrics(result, trend) {
  elements.overallScore.textContent = `${result.overall}%`;
  elements.overallMeter.style.width = `${result.overall}%`;
  setTierClass(elements.overallMeter, result.overall);
  elements.minutesCount.textContent = String(state.minutes.length);
  elements.latestDate.textContent = state.minutes.length ? formatDate(state.minutes[state.minutes.length - 1].createdAt) : "未追加";
  elements.missingCount.textContent = String(result.missingCount);
  elements.highPriorityCount.textContent = `重点 ${result.highPriorityCount}`;
  elements.decisionCount.textContent = String(result.decisionCount);

  if (trend.length) {
    const lastScore = trend[trend.length - 1].score;
    elements.overallMeter.style.width = `${lastScore}%`;
    setTierClass(elements.overallMeter, lastScore);
  }
}

function renderMaturityMap(result) {
  const tier = getScoreTier(result.overall);
  elements.spectrumScore.textContent = `総合 ${result.overall}%`;
  elements.spectrumTier.textContent = state.minutes.length ? tier.label : "未評価";
  renderMaturitySpectrum(result.categories);
  elements.maturitySpectrum.setAttribute(
    "aria-label",
    `総合完成度 ${result.overall}%。${result.categories.map((category) => `${category.name} ${category.score}%`).join("、")}`
  );

  elements.weaknessGrid.replaceChildren();
  result.categories
    .slice()
    .sort((a, b) => a.score - b.score)
    .slice(0, 4)
    .forEach((category) => {
      elements.weaknessGrid.append(createWeaknessItem(category));
    });
}

function renderMaturitySpectrum(categories) {
  elements.maturitySpectrum.replaceChildren();
  const source = categories.length ? categories : CATEGORIES.map((category) => ({ ...category, score: 0 }));

  source.forEach((category) => {
    const row = document.createElement("div");
    row.className = "spectrum-row";

    const label = document.createElement("span");
    label.textContent = shortenSpectrumLabel(category.name);

    const track = document.createElement("div");
    track.className = "spectrum-track";
    const dot = document.createElement("i");
    dot.className = `spectrum-dot ${getScoreTier(category.score).className}`;
    dot.style.left = `${clamp(category.score, 0, 100)}%`;
    track.append(dot);

    const score = document.createElement("strong");
    score.textContent = `${category.score}%`;

    row.append(label, track, score);
    elements.maturitySpectrum.append(row);
  });
}

function shortenSpectrumLabel(label) {
  return label.replace("意思決定", "判断").replace("リリース", "提供").slice(0, 6);
}

function createWeaknessItem(category) {
  const tier = getScoreTier(category.score);
  const item = document.createElement("article");
  item.className = "weakness-item";

  const head = document.createElement("div");
  head.className = "weakness-head";

  const name = document.createElement("div");
  name.className = "weakness-name";
  const swatch = document.createElement("i");
  swatch.className = `weakness-swatch ${tier.className}`;
  const label = document.createElement("span");
  label.textContent = category.name;
  name.append(swatch, label);

  const score = document.createElement("span");
  score.className = "weakness-score";
  score.textContent = `${category.score}%`;
  head.append(name, score);

  const bar = document.createElement("div");
  bar.className = "weakness-bar";
  const fill = document.createElement("i");
  fill.className = tier.className;
  fill.style.width = `${category.score}%`;
  bar.append(fill);

  item.append(head, bar);
  return item;
}

function renderServiceBlueprint(result) {
  const categoryById = new Map(result.categories.map((category) => [category.id, category]));
  const assembledCount = SERVICE_BLUEPRINT_NODES.filter((node) => (categoryById.get(node.categoryId)?.score || 0) >= 30).length;

  elements.serviceSummary.textContent = state.minutes.length
    ? `${assembledCount}/${SERVICE_BLUEPRINT_NODES.length}領域が可視化`
    : "未評価";
  elements.serviceBlueprint.replaceChildren();

  SERVICE_BLUEPRINT_NODES.forEach((node) => {
    const category = categoryById.get(node.categoryId);
    elements.serviceBlueprint.append(createServiceNode(node, category));
  });
}

function createServiceNode(node, category) {
  const score = category?.score || 0;
  const tier = getScoreTier(score);
  const item = document.createElement("article");
  item.className = `service-node ${node.id === "core" ? "core" : ""} ${tier.className}`;
  item.dataset.node = node.id;

  const header = document.createElement("header");
  const title = document.createElement("h3");
  title.textContent = node.title;
  const chip = document.createElement("span");
  chip.className = "score-chip";
  chip.textContent = `${score}%`;
  header.append(title, chip);

  const primary = document.createElement("strong");
  primary.textContent = summarizeServiceNode(node, category);

  const detail = document.createElement("p");
  if (!category || !state.minutes.length) {
    detail.textContent = "議事録を追加すると、ここに構成要素が反映されます。";
  } else if (score < 30) {
    detail.textContent = `まだ弱い領域です。${category.missing.slice(0, 2).map((criterion) => criterion.label).join("、") || "論点"}を議題化してください。`;
  } else {
    detail.textContent = `${category.status.label}。未議論 ${category.missing.length} / 要詰め ${category.partial.length}`;
  }

  item.append(header, primary, detail);
  return item;
}

function summarizeServiceNode(node, category) {
  if (!category || !state.minutes.length) {
    return node.fallback;
  }

  const visibleCriteria = category.criteria.filter((criterion) => criterion.state !== "missing");
  const focused = visibleCriteria.find((criterion) => includesAny(`${criterion.label}\n${criterion.evidence.join("\n")}`, node.focus));
  const chosen = focused || visibleCriteria[0];

  if (!chosen) {
    return node.fallback;
  }

  if (chosen.evidence.length) {
    return cleanEvidenceText(chosen.evidence[0]);
  }

  return `${chosen.label}まで議論あり`;
}

function cleanEvidenceText(text) {
  return String(text || "")
    .replace(/^【[^】]+】/, "")
    .replace(/\s+/g, " ")
    .slice(0, 76);
}

function renderHotMock(result) {
  currentHotMockModel = buildHotMockModel(result);
  const model = currentHotMockModel;

  elements.hotMockSummary.textContent = state.minutes.length ? `${model.screens.length}画面の簡易モック` : "未評価";
  elements.hotMockProductName.textContent = model.productName;
  elements.hotMockNav.replaceChildren();
  elements.hotMockStage.replaceChildren();

  if (!state.minutes.length) {
    const empty = makeElement("div", "mock-empty");
    const text = makeElement("p", "", "議事録を追加すると、ここにクリックできる画面イメージが生成されます。");
    empty.append(text);
    elements.hotMockStage.append(empty);
    return;
  }

  if (!model.screens.some((screen) => screen.id === activeHotMockScreen)) {
    activeHotMockScreen = model.screens[0].id;
  }

  model.screens.forEach((screen) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.screen = screen.id;
    button.className = screen.id === activeHotMockScreen ? "active" : "";
    const title = makeElement("strong", "", screen.title);
    const description = makeElement("span", "", screen.description);
    button.append(title, description);
    elements.hotMockNav.append(button);
  });

  renderHotMockStage(model);
}

function buildHotMockModel(result) {
  const categoryById = new Map(result.categories.map((category) => [category.id, category]));
  const combinedMinutes = state.minutes.map((minute) => `${minute.title}\n${minute.content}`).join("\n");
  if (isNavigationAssistProject(combinedMinutes)) {
    return buildNavigationAssistMockModel(result, categoryById);
  }

  const customer = summarizeServiceNodeForCategory("customer", categoryById, "ターゲット顧客を議論中");
  const value = summarizeServiceNodeForCategory("strategy", categoryById, "提供価値を議論中");
  const core = summarizeServiceNodeForCategory("requirements", categoryById, "主要機能を議論中");
  const kpi = summarizeServiceNodeForCategory("business", categoryById, "KPIを議論中");
  const operation = summarizeServiceNodeForCategory("launch", categoryById, "運用準備を議論中");
  const risk = summarizeServiceNodeForCategory("risk", categoryById, "確認観点を議論中");
  const owner = summarizeServiceNodeForCategory("governance", categoryById, "担当・期限を議論中");
  const productName = deriveHotMockProductName(core);

  return {
    productName,
    customer,
    value,
    core,
    kpi,
    operation,
    risk,
    owner,
    issues: result.issues.slice(0, 4),
    screens: [
      { id: "overview", title: "トップ画面", description: "価値と進捗を確認" },
      { id: "action", title: "主要操作", description: "中核機能を試す" },
      { id: "result", title: "完了・運用", description: "結果と次アクション" }
    ]
  };
}

function isNavigationAssistProject(text) {
  return includesAny(text, ["googlemap", "google map", "ナビ", "移動アシスト", "タブレット"])
    && includesAny(text, ["食べ物", "イベント", "休憩", "カフェ", "移動手段"]);
}

function buildNavigationAssistMockModel(result, categoryById) {
  return {
    variant: "navigation-assist",
    productName: "DayRoute Assist",
    customer: summarizeServiceNodeForCategory("customer", categoryById, "外回り・出張・観光で複数地点を回るタブレット利用者"),
    value: "1日のタスク、移動、到着後の選択肢、金額を1画面で判断できる",
    core: "時間・要件・予算をもとに、GoogleMap風ルートと移動手段を提示する",
    kpi: "初回タスク入力完了率、到着後カードクリック率、予算表示の理解度",
    risk: summarizeServiceNodeForCategory("risk", categoryById, "位置情報、予定、訪問先、金額の扱いは販売版で要保護"),
    owner: summarizeServiceNodeForCategory("governance", categoryById, "Webホットモックを5/23、タブレット実機確認を5/25まで"),
    issues: result.issues.slice(0, 4),
    dayBudget: 8000,
    transportTotal: 860,
    optionTotal: 2650,
    tasks: [
      {
        time: "10:00",
        title: "顧客訪問",
        place: "丸の内オフィス",
        requirement: "30分前到着 / 資料確認 / 駐車場",
        transport: "車 32分",
        cost: 640,
        status: "warn"
      },
      {
        time: "12:30",
        title: "昼食",
        place: "日本橋ランチ候補",
        requirement: "1,500円以内 / 待ち15分以内",
        transport: "徒歩 8分",
        cost: 0,
        status: "good"
      },
      {
        time: "14:00",
        title: "展示会参加",
        place: "東京国際フォーラム",
        requirement: "入場料 / 滞在90分 / 混雑回避",
        transport: "電車 18分",
        cost: 220,
        status: "good"
      },
      {
        time: "16:30",
        title: "休憩・メール確認",
        place: "電源カフェ",
        requirement: "電源 / Wi-Fi / 静か",
        transport: "徒歩 6分",
        cost: 0,
        status: "good"
      }
    ],
    routeSegments: [
      { label: "現在地 → 顧客訪問", method: "車", duration: "32分", cost: 640, note: "30分前到着に合わせて出発" },
      { label: "顧客訪問 → 昼食", method: "徒歩", duration: "8分", cost: 0, note: "予算内の候補へ誘導" },
      { label: "昼食 → 展示会", method: "電車", duration: "18分", cost: 220, note: "開始15分前に到着" }
    ],
    choices: [
      {
        id: "food",
        label: "食べ物",
        title: "ランチ定食",
        detail: "徒歩4分 / 待ち10分 / 予算内",
        cost: 1200,
        match: "要件一致 86%"
      },
      {
        id: "event",
        label: "イベント",
        title: "地域展示会",
        detail: "徒歩7分 / 所要45分 / 混雑少なめ",
        cost: 800,
        match: "要件一致 78%"
      },
      {
        id: "rest",
        label: "休憩",
        title: "電源カフェ",
        detail: "徒歩3分 / Wi-Fiあり / 静か",
        cost: 650,
        match: "要件一致 91%"
      }
    ],
    screens: [
      { id: "plan", title: "朝の計画", description: "時間・場所・要件を入力" },
      { id: "route", title: "移動アシスト", description: "地図と移動手段を確認" },
      { id: "arrival", title: "到着後3択", description: "食べ物/イベント/休憩" },
      { id: "budget", title: "費用確認", description: "合計金額と残予算" }
    ]
  };
}

function summarizeServiceNodeForCategory(categoryId, categoryById, fallback) {
  const node = SERVICE_BLUEPRINT_NODES.find((item) => item.categoryId === categoryId);
  return summarizeServiceNode(node || { fallback, focus: [] }, categoryById.get(categoryId)) || fallback;
}

function deriveHotMockProductName(core) {
  const latestTitle = state.minutes[state.minutes.length - 1]?.title || "";
  const cleanedTitle = latestTitle
    .replace(/(要件定義|議事録|リリース準備|MTG|ミーティング)/gi, "")
    .trim();
  if (cleanedTitle) return cleanedTitle;
  const compactCore = String(core || "").replace(/[。,.、].*$/, "").slice(0, 18);
  return compactCore || "Product Mock";
}

function renderHotMockStage(model) {
  elements.hotMockStage.replaceChildren();
  elements.hotMockNav.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.screen === activeHotMockScreen);
  });

  if (model.variant === "navigation-assist") {
    elements.hotMockStage.append(createNavigationAssistScreen(model, activeHotMockScreen));
    return;
  }

  if (activeHotMockScreen === "action") {
    elements.hotMockStage.append(createMockActionScreen(model));
    return;
  }
  if (activeHotMockScreen === "result") {
    elements.hotMockStage.append(createMockResultScreen(model));
    return;
  }
  elements.hotMockStage.append(createMockOverviewScreen(model));
}

function createNavigationAssistScreen(model, screenId) {
  if (screenId === "route") return createNavigationRouteScreen(model);
  if (screenId === "arrival") return createNavigationArrivalScreen(model);
  if (screenId === "budget") return createNavigationBudgetScreen(model);
  return createNavigationPlanScreen(model);
}

function createNavigationPlanScreen(model) {
  const screen = makeElement("div", "mock-screen nav-assist-mock");
  const main = makeElement("div", "nav-plan-grid");

  const planner = makeElement("section", "tablet-panel");
  planner.append(
    createNavigationSectionHead("今日のタスク入力", "時刻・場所・要件・予算を朝にまとめる"),
    createNavigationTaskTimeline(model)
  );

  const side = makeElement("aside", "tablet-panel");
  side.append(
    createNavigationSectionHead("入力プレビュー", "ホットモックで操作する主要項目"),
    createNavigationField("出発条件", "9:15出発 / 顧客訪問へ30分前到着"),
    createNavigationField("移動手段", "車・徒歩・電車・タクシーを候補表示"),
    createNavigationField("到着後", "食べ物 / イベント / 休憩を比較"),
    createNavigationCostStrip(model, "compact")
  );

  main.append(planner, side);
  screen.append(
    createNavigationHero("朝の計画", "1日の予定を時間・要件・予算で登録し、移動と到着後の行動まで一気通貫で見る。", "移動アシストへ", "route"),
    main
  );
  return screen;
}

function createNavigationRouteScreen(model) {
  const screen = makeElement("div", "mock-screen nav-assist-mock");
  const routeLayout = makeElement("div", "nav-route-grid");
  routeLayout.append(createNavigationMap(model), createNavigationRouteCards(model));
  screen.append(
    createNavigationHero("移動アシスト", "GoogleMap風のルート上で、次の目的地・移動手段・所要時間・費用を確認する。", "到着しました", "arrival"),
    createNavigationCostStrip(model),
    routeLayout
  );
  return screen;
}

function createNavigationArrivalScreen(model) {
  const screen = makeElement("div", "mock-screen nav-assist-mock");
  const selected = model.choices.find((choice) => choice.id === activeArrivalChoice) || model.choices[0];
  activeArrivalChoice = selected.id;

  const detail = makeElement("section", "tablet-panel arrival-detail");
  detail.append(
    createNavigationSectionHead(`${selected.label}を選択中`, "到着地点の状況に合わせて即判断"),
    makeElement("strong", "", selected.title),
    makeElement("p", "", selected.detail),
    createNavigationField("概算金額", formatMockYen(selected.cost)),
    createNavigationField("一致度", selected.match)
  );

  screen.append(
    createNavigationHero("到着後3択", "場所についたら、食べ物・イベント・休憩の3カードを比較して次の行動を選ぶ。", "費用を確認", "budget"),
    createNavigationChoiceCards(model),
    detail
  );
  return screen;
}

function createNavigationBudgetScreen(model) {
  const screen = makeElement("div", "mock-screen nav-assist-mock");
  const selected = model.choices.find((choice) => choice.id === activeArrivalChoice) || model.choices[0];
  const expectedTotal = model.transportTotal + selected.cost;
  const remaining = model.dayBudget - expectedTotal;

  const budget = makeElement("section", "tablet-panel budget-board");
  [
    ["1日予算", formatMockYen(model.dayBudget), "朝に入力した上限"],
    ["移動費", formatMockYen(model.transportTotal), "車・電車などの概算"],
    ["選択中", formatMockYen(selected.cost), selected.title],
    ["残予算", formatMockYen(remaining), remaining < 1000 ? "残りが少ない" : "予算内で進行"]
  ].forEach(([label, value, note]) => {
    const item = makeElement("article", "budget-tile");
    item.append(makeElement("span", "", label), makeElement("strong", "", value), makeElement("small", "", note));
    budget.append(item);
  });

  screen.append(
    createNavigationHero("費用確認", "移動費、到着後候補、1日の合計見込みを同時に見て、予算超過を防ぐ。", "朝の計画へ戻る", "plan"),
    budget,
    createMockFeed("販売版に向けた安全要件", [
      "APIキーはブラウザに置かず、サーバー側で管理",
      "位置情報・予定・訪問先・金額は機密情報として扱う",
      model.risk
    ])
  );
  return screen;
}

function createNavigationHero(title, description, actionLabel, nextScreen) {
  const hero = makeElement("div", "nav-hero");
  const copy = makeElement("div", "");
  copy.append(makeElement("span", "", "Tablet Hot Mock"), makeElement("h3", "", title), makeElement("p", "", description));
  const button = document.createElement("button");
  button.type = "button";
  button.className = "mock-primary";
  button.dataset.next = nextScreen;
  button.textContent = actionLabel;
  hero.append(copy, button);
  return hero;
}

function createNavigationSectionHead(title, description) {
  const head = makeElement("header", "tablet-panel-head");
  head.append(makeElement("h4", "", title), makeElement("p", "", description));
  return head;
}

function createNavigationTaskTimeline(model) {
  const timeline = makeElement("div", "task-timeline");
  model.tasks.forEach((task) => {
    const item = makeElement("article", `task-item ${task.status}`);
    const time = makeElement("time", "", task.time);
    const body = makeElement("div", "");
    body.append(
      makeElement("strong", "", task.title),
      makeElement("span", "", task.place),
      makeElement("p", "", task.requirement)
    );
    const meta = makeElement("div", "task-meta");
    meta.append(makeElement("span", "", task.transport), makeElement("span", "", formatMockYen(task.cost)));
    item.append(time, body, meta);
    timeline.append(item);
  });
  return timeline;
}

function createNavigationField(label, value) {
  const field = makeElement("div", "nav-field");
  field.append(makeElement("span", "", label), makeElement("strong", "", value));
  return field;
}

function createNavigationCostStrip(model, modifier = "") {
  const selected = model.choices.find((choice) => choice.id === activeArrivalChoice) || model.choices[0];
  const strip = makeElement("div", `cost-strip ${modifier}`.trim());
  [
    ["移動費", formatMockYen(model.transportTotal)],
    ["候補費", formatMockYen(selected.cost)],
    ["合計見込み", formatMockYen(model.transportTotal + selected.cost)]
  ].forEach(([label, value]) => {
    const item = makeElement("div", "");
    item.append(makeElement("span", "", label), makeElement("strong", "", value));
    strip.append(item);
  });
  return strip;
}

function createNavigationMap(model) {
  const panel = makeElement("section", "tablet-panel map-panel");
  panel.append(createNavigationSectionHead("GoogleMap風ルート", "仮データで現在地から目的地までを可視化"));
  const map = makeElement("div", "mock-map");
  ["現在地", "顧客訪問", "昼食", "展示会", "休憩"].forEach((label, index) => {
    const pin = makeElement("span", `map-pin pin-${index + 1}`, label);
    map.append(pin);
  });
  map.append(makeElement("i", "route-line line-1"), makeElement("i", "route-line line-2"), makeElement("i", "route-line line-3"));
  panel.append(map);
  return panel;
}

function createNavigationRouteCards(model) {
  const panel = makeElement("section", "tablet-panel");
  panel.append(createNavigationSectionHead("移動手段", "タスクに合う手段・時間・費用を表示"));
  const list = makeElement("div", "transport-list");
  model.routeSegments.forEach((segment) => {
    const item = makeElement("article", "transport-card");
    item.append(
      makeElement("span", "", segment.label),
      makeElement("strong", "", `${segment.method} / ${segment.duration}`),
      makeElement("p", "", `${formatMockYen(segment.cost)} - ${segment.note}`)
    );
    list.append(item);
  });
  panel.append(list);
  return panel;
}

function createNavigationChoiceCards(model) {
  const grid = makeElement("div", "arrival-choice-grid");
  model.choices.forEach((choice) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `arrival-choice ${choice.id === activeArrivalChoice ? "active" : ""}`;
    card.dataset.choice = choice.id;
    card.append(
      makeElement("span", "", choice.label),
      makeElement("strong", "", choice.title),
      makeElement("p", "", choice.detail),
      makeElement("b", "", formatMockYen(choice.cost)),
      makeElement("small", "", choice.match)
    );
    grid.append(card);
  });
  return grid;
}

function formatMockYen(value) {
  return `${Number(value || 0).toLocaleString("ja-JP")}円`;
}

function createMockOverviewScreen(model) {
  const screen = makeElement("div", "mock-screen");
  screen.append(
    createMockHero(
      model.productName,
      `${model.customer}向けに、${model.value}`,
      "主要操作を見る",
      "action"
    ),
    createMockGrid([
      ["ターゲット", model.customer, "誰のための画面か"],
      ["中核機能", model.core, "議事録から見えたMVP"],
      ["成功指標", model.kpi, "追うべき成果"]
    ]),
    createMockFeed("次に詰める論点", model.issues.map((issue) => `${issue.title} / ${issue.category}`))
  );
  return screen;
}

function createMockActionScreen(model) {
  const screen = makeElement("div", "mock-screen");
  const flow = makeElement("div", "mock-flow");
  const form = makeElement("div", "mock-form");

  createMockFields(model).forEach((field) => {
    const wrapper = makeElement("div", "mock-field");
    const label = makeElement("label", "", field.label);
    const input = makeElement("div", "mock-input", field.value);
    wrapper.append(label, input);
    form.append(wrapper);
  });

  const action = document.createElement("button");
  action.type = "button";
  action.className = "mock-primary";
  action.dataset.next = "result";
  action.textContent = "結果を確認";
  form.append(action);

  flow.append(
    form,
    createMockFeed("画面内で確認すること", [
      model.core,
      model.risk,
      model.owner
    ])
  );

  screen.append(
    createMockHero("主要操作", model.core, "完了画面へ", "result"),
    flow
  );
  return screen;
}

function createMockResultScreen(model) {
  const screen = makeElement("div", "mock-screen");
  const result = makeElement("div", "mock-result");
  const title = makeElement("h4", "", "処理結果");
  const body = makeElement("p", "", `${model.operation}。次回は未決論点を更新し、${model.kpi}を確認します。`);
  const status = makeElement("div", "mock-status");
  ["保存済み", "担当に通知", "KPI更新"].forEach((label) => {
    status.append(makeElement("span", "", label));
  });
  status.append(makeElement("span", "warn", "要確認あり"));
  result.append(title, body, status);

  screen.append(
    createMockHero("完了・運用", model.operation, "トップへ戻る", "overview"),
    result,
    createMockFeed("残る確認観点", [model.risk, ...model.issues.slice(0, 2).map((issue) => issue.title)])
  );
  return screen;
}

function createMockHero(title, description, actionLabel, nextScreen) {
  const hero = makeElement("div", "mock-hero");
  const copy = makeElement("div", "");
  copy.append(makeElement("h3", "", title), makeElement("p", "", description));
  const button = document.createElement("button");
  button.type = "button";
  button.className = "mock-primary";
  button.dataset.next = nextScreen;
  button.textContent = actionLabel;
  hero.append(copy, button);
  return hero;
}

function createMockGrid(items) {
  const grid = makeElement("div", "mock-grid");
  items.forEach(([label, value, description]) => {
    const card = makeElement("article", "mock-card");
    card.append(
      makeElement("span", "", label),
      makeElement("strong", "", value),
      makeElement("p", "", description)
    );
    grid.append(card);
  });
  return grid;
}

function createMockFeed(title, items) {
  const feed = makeElement("aside", "mock-feed");
  feed.append(makeElement("h4", "", title));
  const list = document.createElement("ul");
  items.filter(Boolean).slice(0, 4).forEach((item) => {
    list.append(makeElement("li", "", item));
  });
  if (!list.children.length) {
    list.append(makeElement("li", "", "議事録から追加情報を抽出中"));
  }
  feed.append(list);
  return feed;
}

function createMockFields(model) {
  const joined = `${model.productName}\n${model.core}\n${model.value}`;
  if (includesAny(joined, ["決済", "請求", "カード", "支払"])) {
    return [
      { label: "顧客", value: model.customer },
      { label: "請求内容", value: "カード決済 / 請求書PDF" },
      { label: "確認項目", value: model.risk }
    ];
  }
  return [
    { label: "対象", value: model.customer },
    { label: "実行内容", value: model.core },
    { label: "成功条件", value: model.kpi }
  ];
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (typeof text === "string") element.textContent = text;
  return element;
}

function renderRoadmap(roadmap) {
  const progress = roadmap?.progress || 0;
  const releaseTarget = roadmap?.releaseTarget || null;
  const milestones = roadmap?.milestones || [];
  const flow = roadmap?.flow || [];

  elements.roadmapSummary.textContent = milestones.length
    ? `${milestones.length}件のマイルストーン`
    : "日程未検出";
  elements.releaseTarget.textContent = releaseTarget ? formatCalendarDate(releaseTarget.date) : "未定";
  elements.daysToRelease.textContent = releaseTarget ? formatDaysUntil(releaseTarget.date) : "-";
  elements.roadmapProgress.textContent = `${progress}%`;
  elements.roadmapProgressMeter.style.width = `${progress}%`;
  setTierClass(elements.roadmapProgressMeter, progress);

  renderRoadmapFlow(flow);

  elements.roadmapTimeline.replaceChildren();
  elements.roadmapTimeline.style.setProperty("--milestone-count", String(Math.max(1, Math.min(5, milestones.length))));

  if (!milestones.length) {
    const empty = document.createElement("div");
    empty.className = "milestone-empty";
    empty.textContent = "議事録に日程や期限が入ると、ここにリリースまでのマイルストーンが表示されます。";
    elements.roadmapTimeline.append(empty);
    return;
  }

  milestones.forEach((milestone) => {
    elements.roadmapTimeline.append(createMilestoneItem(milestone));
  });
}

function renderRoadmapFlow(flow) {
  elements.roadmapFlow.replaceChildren();
  elements.roadmapFlow.style.setProperty("--flow-count", String(Math.max(1, flow.length || ROADMAP_FLOW_STAGES.length)));

  const source = flow.length
    ? flow
    : ROADMAP_FLOW_STAGES.map((stage) => ({
      ...stage,
      score: 0,
      tier: getScoreTier(0),
      schedule: { dueDate: null, label: "未定", basis: "日程未定", action: stage.caption },
      blockers: [{ level: "clear", title: "議事録待ち", detail: "工程を抽出する材料がありません" }],
      blocked: false
    }));

  source.forEach((stage) => {
    elements.roadmapFlow.append(createFlowStep(stage));
  });
}

function createFlowStep(stage) {
  const item = document.createElement("article");
  item.className = `flow-step ${stage.tier.className} ${stage.blocked ? "blocked" : ""}`;

  const header = document.createElement("div");
  header.className = "flow-step-head";

  const titleWrap = document.createElement("div");
  const title = document.createElement("h4");
  title.textContent = stage.title;
  const caption = document.createElement("small");
  caption.textContent = stage.caption;
  titleWrap.append(title, caption);

  const score = document.createElement("span");
  score.className = "flow-score";
  score.textContent = `${stage.score}%`;
  header.append(titleWrap, score);

  const meter = document.createElement("div");
  meter.className = "flow-meter";
  const fill = document.createElement("i");
  fill.style.width = `${stage.score}%`;
  meter.append(fill);

  const schedule = document.createElement("div");
  schedule.className = "flow-schedule";
  const dueLabel = document.createElement("span");
  dueLabel.textContent = "いつまで";
  const dueValue = document.createElement("strong");
  dueValue.textContent = stage.schedule.label;
  const actionLabel = document.createElement("span");
  actionLabel.textContent = "やること";
  const actionValue = document.createElement("p");
  actionValue.textContent = stage.schedule.action;
  const basis = document.createElement("em");
  basis.textContent = stage.schedule.basis;
  schedule.append(dueLabel, dueValue, actionLabel, actionValue, basis);

  const blockers = document.createElement("div");
  blockers.className = "flow-blockers";
  stage.blockers.forEach((blocker) => {
    blockers.append(createFlowBlocker(blocker));
  });

  const impact = document.createElement("div");
  impact.className = "flow-impact";
  impact.textContent = stage.blocked
    ? `止まる先: ${stage.blocks}`
    : `次へ流せる工程: ${stage.blocks}`;

  item.append(header, meter, schedule, blockers, impact);
  return item;
}

function createFlowBlocker(blocker) {
  const item = document.createElement("div");
  item.className = `flow-blocker ${blocker.level}`;

  const title = document.createElement("strong");
  title.textContent = blocker.title;
  const detail = document.createElement("span");
  detail.textContent = blocker.detail;
  item.append(title, detail);
  return item;
}

function createMilestoneItem(milestone) {
  const item = document.createElement("article");
  item.className = `milestone-item ${milestone.status.key}`;

  const card = document.createElement("div");
  card.className = "milestone-card";

  const header = document.createElement("header");
  const title = document.createElement("h3");
  title.textContent = milestone.title;
  const time = document.createElement("time");
  time.dateTime = milestone.date.toISOString().slice(0, 10);
  time.textContent = formatCalendarDate(milestone.date);
  header.append(title, time);

  const detail = document.createElement("p");
  detail.textContent = milestone.detail;

  const meta = document.createElement("div");
  meta.className = "milestone-meta";
  [
    { label: milestone.status.label, className: milestone.status.key },
    { label: formatDaysUntil(milestone.date), className: milestone.status.key },
    { label: milestone.source, className: "" }
  ].forEach((metaItem) => {
    const tag = document.createElement("span");
    if (metaItem.className) tag.classList.add(metaItem.className);
    tag.textContent = metaItem.label;
    meta.append(tag);
  });

  card.append(header, detail, meta);
  item.append(card);
  return item;
}

function renderCategories(categories) {
  elements.categoryGrid.replaceChildren();
  elements.categoryTableBody.replaceChildren();

  categories.forEach((category) => {
    elements.categoryGrid.append(createCategoryCard(category));
    elements.categoryTableBody.append(createCategoryRow(category));
  });
}

function createCategoryCard(category) {
  const card = document.createElement("article");
  card.className = category.priority ? "category-card priority" : "category-card";

  const head = document.createElement("div");
  head.className = "category-head";

  const titleWrap = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = category.name;
  const description = document.createElement("p");
  description.textContent = category.description;
  titleWrap.append(title, description);

  const score = document.createElement("span");
  score.className = `score-pill ${getScoreTier(category.score).className}`;
  score.textContent = `${category.score}%`;
  head.append(titleWrap, score);

  const meter = document.createElement("div");
  meter.className = "card-meter";
  const fill = document.createElement("i");
  fill.className = getScoreTier(category.score).className;
  fill.style.width = `${category.score}%`;
  meter.append(fill);

  const statusRow = document.createElement("div");
  statusRow.className = "status-row";
  statusRow.append(createStatusTag(category.status.label, category.status.tone));
  if (category.priority) {
    statusRow.append(createStatusTag("重点", "good"));
  }
  if (category.missing.length) {
    statusRow.append(createStatusTag(`未議論 ${category.missing.length}`, "danger"));
  }

  const criteriaList = document.createElement("div");
  criteriaList.className = "criteria-list";
  category.criteria.forEach((criterion) => {
    criteriaList.append(createCriteriaItem(criterion));
  });

  const evidenceList = document.createElement("div");
  evidenceList.className = "evidence-list";
  if (category.evidence.length) {
    category.evidence.forEach((text) => {
      const evidence = document.createElement("div");
      evidence.className = "evidence";
      evidence.textContent = text;
      evidenceList.append(evidence);
    });
  } else {
    const none = document.createElement("p");
    none.textContent = "該当する議論はまだ見つかっていません";
    evidenceList.append(none);
  }

  card.append(head, meter, statusRow, criteriaList, evidenceList);
  return card;
}

function createStatusTag(label, tone) {
  const tag = document.createElement("span");
  tag.className = `status-tag ${tone || ""}`;
  tag.textContent = label;
  return tag;
}

function createCriteriaItem(criterion) {
  const item = document.createElement("div");
  item.className = "criteria-item";

  const dot = document.createElement("span");
  dot.className = `criteria-dot ${criterion.state === "decided" ? "ok" : criterion.state === "partial" ? "partial" : "missing"}`;

  const label = document.createElement("span");
  label.textContent = criterion.label;
  item.append(dot, label);
  return item;
}

function createCategoryRow(category) {
  const row = document.createElement("tr");
  const missing = category.missing.map((criterion) => criterion.label).join("、") || "なし";
  const next = category.partial[0]?.label || category.missing[0]?.label || "次回は実証と数値更新";

  [
    category.name,
    `${category.score}%`,
    `${category.status.label}${category.priority ? " / 重点" : ""}`,
    missing,
    next
  ].forEach((text) => {
    const cell = document.createElement("td");
    cell.textContent = text;
    row.append(cell);
  });

  return row;
}

function renderTrend(trend) {
  elements.trendChart.replaceChildren();
  elements.trendChart.style.setProperty("--trend-count", String(Math.max(1, Math.min(10, trend.length))));
  if (!trend.length) {
    elements.trendChart.append(createEmptyState());
    return;
  }

  trend.slice(-10).forEach((point, index) => {
    const bar = document.createElement("div");
    bar.className = "trend-bar";
    const fill = document.createElement("i");
    fill.style.height = `${clamp(point.score, 2, 100)}%`;
    fill.title = `${point.title}: ${point.score}%`;
    const label = document.createElement("span");
    label.textContent = `${point.score}%`;
    bar.append(fill, label);
    elements.trendChart.append(bar);
  });
}

function renderIssues(issues) {
  elements.issueList.replaceChildren();
  if (!state.minutes.length) {
    elements.issueList.append(createEmptyState());
    return;
  }
  if (!issues.length) {
    const done = document.createElement("div");
    done.className = "empty-state";
    const text = document.createElement("p");
    text.textContent = "大きな未決論点はありません";
    done.append(text);
    elements.issueList.append(done);
    return;
  }

  issues.forEach((issue) => {
    const item = document.createElement("article");
    item.className = "issue-item";

    const header = document.createElement("header");
    const titleWrap = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = issue.title;
    const category = document.createElement("p");
    category.textContent = issue.category;
    titleWrap.append(title, category);

    const rank = document.createElement("span");
    rank.className = "issue-rank";
    rank.textContent = `P${issue.rank}`;
    header.append(titleWrap, rank);

    const detail = document.createElement("p");
    detail.textContent = issue.detail;
    item.append(header, detail);
    elements.issueList.append(item);
  });
}

function renderMinutes(trend) {
  elements.minutesList.replaceChildren();
  elements.historyCount.textContent = `${state.minutes.length}件`;

  if (!state.minutes.length) {
    elements.minutesList.append(createEmptyState());
    return;
  }

  const trendByIndex = new Map(trend.map((point, index) => [index, point.score]));

  state.minutes
    .slice()
    .reverse()
    .forEach((minute, reverseIndex) => {
      const originalIndex = state.minutes.length - 1 - reverseIndex;
      const item = document.createElement("article");
      item.className = "minute-item";

      const header = document.createElement("header");
      const title = document.createElement("h3");
      title.textContent = minute.title;
      const date = document.createElement("p");
      date.textContent = formatDate(minute.createdAt);
      header.append(title, date);

      const summary = document.createElement("p");
      summary.textContent = createMinuteSummary(minute.content);

      const meta = document.createElement("div");
      meta.className = "minute-meta";
      [
        minute.source || "text",
        `${minute.content.length.toLocaleString("ja-JP")}字`,
        `累積 ${trendByIndex.get(originalIndex) || 0}%`
      ].forEach((value) => {
        const tag = document.createElement("span");
        tag.textContent = value;
        meta.append(tag);
      });

      item.append(header, summary, meta);
      elements.minutesList.append(item);
    });
}

function createMinuteSummary(text) {
  const first = getSentences(text)[0] || text;
  return first.length > 140 ? `${first.slice(0, 140)}...` : first;
}

function createEmptyState() {
  return elements.emptyStateTemplate.content.firstElementChild.cloneNode(true);
}

function isLoopbackHost(hostname) {
  return ["localhost", "127.0.0.1", "::1", "[::1]"].includes(hostname);
}

async function getPhoneAccessUrls() {
  if (!isLoopbackHost(window.location.hostname)) {
    return [window.location.origin];
  }

  const response = await fetch("/api/local-addresses", { cache: "no-store" });
  if (!response.ok) return [];
  const payload = await response.json();
  return Array.isArray(payload.urls) ? payload.urls : [];
}

async function renderPhoneAccess() {
  if (!elements.phoneAccess || !elements.phoneAccessLinks) return;

  try {
    const urls = [...new Set(await getPhoneAccessUrls())];
    if (!urls.length) return;

    elements.phoneAccessLinks.replaceChildren(...urls.map((url) => {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = url;
      return link;
    }));
    elements.phoneAccess.hidden = false;
  } catch {
    elements.phoneAccess.hidden = true;
  }
}

function scrollToResultsOnMobile() {
  if (!elements.overviewPanel || !window.matchMedia(MOBILE_RESULT_QUERY).matches) return;
  window.setTimeout(() => {
    elements.overviewPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 80);
}

function addMinute({ title, content, source }, options = {}) {
  const cleaned = String(content || "").trim();
  if (!cleaned) return false;

  state.minutes.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: String(title || "").trim() || `議事録 ${state.minutes.length + 1}`,
    content: cleaned,
    source: source || "text",
    createdAt: new Date().toISOString()
  });

  saveState();
  render();
  if (options.scrollToResults !== false) {
    scrollToResultsOnMobile();
  }
  return true;
}

function addSampleData() {
  if (!state.context.trim()) {
    state.context = "まずは個人利用で価値検証し、タブレット横向きの見やすさ、位置情報の安全性、外部API料金、短期で動くホットモックを重視する。販売版では認証、暗号化、削除機能、APIキー保護を必須にする。";
  }

  const samples = [
    {
      title: "DayRoute Assist 企画キックオフ",
      content: "目的: GoogleMapのナビをタブレットで使いながら、一日のタスクを時間と要件に沿って整理し、移動中と到着後の行動選択まで支援するサービス企画の方向性を確認する。想定ユーザーは出張中の営業担当、家族旅行や観光で複数地点を回るユーザー、訪問業務など時間制約のある移動者。初期スコープは1日のタスクを時間順に入力し、場所、開始時刻、終了時刻、優先度、要件、予算を登録すること。GoogleMapベースで移動ルートを表示し、徒歩、車、電車、タクシーなどの移動手段、移動時間、費用を表示する。場所につくと食べ物、イベント、休憩の3つの選択肢を提示し、所要時間と費用目安を表示する。未定: GoogleMap APIの利用料金、到着判定、候補データ取得元、位置情報の保存範囲。KPIはタスク登録完了率、到着後の選択肢クリック率、移動遅延時の予定変更成功率。"
    },
    {
      title: "DayRoute Assist 要件定義",
      content: "ユーザーシナリオ: 朝9:00にタブレットを開き、今日のタスクを入力する。10:00 顧客訪問、要件は30分前到着、資料確認、駐車場が必要。12:30 昼食、予算1,500円以内、15分以内に入れる店。14:00 展示会参加、入場料、滞在90分、混雑を避ける。16:30 休憩とメール確認、電源、Wi-Fi、静かなカフェ。画面構成は、今日のタスク入力画面、ルート・移動アシスト画面、到着後アクション画面。到着後は食べ物、イベント、休憩の3択を表示する。食べ物はランチ定食1,200円、徒歩4分、待ち10分。イベントは地域展示会800円、徒歩7分、所要45分。休憩はカフェ650円、徒歩3分、電源あり、Wi-Fiあり。費用表示は移動費、候補費、1日の合計見込み金額を分けて表示する。MVPでは到着判定は到着しましたボタンによる手動判定とする。"
    },
    {
      title: "DayRoute Assist ホットモック・リリース準備",
      content: "プロダクト名案: DayRoute Assist。タブレット上で1日の予定、移動、到着後の選択肢、費用をまとめて判断できる移動アシストサービス。ホットモックは朝の計画、移動中、到着後の3画面で作る。朝の計画では時刻、場所、要件、移動手段の希望、予算、滞在時間を入力する。移動アシストではGoogleMap風の地図、ルート線、現在地、次の目的地、所要時間、移動手段、移動費を表示する。到着後アクションでは到着ボタンを押すと、食べ物、イベント、休憩の3カードを表示し、各カードには名称、距離、所要時間、金額、要件一致度を表示する。2026年5月23日までに画面構成、仮データ、主要導線を実装する。2026年5月25日までにタブレット実機で表示確認する。2026年5月30日にMVP判定を行う。セキュリティ要件: GitHub Pages版では議事録や予定情報をサーバーへ送らない。販売版ではログイン、権限管理、HTTPS、保存データ暗号化、アクセスログ、削除機能を必須にする。外部API連携時はAPIキーをブラウザへ直接置かない。"
    }
  ];

  samples.forEach((sample) => addMinute({ ...sample, source: "sample-dayroute" }, { scrollToResults: false }));
  elements.contextText.value = state.context;
  saveState();
  render();
  scrollToResultsOnMobile();
}

async function handleFiles(files) {
  const accepted = Array.from(files || []);
  let addedCount = 0;
  for (const file of accepted) {
    const text = await readFileAsText(file);
    const wasAdded = addMinute({
      title: file.name.replace(/\.[^.]+$/, ""),
      content: text,
      source: file.name
    }, {
      scrollToResults: false
    });
    if (wasAdded) addedCount += 1;
  }
  elements.fileInput.value = "";
  if (addedCount > 0) {
    scrollToResultsOnMobile();
  }
}

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file, "utf-8");
  });
}

elements.addTextButton.addEventListener("click", () => {
  addMinute({
    title: elements.minuteTitle.value,
    content: elements.minuteText.value,
    source: "text"
  });
  elements.minuteTitle.value = "";
  elements.minuteText.value = "";
});

elements.saveContextButton.addEventListener("click", () => {
  state.context = elements.contextText.value.trim();
  saveState();
  render();
});

elements.sampleButton.addEventListener("click", addSampleData);

elements.resetButton.addEventListener("click", () => {
  const ok = window.confirm("保存済みの議事録と判断基準をリセットしますか。");
  if (!ok) return;
  state.context = "";
  state.minutes = [];
  saveState();
  render();
});

elements.fileInput.addEventListener("change", (event) => {
  handleFiles(event.target.files).catch(() => {
    window.alert("ファイルを読み取れませんでした。テキスト形式の議事録を選択してください。");
  });
});

["dragenter", "dragover"].forEach((eventName) => {
  elements.dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    elements.dropzone.classList.add("drag-over");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  elements.dropzone.addEventListener(eventName, (event) => {
    event.preventDefault();
    elements.dropzone.classList.remove("drag-over");
  });
});

elements.dropzone.addEventListener("drop", (event) => {
  handleFiles(event.dataTransfer.files).catch(() => {
    window.alert("ファイルを読み取れませんでした。テキスト形式の議事録を選択してください。");
  });
});

elements.hotMockNav.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-screen]");
  if (!button) return;
  activeHotMockScreen = button.dataset.screen;
  if (currentHotMockModel) {
    renderHotMockStage(currentHotMockModel);
  }
});

elements.hotMockStage.addEventListener("click", (event) => {
  const choice = event.target.closest("button[data-choice]");
  if (choice) {
    activeArrivalChoice = choice.dataset.choice;
    if (currentHotMockModel) {
      renderHotMockStage(currentHotMockModel);
    }
    return;
  }

  const button = event.target.closest("button[data-next]");
  if (!button) return;
  activeHotMockScreen = button.dataset.next;
  if (currentHotMockModel) {
    renderHotMockStage(currentHotMockModel);
  }
});

document.querySelectorAll(".view-toggle button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".view-toggle button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const view = button.dataset.view;
    elements.categoryGrid.classList.toggle("hidden", view !== "cards");
    elements.categoryTableWrap.classList.toggle("hidden", view !== "matrix");
  });
});

render();
renderPhoneAccess();
