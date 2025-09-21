export type DocumentType = "property-lease" | "contract-commerce" | "insurance"

export const documentTypes = [
  {
    id: "property-lease" as const,
    name: "Property & Lease",
    description: "Rental agreements, lease contracts, property documents",
    icon: "🏠",
    color: "bg-blue-500/10 text-blue-600 border-blue-200",
  },
  {
    id: "contract-commerce" as const,
    name: "Contract & Commerce",
    description: "Business contracts, service agreements, commercial deals",
    icon: "📋",
    color: "bg-green-500/10 text-green-600 border-green-200",
  },
  {
    id: "insurance" as const,
    name: "Insurance",
    description: "Insurance policies, coverage documents, claims",
    icon: "🛡️",
    color: "bg-purple-500/10 text-purple-600 border-purple-200",
  },
]

// Mock data for different document types
export const mockDataByType = {
  "property-lease": {
    keyTerms: [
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
    ],
    risks: [
      {
        title: "Late Fee Exposure",
        description: "Daily late fee after 5-day grace period.",
        likelihood: "Medium",
        impact: "₹2,500–₹5,000/month",
        confidence: 0.78,
      },
      {
        title: "Lock-in Exit Penalty",
        description: "Two months' rent if vacated during lock-in.",
        likelihood: "Low",
        impact: "₹50,000",
        confidence: 0.9,
      },
    ],
  },
  "contract-commerce": {
    keyTerms: [
      {
        key: "Contract Value",
        value: "$50,000",
        impactTag: "Payment",
        anchors: { page: 2, paragraph: "1(a)", clauseId: "contract-value" },
      },
      {
        key: "Delivery Timeline",
        value: "90 days",
        impactTag: "Timeline",
        anchors: { page: 3, paragraph: "2(b)", clauseId: "delivery" },
      },
      {
        key: "Penalty Clause",
        value: "2% per week delay",
        impactTag: "Penalties",
        anchors: { page: 5, paragraph: "4(c)", clauseId: "penalties" },
      },
    ],
    risks: [
      {
        title: "Delivery Delay Penalties",
        description: "2% weekly penalty for late delivery.",
        likelihood: "Medium",
        impact: "$1,000-$5,000",
        confidence: 0.85,
      },
      {
        title: "Scope Creep Risk",
        description: "Undefined requirements may lead to disputes.",
        likelihood: "High",
        impact: "$10,000-$25,000",
        confidence: 0.75,
      },
    ],
  },
  insurance: {
    keyTerms: [
      {
        key: "Coverage Amount",
        value: "$100,000",
        impactTag: "Coverage",
        anchors: { page: 1, paragraph: "1(a)", clauseId: "coverage" },
      },
      {
        key: "Deductible",
        value: "$1,000",
        impactTag: "Deductible",
        anchors: { page: 2, paragraph: "2(a)", clauseId: "deductible" },
      },
      {
        key: "Exclusions",
        value: "Pre-existing conditions",
        impactTag: "Exclusions",
        anchors: { page: 4, paragraph: "4(b)", clauseId: "exclusions" },
      },
    ],
    risks: [
      {
        title: "Coverage Gaps",
        description: "Certain conditions may not be covered.",
        likelihood: "Medium",
        impact: "$5,000-$50,000",
        confidence: 0.8,
      },
      {
        title: "Claim Denial Risk",
        description: "Pre-existing condition exclusions.",
        likelihood: "Low",
        impact: "$10,000-$100,000",
        confidence: 0.9,
      },
    ],
  },
}

// Clause relationships for highlighting connected clauses
export const clauseRelationships = {
  "lock-in": ["termination-notice", "penalties", "rent-amount"],
  arbitration: ["governing-law", "jurisdiction"],
  "rent-amount": ["late-fees", "deposit", "lock-in"],
  "termination-notice": ["lock-in", "renewal"],
  penalties: ["lock-in", "rent-amount", "late-fees"],
}

// Mock LLM responses for search highlights
export const mockSearchResponses = {
  termination: {
    response:
      "Based on the highlighted text, this clause allows either party to terminate the agreement with 30 days written notice after the lock-in period. However, termination during the 6-month lock-in period will result in a penalty of two months' rent.",
    sources: [
      { type: "Clause", reference: "Section 3(a) - Lock-in Period", page: 4 },
      { type: "Clause", reference: "Section 9(c) - Termination Notice", page: 8 },
      { type: "Legal Precedent", reference: "Maharashtra Rent Control Act, 1999", page: null },
    ],
  },
  arbitration: {
    response:
      "The arbitration clause mandates that all disputes must be resolved through arbitration in Mumbai under SIAC rules, rather than through regular courts. This limits your right to judicial recourse and may increase dispute resolution costs.",
    sources: [
      { type: "Clause", reference: "Section 14(a) - Dispute Resolution", page: 14 },
      { type: "Legal Framework", reference: "Arbitration and Conciliation Act, 2015", page: null },
      { type: "Institutional Rules", reference: "SIAC Arbitration Rules 2016", page: null },
    ],
  },
  rent: {
    response:
      "The monthly rent is fixed at ₹25,000 with a 5-day grace period. Late payments incur a penalty of ₹100 per day. The rent amount cannot be increased during the initial term unless specified in renewal clauses.",
    sources: [
      { type: "Clause", reference: "Section 2(b) - Rent Amount", page: 3 },
      { type: "Clause", reference: "Section 2(d) - Late Payment", page: 3 },
      { type: "Legal Reference", reference: "Model Tenancy Act, 2021", page: null },
    ],
  },
}
