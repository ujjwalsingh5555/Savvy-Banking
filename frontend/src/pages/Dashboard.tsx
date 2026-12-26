import { useState } from "react";

import {
  Users,
  Wallet,
  Landmark,
  Banknote,
  ArrowDownToLine,
  CircleCheck,
  Clock,
  TriangleAlert,
  Download,
  TrendingUp,
  CalendarDays,
  Building2,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import "../css/Dashboard.css";

// Sample branch data
const branches = [
  {
    id: "BR001",
    name: "Lucknow",
    customers: 420,
    activeLoans: 342,
    outstanding: 2250000,
    disbursement: 250000,
    demand: 85000,
    collection: 76500,
    overdue: 125000,
  },
  {
    id: "BR002",
    name: "Kanpur",
    customers: 310,
    activeLoans: 267,
    outstanding: 1820000,
    disbursement: 180000,
    demand: 62000,
    collection: 52700,
    overdue: 98000,
  },
  {
    id: "BR003",
    name: "Jaunpur",
    customers: 280,
    activeLoans: 231,
    outstanding: 1460000,
    disbursement: 120000,
    demand: 48000,
    collection: 40800,
    overdue: 76000,
  },
  {
    id: "BR004",
    name: "Varanasi",
    customers: 240,
    activeLoans: 196,
    outstanding: 970000,
    disbursement: 100000,
    demand: 45000,
    collection: 36000,
    overdue: 56000,
  },
];

// Sample collection chart data
const collectionData = [
  { day: "Mon", demand: 240000, collection: 206000 },
  { day: "Tue", demand: 220000, collection: 198000 },
  { day: "Wed", demand: 260000, collection: 230000 },
  { day: "Thu", demand: 230000, collection: 190000 },
  { day: "Fri", demand: 280000, collection: 255000 },
  { day: "Sat", demand: 210000, collection: 180000 },
  { day: "Sun", demand: 180000, collection: 150000 },
];

// Sample loan portfolio data
const portfolioData = [
  { name: "Regular Loans", value: 82, color: "#118568" },
  { name: "Overdue 1-30 Days", value: 12, color: "#e8b854" },
  { name: "Overdue 30+ Days", value: 6, color: "#d36b6b" },
];

// Sample recovery officer data
const officers = [
  {
    id: 1,
    name: "Amit Kumar",
    initials: "AK",
    branch: "Lucknow",
    target: 20000,
    collection: 19000,
  },
  {
    id: 2,
    name: "Rahul Singh",
    initials: "RS",
    branch: "Kanpur",
    target: 25000,
    collection: 22000,
  },
  {
    id: 3,
    name: "Vikas Yadav",
    initials: "VY",
    branch: "Jaunpur",
    target: 18000,
    collection: 14400,
  },
  {
    id: 4,
    name: "Rohit Verma",
    initials: "RV",
    branch: "Varanasi",
    target: 20000,
    collection: 13000,
  },
];

// Sample pending approvals
const pendingActions = [
  { id: 1, title: "Loan Applications", count: 18 },
  { id: 2, title: "Customer KYC Verification", count: 12 },
  { id: 3, title: "Pending Disbursement", count: 7 },
  { id: 4, title: "Collection Verification", count: 9 },
  { id: 5, title: "Loan Closure Requests", count: 4 },
];

// Indian currency format
function formatCurrency(amount: number) {
  return amount.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
}

export default function Dashboard() {
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("today");

  // Filter branches
  const filteredBranches = branches.filter(function (branch) {
    return selectedBranch === "all" || branch.id === selectedBranch;
  });

  // Demo period multiplier
  // Replace with actual date-wise backend data
  const multiplier =
    selectedPeriod === "week"
      ? 6
      : selectedPeriod === "month"
        ? 24
        : 1;

  // Dashboard calculations
  const totals = filteredBranches.reduce(
    function (total, branch) {
      total.customers += branch.customers;
      total.activeLoans += branch.activeLoans;
      total.outstanding += branch.outstanding;
      total.disbursement += branch.disbursement;
      total.demand += branch.demand;
      total.collection += branch.collection;
      total.overdue += branch.overdue;

      return total;
    },
    {
      customers: 0,
      activeLoans: 0,
      outstanding: 0,
      disbursement: 0,
      demand: 0,
      collection: 0,
      overdue: 0,
    }
  );

  const totalDemand = totals.demand * multiplier;
  const totalCollection = totals.collection * multiplier;
  const pendingCollection = totalDemand - totalCollection;

  const recoveryRate =
    totalDemand > 0
      ? (totalCollection / totalDemand) * 100
      : 0;

  // Filter recovery officers
  const filteredOfficers = officers.filter(function (officer) {
    if (selectedBranch === "all") {
      return true;
    }

    return filteredBranches.some(function (branch) {
      return branch.name === officer.branch;
    });
  });

  // Dashboard KPI cards
  const cards = [
    {
      id: 1,
      title: "Total Customers",
      value: totals.customers.toLocaleString("en-IN"),
      icon: Users,
      description: "Total registered customers",
      color: "green",
    },
    {
      id: 2,
      title: "Active Loans",
      value: totals.activeLoans.toLocaleString("en-IN"),
      icon: Wallet,
      description: "Currently running loans",
      color: "blue",
    },
    {
      id: 3,
      title: "Outstanding Principal",
      value: formatCurrency(totals.outstanding),
      icon: Landmark,
      description: "Total principal outstanding",
      color: "green",
    },
    {
      id: 4,
      title: "Loan Disbursement",
      value: formatCurrency(totals.disbursement * multiplier),
      icon: ArrowDownToLine,
      description: "Total disbursed amount",
      color: "purple",
    },
    {
      id: 5,
      title: "Collection Demand",
      value: formatCurrency(totalDemand),
      icon: Banknote,
      description: "Scheduled collection amount",
      color: "blue",
    },
    {
      id: 6,
      title: "Total Collection",
      value: formatCurrency(totalCollection),
      icon: CircleCheck,
      description: "Successfully collected amount",
      color: "green",
    },
    {
      id: 7,
      title: "Pending Collection",
      value: formatCurrency(pendingCollection),
      icon: Clock,
      description: "Remaining collection amount",
      color: "orange",
    },
    {
      id: 8,
      title: "Total Overdue",
      value: formatCurrency(totals.overdue),
      icon: TriangleAlert,
      description: "Total past due repayments",
      color: "red",
    },
  ];

  // Export branch report as CSV
  function exportReport() {
    const headings = [
      "Branch",
      "Active Loans",
      "Demand",
      "Collection",
      "Pending",
      "Recovery Percentage",
    ];

    const rows = filteredBranches.map(function (branch) {
      const recovery =
        branch.demand > 0
          ? (branch.collection / branch.demand) * 100
          : 0;

      return [
        branch.name,
        branch.activeLoans,
        branch.demand * multiplier,
        branch.collection * multiplier,
        (branch.demand - branch.collection) * multiplier,
        recovery.toFixed(2),
      ].join(",");
    });

    const csv = [headings.join(","), ...rows].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "branch-collection-report.csv";

    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="mb-dashboard">

      {/* Dashboard Header */}
      <div className="mb-dashboard-header">
        <div>
          <div className="mb-breadcrumb">
            Overview / Dashboard
          </div>

          <h1>Banking Overview</h1>

          <p>
            Manage your loans, collections and branch performance.
          </p>
        </div>

        <div className="mb-dashboard-filters">

          <div className="mb-filter">
            <Building2 size={16} />

            <select
              value={selectedBranch}
              aria-label="Select branch"
              onChange={function (event) {
                setSelectedBranch(event.target.value);
              }}
            >
              <option value="all">All Branches</option>

              {branches.map(function (branch) {
                return (
                  <option key={branch.id} value={branch.id}>
                    {branch.name}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="mb-filter">
            <CalendarDays size={16} />

            <select
              value={selectedPeriod}
              aria-label="Select period"
              onChange={function (event) {
                setSelectedPeriod(event.target.value);
              }}
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>

          <button
            type="button"
            className="mb-export-button"
            onClick={exportReport}
          >
            <Download size={16} />
            Export Report
          </button>

        </div>
      </div>

      {/* KPI Cards */}
      <div className="mb-kpi-grid">

        {cards.map(function (card) {
          const Icon = card.icon;

          return (
            <div className="mb-kpi-card" key={card.id}>

              <div className="mb-kpi-top">
                <span>{card.title}</span>

                <div className={"mb-kpi-icon " + card.color}>
                  <Icon size={21} strokeWidth={1.8} />
                </div>
              </div>

              <h2 className={"mb-kpi-value " + card.color}>
                {card.value}
              </h2>

              <p>{card.description}</p>

            </div>
          );
        })}

      </div>

      {/* Collection Efficiency */}
      <div className="mb-efficiency-card">

        <div className="mb-efficiency-info">

          <div className="mb-efficiency-label">
            <TrendingUp size={19} />
            Collection Efficiency
          </div>

          <h2>{recoveryRate.toFixed(2)}%</h2>

          <p>Overall recovery performance</p>

        </div>

        <div className="mb-efficiency-progress">

          <div className="mb-efficiency-amounts">

            <div>
              <span>Total Collected</span>
              <h3>{formatCurrency(totalCollection)}</h3>
            </div>

            <div>
              <span>Collection Target</span>
              <h3>{formatCurrency(totalDemand)}</h3>
            </div>

          </div>

          <div className="mb-main-progress">

            <div
              style={{
                width: `${Math.min(recoveryRate, 100)}%`,
              }}
            />

          </div>

          <div className="mb-efficiency-footer">
            <span>{recoveryRate.toFixed(2)}% achieved</span>

            <span>
              {formatCurrency(pendingCollection)} remaining
            </span>
          </div>

        </div>

      </div>

      {/* Charts Section */}
      <div className="mb-charts-grid">

        {/* Collection Bar Chart */}
        <div className="mb-panel">

          <div className="mb-panel-header">
            <div>
              <h3>Collection Analytics</h3>
              <p>Demand vs actual collection · Sample data</p>
            </div>

            <span className="mb-period-label">Last 7 Days</span>
          </div>

          <div className="mb-chart-container">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart
                data={collectionData}
                barGap={5}
                margin={{
                  top: 15,
                  right: 10,
                  left: 0,
                  bottom: 0,
                }}
              >

                <CartesianGrid
                  strokeDasharray="4 4"
                  vertical={false}
                  stroke="#e5ece8"
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#778780" }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#778780" }}
                  tickFormatter={function (value: number) {
                    return `₹${value / 1000}k`;
                  }}
                />

                <Tooltip />

                <Legend />

                <Bar
                  dataKey="demand"
                  name="Collection Demand"
                  fill="#cce5da"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={28}
                />

                <Bar
                  dataKey="collection"
                  name="Actual Collection"
                  fill="#118568"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={28}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>
        </div>

        {/* Loan Portfolio Chart */}
        <div className="mb-panel">

          <div className="mb-panel-header">
            <div>
              <h3>Loan Portfolio Status</h3>
              <p>Repayment health · Sample data</p>
            </div>
          </div>

          <div className="mb-pie-container">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={portfolioData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius="65%"
                  outerRadius="90%"
                  paddingAngle={3}
                  stroke="none"
                >

                  {portfolioData.map(function (item) {
                    return (
                      <Cell key={item.name} fill={item.color} />
                    );
                  })}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

            <div className="mb-pie-center">
              <h2>82%</h2>
              <span>Regular Loans</span>
            </div>

          </div>

          <div className="mb-portfolio-legend">

            {portfolioData.map(function (item) {
              return (
                <div className="mb-legend-row" key={item.name}>

                  <div>
                    <span
                      className="mb-legend-dot"
                      style={{ backgroundColor: item.color }}
                    />

                    {item.name}
                  </div>

                  <strong>{item.value}%</strong>

                </div>
              );
            })}

          </div>

        </div>

      </div>

      {/* Branch-wise Collection Table */}
      <div className="mb-panel mb-branch-panel">

        <div className="mb-panel-header">

          <div>
            <h3>Branch-wise Collection Performance</h3>
            <p>Monitor collection performance across branches</p>
          </div>

          <span className="mb-period-label">
            {filteredBranches.length} Branches
          </span>

        </div>

        <div className="mb-table-wrapper">

          <table className="mb-branch-table">

            <thead>
              <tr>
                <th>Branch Name</th>
                <th>Active Loans</th>
                <th>Collection Demand</th>
                <th>Actual Collection</th>
                <th>Pending Amount</th>
                <th>Recovery Rate</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredBranches.map(function (branch) {
                const recovery =
                  branch.demand > 0
                    ? (branch.collection / branch.demand) * 100
                    : 0;

                return (
                  <tr key={branch.id}>

                    <td>
                      <div className="mb-branch-name">

                        <div className="mb-branch-icon">
                          <Building2 size={18} />
                        </div>

                        <div>
                          <strong>{branch.name}</strong>
                          <small>{branch.id}</small>
                        </div>

                      </div>
                    </td>

                    <td>{branch.activeLoans}</td>

                    <td>
                      {formatCurrency(branch.demand * multiplier)}
                    </td>

                    <td className="mb-success-text">
                      {formatCurrency(branch.collection * multiplier)}
                    </td>

                    <td className="mb-warning-text">
                      {formatCurrency(
                        (branch.demand - branch.collection) *
                          multiplier
                      )}
                    </td>

                    <td>
                      <div className="mb-table-recovery">

                        <strong>{recovery.toFixed(1)}%</strong>

                        <div className="mb-small-progress">

                          <div
                            style={{
                              width: `${Math.min(recovery, 100)}%`,
                              backgroundColor:
                                recovery >= 85
                                  ? "#118568"
                                  : "#dca43e",
                            }}
                          />

                        </div>

                      </div>
                    </td>

                    <td>
                      <span
                        className={
                          "mb-status " +
                          (recovery >= 85 ? "success" : "warning")
                        }
                      >
                        <span className="mb-status-dot" />

                        {recovery >= 85
                          ? "On Track"
                          : "Low Recovery"}
                      </span>
                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>

      </div>

      {/* Recovery Officers and Pending Actions */}
      <div className="mb-bottom-grid">

        {/* Recovery Officers */}
        <div className="mb-panel">

          <div className="mb-panel-header">
            <div>
              <h3>Recovery Officer Performance</h3>
              <p>Daily recovery officer summary</p>
            </div>
          </div>

          <div className="mb-officer-list">

            {filteredOfficers.map(function (officer) {
              const recovery =
                (officer.collection / officer.target) * 100;

              return (
                <div className="mb-officer-row" key={officer.id}>

                  <div className="mb-officer-avatar">
                    {officer.initials}
                  </div>

                  <div className="mb-officer-info">

                    <h4>{officer.name}</h4>

                    <span>{officer.branch} Branch</span>

                    <div className="mb-small-progress">

                      <div
                        style={{
                          width: `${Math.min(recovery, 100)}%`,
                          backgroundColor:
                            recovery >= 85
                              ? "#118568"
                              : "#dca43e",
                        }}
                      />

                    </div>

                  </div>

                  <div className="mb-officer-amount">

                    <strong>{recovery.toFixed(1)}%</strong>

                    <span>
                      {formatCurrency(officer.collection)}
                      {" / "}
                      {formatCurrency(officer.target)}
                    </span>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

        {/* Pending Actions */}
        <div className="mb-panel">

          <div className="mb-panel-header">
            <div>
              <h3>Pending Actions</h3>
              <p>Requests requiring your attention</p>
            </div>
          </div>

          <div className="mb-action-list">

            {pendingActions.map(function (action) {
              return (
                <div className="mb-action-row" key={action.id}>

                  <div className="mb-action-info">

                    <div className="mb-action-icon">
                      <Clock size={17} />
                    </div>

                    <span>{action.title}</span>

                  </div>

                  <span className="mb-action-count">
                    {action.count}
                  </span>

                </div>
              );
            })}

          </div>

        </div>

      </div>

      {/* Demo Data Notice */}
      <p className="mb-demo-notice">
        Demo dashboard. All data is illustrative. Weekly and monthly
        amounts are simulated. Portfolio, chart and pending approval
        data are not connected to branch filters or live APIs.
      </p>

    </div>
  );
}