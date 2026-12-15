import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Search, Bell, Menu, X } from "lucide-react";
import "./AppNavbar.css";
import { useState, useEffect } from "react";

export default function AppNavbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);
  const firstName = localStorage.getItem("userFirstName");

  const isDashboardActive =
    location.pathname === "/kyc" || location.pathname.startsWith("/dashboard");
  // const isTransactionsActive =
  //   location.pathname === "/transactions" ||
  //   location.pathname.startsWith("/transactions");
  return (
    <div className="appLayout">
      <header className="appLayout__header">
        <div className="appLayout__brand">
          <span className="appLayout__logoMark" />
          <span className="appLayout__logoText">Paysplit</span>
        </div>

        <nav className={`appLayout__nav ${menuOpen ? "open" : ""}`}>
          <NavLink
            to="/dashboard"
            end
            className={`appLayout__link ${isDashboardActive ? "active" : ""}`}
          >
            Dashboard
          </NavLink>

          <NavLink to="/transactions" className="appLayout__link">
            Transactions
          </NavLink>

          <NavLink to="/wallet" className="appLayout__link">
            My Wallet
          </NavLink>

          <NavLink to="/split-rules" className="appLayout__link">
            Split Rules
          </NavLink>
        </nav>

        <div className="appLayout__actions">
          <button
            type="button"
            className="appLayout__iconButton"
            aria-label="Search"
          >
            <Search size={18} />
          </button>

          <button
            type="button"
            className="appLayout__iconButton"
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>

          <button
            type="button"
            className="appLayout__user"
            aria-label="Account"
          >
            <span className="appLayout__avatar" aria-hidden="true">
              {firstName.charAt(0).toUpperCase()}
            </span>
            <span className="appLayout__name">{firstName}</span>
          </button>
          <button
            type="button"
            className="appLayout__menuButton"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main className="appLayout__main">
        <Outlet />
      </main>
    </div>
  );
}
