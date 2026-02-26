export const mockData = {
  totalSpend: 4823650,
  currency: "EUR",
  period: "Q1 2025",
  categories: [
    { id: 1, name: "IT & Software", amount: 1240000, suppliers: 12 },
    { id: 2, name: "Logistics", amount: 980000, suppliers: 8 },
    { id: 3, name: "Facilities", amount: 760000, suppliers: 5 },
    { id: 4, name: "Marketing", amount: 620000, suppliers: 14 },
    { id: 5, name: "Professional Services", amount: 1223650, suppliers: 7 },
  ],
  topSuppliers: [
    { id: 1, name: "Microsoft", category: "IT & Software", amount: 480000 },
    { id: 2, name: "DHL", category: "Logistics", amount: 310000 },
    {
      id: 3,
      name: "McKinsey",
      category: "Professional Services",
      amount: 290000,
    },
  ],
  savings_opportunities: [
    { id: 1, title: "Consolidate IT vendors", potential: 120000 },
    { id: 2, title: "Renegotiate logistics contracts", potential: 85000 },
  ],
};
