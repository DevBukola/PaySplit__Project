import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Search, Bell, Menu, X } from "lucide-react";
import "./AppNavbar.css";
import { useState, useEffect } from "react";
import ConfirmModal from "../ConfirmModal/ConfirmModal";
import { logout } from "../../service/authApi";
import { clearSession } from "../../utils/session";
import { getNotifications } from "../../service/notificationApi";
import NotificationsModal from "../NotificationsModal/NotificationsModal";

export default function AppNavbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [accountOpen, setAccountOpen] = useState(false);
  const [showSignOut, setShowSignOut] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  const loadNotifications = () => {
    getNotifications()
      .then((response) => {
        setNotifications(response.data.data || []);
        setUnread(response.data.unreadCount || 0);
      })
      .catch((error) => console.log(error.response?.data));
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleSignOut = async () => {
    setSigningOut(true);
    await logout().catch(() => null);
    clearSession();
    navigate("/", { replace: true });
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);
  const firstName = localStorage.getItem("userFirstName") || "";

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

          <NavLink to="/destinations" className="appLayout__link">
            Destinations
          </NavLink>

          <NavLink to="/split_rules" className="appLayout__link">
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
            onClick={() => setShowNotifications(true)}
          >
            <Bell size={18} />
            {unread > 0 && <span className="appLayout__badge">{unread}</span>}
          </button>

          <div className="appLayout__account">
            <button
              type="button"
              className="appLayout__user"
              aria-label="Account"
              aria-expanded={accountOpen}
              onClick={() => setAccountOpen(!accountOpen)}
            >
              <span className="appLayout__avatar" aria-hidden="true">
                {firstName.charAt(0).toUpperCase()}
              </span>
              <span className="appLayout__name">{firstName}</span>
            </button>

            {accountOpen && (
              <div className="appLayout__menu">
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    setShowSignOut(true);
                  }}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>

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
      {showSignOut && (
        <ConfirmModal
          title="Sign out of Paysplit?"
          message="You will need to sign in again to access your account."
          confirmLabel="Sign out"
          loadingLabel="Signing out..."
          onConfirm={handleSignOut}
          onCancel={() => setShowSignOut(false)}
          loading={signingOut}
        />
      )}

      {showNotifications && (
        <NotificationsModal
          notifications={notifications}
          onClose={() => setShowNotifications(false)}
          onChange={loadNotifications}
        />
      )}
    </div>
  );
}
