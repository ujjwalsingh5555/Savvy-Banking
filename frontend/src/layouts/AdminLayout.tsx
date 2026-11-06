import { useState } from "react";
import { PanelLeftOpen } from "lucide-react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(
    () => !window.matchMedia("(max-width: 720px)").matches,
  );

  function closeOnMobile() {
    if (window.matchMedia("(max-width: 720px)").matches) {
      setSidebarOpen(false);
    }
  }

  return (
    <div className={sidebarOpen ? "bank-layout sidebar-open" : "bank-layout"}>
      {sidebarOpen && (
        <>
          <button
            className="bank-overlay"
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          />
          <Sidebar
            onClose={() => setSidebarOpen(false)}
            onNavigate={closeOnMobile}
          />
        </>
      )}
      <div className="bank-main">
        <header className="bank-topbar">
          {!sidebarOpen && (
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <PanelLeftOpen size={19} />
            </button>
          )}
          <strong>Savvy Banking</strong>
          <span>Admin workspace</span>
        </header>
        {/* Router selected page ko is jagah render karta hai. */}
        <main className="bank-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
