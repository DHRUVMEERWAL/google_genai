export const documentMeta = {
  documentId: "DOC-LL-2025-0918",
  versionId: "v1.2",
  effectiveDate: "2025-09-01",
  hashSha256: "a3f5...9c1e",
  jurisdiction: "Maharashtra, India",
}

export const keyTerms = [
  {
    key: "Monthly Rent",
    value: "₹25,000",
    impactTag: "Fees",
    anchors: { page: 3, paragraph: "2(b)", clauseId: "rent-amount" },
  },
  {
    key: "Security Deposit",
    value: "₹75,000 (3 months)",
    impactTag: "Fees",
    anchors: { page: 3, paragraph: "2(c)", clauseId: "deposit" },
  },
  {
    key: "Lock-in Period",
    value: "6 months",
    impactTag: "Lock-in",
    anchors: { page: 4, paragraph: "3(a)", clauseId: "lock-in" },
  },
  {
    key: "Termination Notice",
    value: "30 days (both parties)",
    impactTag: "Notice",
    anchors: { page: 8, paragraph: "9(c)", clauseId: "termination-notice" },
  },
  {
    key: "Arbitration",
    value: "Seat: Mumbai, SIAC rules",
    impactTag: "Arbitration",
    anchors: { page: 14, paragraph: "14(a)", clauseId: "arbitration" },
  },
  {
    key: "Auto-renewal",
    value: "12 months unless notice",
    impactTag: "Auto-renewal",
    anchors: { page: 5, paragraph: "4(d)", clauseId: "renewal" },
  },
  {
    key: "Governing Law",
    value: "India",
    impactTag: "Governing law",
    anchors: { page: 1, paragraph: "1(a)", clauseId: "law" },
  },
]

export const laySummary = {
  whatItMeans:
    "This agreement grants the tenant the right to occupy the premises for the specified term with defined rent, deposit, and responsibilities.",
  concreteRisks:
    "Cost escalations on late payment, loss of deposit for damages beyond normal wear, and early termination penalties during lock-in.",
  likelyOutcomes:
    "On-time payments and care of premises minimize risk; early exit during lock-in triggers fees unless mutually waived.",
  nextSteps: [
    "Calendarize rent due date",
    "Document move-in condition with photos",
    "Set reminder for notice before renewal",
  ],
  assumptions: ["No state-specific rent control overrides", "No side letters altering deposit usage"],
  confidence: 0.82,
}

export const risks = [
  {
    title: "Late Fee Exposure",
    description: "Daily late fee after 5-day grace period.",
    likelihood: "Medium",
    impact: "₹2,500–₹5,000/month",
    confidence: 0.78,
    assumptions: ["No fee cap in local practice"],
  },
  {
    title: "Lock-in Exit Penalty",
    description: "Two months' rent if vacated during lock-in.",
    likelihood: "Low",
    impact: "₹50,000",
    confidence: 0.9,
    assumptions: ["No negotiated waiver"],
  },
]

export const materialityTags = [
  "Fees",
  "Penalties",
  "Lock-in",
  "Arbitration",
  "Auto-renewal",
  "Termination",
  "Notice",
  "Governing law",
]

export const clauses = [
  {
    clauseId: "lock-in",
    title: "Lock-in Period",
    extract:
      'The Lessee agrees not to terminate this Agreement for the first six (6) months of the Term (the "Lock-in Period"). Any attempt to terminate during this period shall result in a penalty equivalent to two (2) months\' rent, payable immediately upon notice of termination.',
    whatItMeans: "Early exit in first 6 months may trigger a penalty equivalent to two months' rent.",
    whyItMatters:
      "Affects flexibility and potential relocation costs, creating significant financial liability for early termination.",
    anchors: { page: 4, paragraph: "3(a)", bbox: [120, 340, 480, 380] },
    evidence: [
      { type: "hash", value: "a3f5...9c1e" },
      { type: "page", value: "4" },
      { type: "para", value: "3(a)" },
      { type: "clause", value: "lock-in" },
    ],
    tags: ["Lock-in", "Termination"],
    confidence: 0.9,
  },
  {
    clauseId: "arbitration",
    title: "Arbitration",
    extract:
      "Any disputes arising out of or in connection with this Agreement shall be referred to arbitration under the Arbitration and Conciliation Act, 2015. The seat of arbitration shall be Mumbai, and the proceedings shall be conducted in accordance with SIAC Rules.",
    whatItMeans: "Disputes will be handled by arbitration rather than consumer court or civil court.",
    whyItMatters:
      "Impacts venue, cost, and appeal rights. Arbitration can be more expensive and limits judicial recourse.",
    anchors: { page: 14, paragraph: "14(a)", bbox: [120, 200, 480, 280] },
    evidence: [
      { type: "hash", value: "a3f5...9c1e" },
      { type: "page", value: "14" },
      { type: "para", value: "14(a)" },
      { type: "clause", value: "arbitration" },
    ],
    tags: ["Arbitration", "Governing law"],
    confidence: 0.85,
  },
  {
    clauseId: "rent-amount",
    title: "Monthly Rent",
    extract:
      "The monthly rent for the Premises shall be Rupees Twenty-Five Thousand (₹25,000) only, payable in advance on or before the 5th day of each calendar month. Late payment shall attract a penalty of ₹100 per day after the grace period of 5 days.",
    whatItMeans: "Fixed monthly rent with late payment penalties after a 5-day grace period.",
    whyItMatters: "Establishes payment obligations and potential additional costs for delayed payments.",
    anchors: { page: 3, paragraph: "2(b)", bbox: [120, 150, 480, 220] },
    evidence: [
      { type: "hash", value: "a3f5...9c1e" },
      { type: "page", value: "3" },
      { type: "para", value: "2(b)" },
      { type: "clause", value: "rent-amount" },
    ],
    tags: ["Fees", "Penalties"],
    confidence: 0.95,
  },
]
