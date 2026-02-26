export const details = [
  {
    id: 1,
    name: "IT & Software",
    amount: 1240000,
    currency: "EUR",
    suppliers: [
      { id: 1, name: "Microsoft", amount: 480000, contracts: 3 },
      { id: 2, name: "AWS", amount: 320000, contracts: 2 },
      { id: 3, name: "Salesforce", amount: 260000, contracts: 1 },
      { id: 4, name: "Slack", amount: 180000, contracts: 4 },
    ],
    savings_opportunities: [
      {
        id: 1,
        title: "Consolidate Microsoft & Slack under single reseller",
        potential: 120000,
      },
      { id: 2, title: "Renegotiate AWS reserved instances", potential: 65000 },
    ],
  },
  {
    id: 2,
    name: "Logistics",
    amount: 980000,
    currency: "EUR",
    suppliers: [
      { id: 1, name: "DHL", amount: 310000, contracts: 2 },
      { id: 2, name: "FedEx", amount: 280000, contracts: 1 },
      { id: 3, name: "Maersk", amount: 220000, contracts: 3 },
      { id: 4, name: "DB Schenker", amount: 170000, contracts: 2 },
    ],
    savings_opportunities: [
      { id: 1, title: "Consolidate freight volumes with DHL", potential: 45000 },
      { id: 2, title: "Switch to regional carriers for last-mile", potential: 38000 },
    ],
  },
  {
    id: 3,
    name: "Facilities",
    amount: 760000,
    currency: "EUR",
    suppliers: [
      { id: 1, name: "ISS", amount: 320000, contracts: 1 },
      { id: 2, name: "Cushman & Wakefield", amount: 210000, contracts: 2 },
      { id: 3, name: "Sodexo", amount: 180000, contracts: 1 },
      { id: 4, name: "CBRE", amount: 50000, contracts: 1 },
    ],
    savings_opportunities: [
      { id: 1, title: "Reduce cleaning frequency in low-traffic zones", potential: 28000 },
      { id: 2, title: "Re-tender facilities management", potential: 52000 },
    ],
  },
  {
    id: 4,
    name: "Marketing",
    amount: 620000,
    currency: "EUR",
    suppliers: [
      { id: 1, name: "Meta Ads", amount: 180000, contracts: 0 },
      { id: 2, name: "Google Ads", amount: 150000, contracts: 0 },
      { id: 3, name: "HubSpot", amount: 120000, contracts: 1 },
      { id: 4, name: "LinkedIn", amount: 90000, contracts: 0 },
    ],
    savings_opportunities: [
      { id: 1, title: "Consolidate ad spend with agency rate card", potential: 35000 },
      { id: 2, title: "Shift budget to higher-performing channels", potential: 22000 },
    ],
  },
  {
    id: 5,
    name: "Professional Services",
    amount: 1223650,
    currency: "EUR",
    suppliers: [
      { id: 1, name: "McKinsey", amount: 290000, contracts: 1 },
      { id: 2, name: "BCG", amount: 250000, contracts: 1 },
      { id: 3, name: "Accenture", amount: 320000, contracts: 2 },
      { id: 4, name: "Deloitte", amount: 363650, contracts: 3 },
    ],
    savings_opportunities: [
      { id: 1, title: "Replace consulting with internal hires", potential: 150000 },
      { id: 2, title: "Fixed-fee instead of T&M for Accenture", potential: 45000 },
    ],
  },
];
