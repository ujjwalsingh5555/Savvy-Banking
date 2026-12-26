import { useEffect, useState } from "react";
import { NavLink, Outlet} from "react-router-dom";
import {
  Activity, AppWindow, ArrowLeftRight, BarChart3, Bell, BookOpen, Box,
  BriefcaseBusiness, CalendarDays, ChartNoAxesCombined, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, ClipboardList, CreditCard,
  Database, FileBarChart, FileText, FolderKanban, HeartPulse,
  Landmark, Layers, LayoutDashboard, LogOut, Menu, Package, Search,
  Settings, ShieldCheck, ShoppingBag, ShoppingCart, Star, Stethoscope,
  Truck, UserRound, Users, Wallet, Warehouse,
} from "lucide-react";

// All sidebar links are written directly as static JSX. No arrays or .map().
// One file contains Sidebar, styles and AdminLayout with <Outlet />.
import "../css/AdminLayout.css";
import BranchIcon from "../pages/branchicon"
export default function AdminLayout() 
{
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [favoritesOpen, setFavoritesOpen] = useState(true);
  const [dashboardsOpen, setDashboardsOpen] = useState(true);
  const [applicationsOpen, setApplicationsOpen] = useState(false);

  function closeOnMobile() {
    if (window.innerWidth <= 850) {
      setSidebarOpen(false);
    }
  }

  function toggleSidebar() {
  if (sidebarOpen === true) {
    setSidebarOpen(false);
  } else {
    setSidebarOpen(true);
  }
}

  function toggleFavorites() {
    setFavoritesOpen(!favoritesOpen);
  }

  function toggleDashboards() {
    setDashboardsOpen(!dashboardsOpen);
  }

  function toggleApplications() {
    setApplicationsOpen(!applicationsOpen);
  }

  function closeSidebar() {
    setSidebarOpen(false);
  }
  return (
    <div className="dc-layout">
      {/* Mobile background overlay */}
      <button
        className={"dc-screen-overlay" + (sidebarOpen ? " dc-open" : "")}
        type="button"
        aria-label="Close navigation"
        onClick={closeSidebar}
      />

      {/* START: STATIC SIDEBAR */}
      <aside className={"dc-sidebar" + (sidebarOpen ? " dc-open" : "")} aria-label="Main navigation">
        <div className="dc-brand">
          <span className="dc-brand-symbol"><Box size={18} /></span>
          <span className="dc-brand-name">Savvy Fin Tech</span>
          <button type="button" className="dc-icon-button" onClick={toggleSidebar} aria-label="Toggle sidebar">
            <ChevronLeft size={15} />
          </button>
        </div>

        <div className="dc-menu-scroll">
          <div className="dc-section-heading dc-favorite-heading">
            <span>FAVORITES</span><span className="dc-fav-counter">6</span>
          </div>
          <div className="dc-fav-grid">
              <NavLink to="/dashboard" className="dc-fav" onClick={closeOnMobile}><Star size={10} className="dc-fav-star" /><span className="dc-fav-icon"><LayoutDashboard size={16} /></span><span>Dashboard</span></NavLink>
              <NavLink to="/roles/create" className="dc-fav" onClick={closeOnMobile}><Star size={10} className="dc-fav-star" /><span className="dc-fav-icon"><Users size={16} /></span><span>Create Role</span></NavLink>
              {favoritesOpen && (<>
              <NavLink to="/permission" className="dc-fav" onClick={closeOnMobile}><Star size={10} className="dc-fav-star" /><span className="dc-fav-icon"><CalendarDays size={16} /></span><span>Permission</span></NavLink>
              <NavLink to="/BranchCreate" className="dc-fav" onClick={closeOnMobile}><Star size={10} className="dc-fav-star" /><span className="dc-fav-icon"><BranchIcon  /></span><span>Create Branch</span></NavLink>
              <NavLink to="/permissionrolemap" className="dc-fav" onClick={closeOnMobile}><Star size={10} className="dc-fav-star" /><span className="dc-fav-icon"><Wallet size={16} /></span><span>Role Permission Map</span></NavLink>
              <NavLink to="/Emp-branch-map" className="dc-fav" onClick={closeOnMobile}><Star size={10} className="dc-fav-star" /><span className="dc-fav-icon"><Stethoscope size={16} /></span><span>Assign Branch</span></NavLink>
              </>)}
              
            </div>
          <button type="button" className="dc-view-less" onClick={toggleFavorites} aria-expanded={favoritesOpen}>
            {favoritesOpen ? "View less" : "View all"} {favoritesOpen ? "⌄" : "⌃"}
          </button>

          <div className="dc-section-heading">MAIN</div>
          <button type="button" className="dc-menu-toggle" onClick={toggleDashboards} aria-expanded={dashboardsOpen}>
            <LayoutDashboard size={14} /><span className="dc-menu-label">Dashboards</span>
            <ChevronDown size={14} className={dashboardsOpen ? "dc-menu-arrow" : "dc-menu-arrow rotated"} />
          </button>
          {dashboardsOpen ? <div className="dc-submenu">
              <NavLink to="/dashboard" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Dashboard</span></NavLink>
              <NavLink to="/roles/create" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Create Role</span></NavLink>
              <NavLink to="/permission" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Permission</span></NavLink>
              <NavLink to="/BranchCreate" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Create Branch</span></NavLink>
              <NavLink to="/permissionrolemap" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Role Permission Map</span></NavLink>
              <NavLink to="/Emp-branch-map" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Assign Branch</span></NavLink>
              <NavLink to="/Docmaster" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Create Document Type</span></NavLink>
              {/*<NavLink to="/dashboards/banking" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Banking</span></NavLink>
              <NavLink to="/dashboards/crypto-analytics" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Crypto Analytics</span></NavLink>
              <NavLink to="/dashboards/logistics" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Logistics</span></NavLink>
              <NavLink to="/dashboards/hospital-management" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Hospital Management</span></NavLink>
              <NavLink to="/dashboards/school-management" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">School Management</span></NavLink>
              <NavLink to="/dashboards/lms-analytics" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">LMS Analytics</span></NavLink>
              <NavLink to="/dashboards/hotel-management" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Hotel Management</span></NavLink>
              <NavLink to="/dashboards/restaurant-pos" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Restaurant POS</span></NavLink>
              <NavLink to="/dashboards/food-delivery" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Food Delivery</span></NavLink>
              <NavLink to="/dashboards/travel-booking" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Travel & Booking</span></NavLink>
              <NavLink to="/dashboards/seo-analytics" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">SEO Analytics</span></NavLink>
              <NavLink to="/dashboards/crm" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">CRM</span></NavLink>
              <NavLink to="/dashboards/hrm" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">HRM</span></NavLink> */}
          </div> : null}
          <button type="button" className="dc-menu-toggle" onClick={toggleApplications} aria-expanded={applicationsOpen}>
            <AppWindow size={14} /><span className="dc-menu-label">Applications</span>
            <ChevronDown size={14} className={applicationsOpen ? "dc-menu-arrow" : "dc-menu-arrow rotated"} />
          </button>
          {applicationsOpen ? <div className="dc-submenu">
            <NavLink to="/loans/create" className="dc-menu-link" onClick={closeOnMobile}><span className="dc-menu-label">Create Loan Account</span></NavLink>
          </div> : null}
          <div className="dc-section-heading">Report</div>
        
          <NavLink to="/branch-aign-report" className="dc-menu-link" onClick={closeOnMobile}><ShoppingBag size={14} /><span className="dc-menu-label">Branch-Wise-EMP</span></NavLink>
          <NavLink to="/RoleReport" className="dc-menu-link" onClick={closeOnMobile}><Package size={14} /><span className="dc-menu-label">Role Reports</span></NavLink>
          <NavLink to="/ecommerce/orders" className="dc-menu-link" onClick={closeOnMobile}><ShoppingCart size={14} /><span className="dc-menu-label">Orders</span></NavLink>
          <NavLink to="/ecommerce/categories" className="dc-menu-link" onClick={closeOnMobile}><Layers size={14} /><span className="dc-menu-label">Categories</span></NavLink>
          <NavLink to="/ecommerce/reviews" className="dc-menu-link" onClick={closeOnMobile}><Star size={14} /><span className="dc-menu-label">Reviews</span></NavLink>
          <div className="dc-section-heading">BUSINESS INTELLIGENCE</div>
          <NavLink to="/bi/overview" className="dc-menu-link" onClick={closeOnMobile}><BarChart3 size={14} /><span className="dc-menu-label">BI Overview</span></NavLink>
          <NavLink to="/bi/data-sources" className="dc-menu-link" onClick={closeOnMobile}><Database size={14} /><span className="dc-menu-label">Data Sources</span></NavLink>
          <NavLink to="/bi/kpi-builder" className="dc-menu-link" onClick={closeOnMobile}><Activity size={14} /><span className="dc-menu-label">KPI Builder</span></NavLink>
          <NavLink to="/bi/insights" className="dc-menu-link" onClick={closeOnMobile}><ChartNoAxesCombined size={14} /><span className="dc-menu-label">Insights</span></NavLink>
          <div className="dc-section-heading">SALES ANALYTICS</div>
          <NavLink to="/sales/leads" className="dc-menu-link" onClick={closeOnMobile}><Users size={14} /><span className="dc-menu-label">Leads</span></NavLink>
          <NavLink to="/sales/deals" className="dc-menu-link" onClick={closeOnMobile}><BriefcaseBusiness size={14} /><span className="dc-menu-label">Deals</span></NavLink>
          <NavLink to="/sales/quotations" className="dc-menu-link" onClick={closeOnMobile}><FileText size={14} /><span className="dc-menu-label">Quotations</span></NavLink>
          <NavLink to="/sales/pipeline" className="dc-menu-link" onClick={closeOnMobile}><BarChart3 size={14} /><span className="dc-menu-label">Pipeline</span></NavLink>
          <div className="dc-section-heading">LOGISTICS</div>
          <NavLink to="/logistics/inventory" className="dc-menu-link" onClick={closeOnMobile}><Warehouse size={14} /><span className="dc-menu-label">Inventory</span></NavLink>
          <NavLink to="/logistics/stock-transfer" className="dc-menu-link" onClick={closeOnMobile}><ArrowLeftRight size={14} /><span className="dc-menu-label">Stock Transfer</span></NavLink>
          <NavLink to="/logistics/purchase-orders" className="dc-menu-link" onClick={closeOnMobile}><ClipboardList size={14} /><span className="dc-menu-label">Purchase Orders</span></NavLink>
          <NavLink to="/logistics/suppliers" className="dc-menu-link" onClick={closeOnMobile}><Users size={14} /><span className="dc-menu-label">Suppliers</span></NavLink>
          <NavLink to="/logistics/shipments" className="dc-menu-link" onClick={closeOnMobile}><Truck size={14} /><span className="dc-menu-label">Shipments</span></NavLink>
          <div className="dc-section-heading">CRM</div>
          <NavLink to="/crm/customer-segments" className="dc-menu-link" onClick={closeOnMobile}><Users size={14} /><span className="dc-menu-label">Customer Segments</span></NavLink>
          <NavLink to="/crm/companies" className="dc-menu-link" onClick={closeOnMobile}><BriefcaseBusiness size={14} /><span className="dc-menu-label">Companies</span></NavLink>
          <NavLink to="/crm/activities" className="dc-menu-link" onClick={closeOnMobile}><Activity size={14} /><span className="dc-menu-label">Activities</span></NavLink>
          <NavLink to="/crm/communications" className="dc-menu-link" onClick={closeOnMobile}><Bell size={14} /><span className="dc-menu-label">Calls & Emails</span></NavLink>
          <div className="dc-section-heading">PROJECT MANAGEMENT</div>
          <NavLink to="/projects" className="dc-menu-link" onClick={closeOnMobile}><FolderKanban size={14} /><span className="dc-menu-label">Projects</span></NavLink>
          <NavLink to="/tasks" className="dc-menu-link" onClick={closeOnMobile}><ClipboardList size={14} /><span className="dc-menu-label">Tasks</span></NavLink>
          <NavLink to="/team" className="dc-menu-link" onClick={closeOnMobile}><Users size={14} /><span className="dc-menu-label">Team</span></NavLink>
          <NavLink to="/timesheet" className="dc-menu-link" onClick={closeOnMobile}><CalendarDays size={14} /><span className="dc-menu-label">Timesheet</span></NavLink>
          <div className="dc-section-heading">FINANCE</div>
          <NavLink to="/accounts" className="dc-menu-link" onClick={closeOnMobile}><Wallet size={14} /><span className="dc-menu-label">Accounts</span></NavLink>
          <NavLink to="/transactions" className="dc-menu-link" onClick={closeOnMobile}><ArrowLeftRight size={14} /><span className="dc-menu-label">Transactions</span></NavLink>
          <NavLink to="/budgets" className="dc-menu-link" onClick={closeOnMobile}><BarChart3 size={14} /><span className="dc-menu-label">Budgets</span></NavLink>
          <NavLink to="/expenses" className="dc-menu-link" onClick={closeOnMobile}><CreditCard size={14} /><span className="dc-menu-label">Expenses</span></NavLink>
          <div className="dc-section-heading">ACCOUNTING</div>
          <NavLink to="/accounting/ledger" className="dc-menu-link" onClick={closeOnMobile}><BookOpen size={14} /><span className="dc-menu-label">Ledger</span></NavLink>
          <NavLink to="/accounting/invoices" className="dc-menu-link" onClick={closeOnMobile}><FileText size={14} /><span className="dc-menu-label">Invoices</span></NavLink>
          <NavLink to="/accounting/tax-reports" className="dc-menu-link" onClick={closeOnMobile}><FileBarChart size={14} /><span className="dc-menu-label">Tax Reports</span></NavLink>
          <NavLink to="/accounting/reconciliation" className="dc-menu-link" onClick={closeOnMobile}><ArrowLeftRight size={14} /><span className="dc-menu-label">Reconciliation</span></NavLink>
          <div className="dc-section-heading">BANKING</div>
          <NavLink to="/banking/accounts" className="dc-menu-link" onClick={closeOnMobile}><Landmark size={14} /><span className="dc-menu-label">Accounts</span></NavLink>
          <NavLink to="/banking/cards" className="dc-menu-link" onClick={closeOnMobile}><CreditCard size={14} /><span className="dc-menu-label">Cards</span></NavLink>
          <NavLink to="/banking/transfers" className="dc-menu-link" onClick={closeOnMobile}><ArrowLeftRight size={14} /><span className="dc-menu-label">Transfers</span></NavLink>
          <NavLink to="/loans" className="dc-menu-link" onClick={closeOnMobile}><Wallet size={14} /><span className="dc-menu-label">Loans</span></NavLink>
          <NavLink to="/banking/intl-wires" className="dc-menu-link" onClick={closeOnMobile}><Landmark size={14} /><span className="dc-menu-label">Intl Wires</span></NavLink>
          <div className="dc-section-heading">CRYPTO ANALYTICS</div>
          <NavLink to="/crypto/portfolio" className="dc-menu-link" onClick={closeOnMobile}><Wallet size={14} /><span className="dc-menu-label">Portfolio</span></NavLink>
          <NavLink to="/crypto/market-watch" className="dc-menu-link" onClick={closeOnMobile}><BarChart3 size={14} /><span className="dc-menu-label">Market Watch</span></NavLink>
          <NavLink to="/crypto/trends" className="dc-menu-link" onClick={closeOnMobile}><ChartNoAxesCombined size={14} /><span className="dc-menu-label">Trends</span></NavLink>
          <NavLink to="/crypto/vault" className="dc-menu-link" onClick={closeOnMobile}><ShieldCheck size={14} /><span className="dc-menu-label">Vault</span></NavLink>
          <div className="dc-section-heading">SUPPORT</div>
          <NavLink to="/settings" className="dc-menu-link" onClick={closeOnMobile}><Settings size={14} /><span className="dc-menu-label">Settings</span></NavLink>
          <NavLink to="/help" className="dc-menu-link" onClick={closeOnMobile}><CircleHelp size={14} /><span className="dc-menu-label">Help Center</span></NavLink>
        </div>

        <div className="dc-bottom">
          <div className="dc-storage">
            <div className="dc-storage-row"><strong>▣ Storage</strong><span>6.8 / 10 GB</span></div>
            <div className="dc-storage-track"><div className="dc-storage-progress" /></div>
            <small>Upgrade plan →</small>
          </div>
          <div className="dc-profile">
            <div className="dc-avatar">AH</div>
            <div className="dc-profile-copy"><strong>Amelia Hart</strong><small>Product Admin</small></div>
            <LogOut size={15} />
          </div>
        </div>
      </aside>
      {/* END: STATIC SIDEBAR */}

      {/* START: MAIN LAYOUT AND OUTLET */}
      <div className="dc-main">
        <header className="dc-topbar">
          <button className="dc-icon-button dc-mobile-menu" type="button" onClick={toggleSidebar} aria-label="Open sidebar">
            <Menu size={21} />
          </button>
          <label className="dc-search"><Search size={15} /><input placeholder="Search orders, customers..." /></label>
          <span className="dc-top-spacer" />
          <button type="button" className="dc-quick">+ Quick Create</button>
          <button type="button" className="dc-icon-button" aria-label="Notifications"><Bell size={17}/></button>
          <span className="dc-top-avatar"><UserRound size={18} /></span>
        </header>
        <main className="dc-outlet">
          <Outlet />
        </main>
      </div>
      {/* END: MAIN LAYOUT */}
    </div>
  );
}
