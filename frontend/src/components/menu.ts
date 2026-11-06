// Sidebar links aur placeholder routes isi list se bante hain.
export const dashboardPages = [
  { label: "Banking", path: "/dashboard" },
  { label: "AI Analytics", path: "/dashboards/ai-analytics" },
  { label: "Ecommerce", path: "/dashboards/ecommerce" },
  { label: "Business Intelligence", path: "/dashboards/business-intelligence" },
  { label: "Sales Analytics", path: "/dashboards/sales-analytics" },
  { label: "Project Management", path: "/dashboards/project-management" },
  { label: "Finance", path: "/dashboards/finance" },
  { label: "Accounting", path: "/dashboards/accounting" },
  { label: "Crypto Analytics", path: "/dashboards/crypto-analytics" },
  { label: "Logistics", path: "/dashboards/logistics" },
  { label: "Real Estate", path: "/dashboards/real-estate" },
  { label: "Hospital Management", path: "/dashboards/hospital-management" },
  { label: "School Management", path: "/dashboards/school-management" },
];

export const menuGroups = [
  {
    title: "BANKING OPERATIONS",
    items: [
      { label: "Deposits", path: "/deposits" },
      { label: "Withdrawals", path: "/withdrawals" },
      { label: "Fund Transfers", path: "/fund-transfers" },
      { label: "Collections", path: "/collections" },
      { label: "Beneficiaries", path: "/beneficiaries" },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { label: "Roles & Permissions", path: "/roles" },
      { label: "Team Members", path: "/team-members" },
      { label: "Branches", path: "/branches" },
      { label: "Documents", path: "/documents" },
    ],
  },
  {
    title: "FINANCE",
    items: [
      { label: "Accounting", path: "/accounting" },
      { label: "Tax Filing Center", path: "/tax-filing-center" },
      { label: "Invoices", path: "/invoices" },
      { label: "Expenses", path: "/expenses" },
      { label: "Reconciliation", path: "/reconciliation" },
    ],
  },
  {
    title: "INSIGHTS",
    items: [
      { label: "Reports", path: "/reports" },
      { label: "Analytics", path: "/analytics" },
      { label: "Audit Logs", path: "/audit-logs" },
    ],
  },
  {
    title: "SUPPORT",
    items: [
      { label: "Help Center", path: "/help" },
      { label: "Settings", path: "/settings" },
    ],
  },
];

