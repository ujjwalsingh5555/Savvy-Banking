import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Landmark,
  LayoutDashboard,
  Users,
  Wallet,
  CreditCard,
  ArrowLeftRight,
  FileText,
  ChevronDown,
  Star,
  Database,
  Settings,
  PanelLeftClose,
} from "lucide-react";
import { dashboardPages, menuGroups } from "./menu";
import "./Sidebar.css";

const favorites = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    color: "teal",
  },
  { label: "Customers", path: "/customers", icon: Users, color: "blue" },
  { label: "Accounts", path: "/accounts", icon: Wallet, color: "gold" },
  { label: "Loans", path: "/loans", icon: CreditCard, color: "red" },
  {
    label: "Transactions",
    path: "/transactions",
    icon: ArrowLeftRight,
    color: "gold",
  },
  { label: "Reports", path: "/reports", icon: FileText, color: "green" },
];

type SidebarProps = {
  onClose: () => void;
  onNavigate: () => void;
};

export default function Sidebar({ onClose, onNavigate }: SidebarProps) {
  const [showFavorites, setShowFavorites] = useState(true);
  const [showDashboards, setShowDashboards] = useState(true);

  return (
    <aside
      className="bank-sidebar"
      id="bank-sidebar"
      aria-label="Banking sidebar"
    >
      <header className="bank-brand">
        <span className="bank-logo">
          <Landmark size={19} />
        </span>
        <strong>
          Savvy <span>Banking</span>
        </strong>
        <button type="button" onClick={onClose} aria-label="Close sidebar">
          <PanelLeftClose size={17} />
        </button>
      </header>

      <nav className="bank-nav" aria-label="Banking navigation">
        <button
          type="button"
          className="bank-favorites-heading"
          onClick={() => setShowFavorites(!showFavorites)}
          aria-expanded={showFavorites}
          aria-controls="bank-favorites"
        >
          <span>FAVORITES</span>
          <b>{favorites.length}</b>
          <ChevronDown size={14} />
        </button>

        <div
          id="bank-favorites"
          className="bank-favorites"
          hidden={!showFavorites}
        >
          {favorites.map((favorite) => {
            const Icon = favorite.icon;

            return (
              <NavLink
                key={favorite.path}
                to={favorite.path}
                end
                onClick={onNavigate}
              >
                <Star className="bank-star" size={11} />
                <span className={`bank-tile ${favorite.color}`}>
                  <Icon size={18} />
                </span>
                {favorite.label}
              </NavLink>
            );
          })}
        </div>

        <button
          type="button"
          className="bank-favorites-toggle"
          onClick={() => setShowFavorites(!showFavorites)}
          aria-expanded={showFavorites}
          aria-controls="bank-favorites"
        >
          {showFavorites ? "View less" : "View favorites"}{" "}
          <ChevronDown size={13} />
        </button>

        <p className="bank-section">MAIN</p>
        <button
          type="button"
          className="bank-menu-row"
          onClick={() => setShowDashboards(!showDashboards)}
          aria-expanded={showDashboards}
          aria-controls="bank-dashboards"
        >
          <LayoutDashboard size={16} /> <span>Dashboards</span>{" "}
          <ChevronDown size={14} />
        </button>
        <div
          id="bank-dashboards"
          className="bank-submenu"
          hidden={!showDashboards}
        >
          {dashboardPages.map((page) => (
            <NavLink key={page.path} to={page.path} end onClick={onNavigate}>
              <span>{page.label}</span>
              {page.label === "AI Analytics" && <b>NEW</b>}
            </NavLink>
          ))}
        </div>
        {favorites.slice(1, 5).map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              className="bank-menu-row"
              key={item.path}
              to={item.path}
              end
              onClick={onNavigate}
            >
              <Icon size={16} /> <span>{item.label}</span>
            </NavLink>
          );
        })}
        {menuGroups.map((group) => (
          <section key={group.title}>
            <p className="bank-section">{group.title}</p>
            {group.items.map((item) => (
              <NavLink
                className="bank-menu-row"
                key={item.path}
                to={item.path}
                end
                onClick={onNavigate}
              >
                <FileText size={16} /> <span>{item.label}</span>
              </NavLink>
            ))}
          </section>
        ))}
      </nav>

      <footer className="bank-sidebar-footer">
        <div className="bank-storage">
          <div>
            <Database size={15} />
            <strong>Storage</strong>
            <span>4.2 / 10 GB</span>
          </div>
          <progress value={4.2} max={10} aria-label="Storage used" />
          <small>Workspace storage</small>
        </div>
        <NavLink className="bank-profile" to="/profile" onClick={onNavigate}>
          <span className="bank-avatar">US</span>
          <span>
            <strong>Ujjwal Singh</strong>
            <small>Administrator</small>
          </span>
          <Settings size={16} />
        </NavLink>
      </footer>
    </aside>
  );
}
