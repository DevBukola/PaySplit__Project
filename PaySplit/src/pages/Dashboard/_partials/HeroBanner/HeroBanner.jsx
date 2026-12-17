import { useState, useEffect } from "react";
import { Bell, Plus, Upload } from "lucide-react";
import "./HeroBanner.css";
import {
  getNotifications,
  markAllNotificationsAsRead,
} from "../../../../service/notificationApi";
import { getNotificationText } from "../../../../utils/notificationText";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function getDay(day) {
  if (day > 3 && day < 21) return `${day}th`;
  const last = day % 10;
  if (last === 1) return `${day}st`;
  if (last === 2) return `${day}nd`;
  if (last === 3) return `${day}rd`;
  return `${day}th`;
}

function getDateParts() {
  const now = new Date();
  const weekday = now.toLocaleDateString("en-US", { weekday: "long" });
  const month = now.toLocaleDateString("en-US", { month: "long" });
  return {
    weekday,
    rest: `${month} ${getDay(now.getDate())}, ${now.getFullYear()}`,
  };
}

function HeroBanner({ onExport, onCreateWallet, onRunNow }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const { weekday, rest } = getDateParts();
  const current = notifications[activeIndex];
  const firstName = localStorage.getItem("userFirstName");

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await getNotifications();

        // console.log("Notifications:", response.data);
        setNotifications(response.data.data);
        setUnreadNotificationsCount(response.data.unreadCount);
      } catch (error) {
        console.log("Notification Error:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const handleMarkNotificationsRead = async () => {
    try {
      await markAllNotificationsAsRead();
      setUnreadNotificationsCount(0);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  return (
    <section className="heroBanner">
      <div className="heroBanner__welcome">
        <h1 className="heroBanner__greeting">
          {getGreeting()}, {firstName}!
        </h1>
        <p className="heroBanner__date">
          <span className="heroBanner__weekday">{weekday},</span> {rest}
        </p>
      </div>

      <div className="heroBanner__notifications">
        {/* these two are the faded cards behind the main one. */}
        <div className="heroBanner__card heroBanner__card--back2" />
        <div className="heroBanner__card heroBanner__card--back1" />

        <div className="heroBanner__card heroBanner__card--front">
          <div className="heroBanner__cardTop">
            <span className="heroBanner__cardTitle">
              <Bell size={14} />
              Notification
              {unreadNotificationsCount > 0 && (
                <span className="heroBanner__unreadCount">
                  {unreadNotificationsCount}
                </span>
              )}
            </span>
            {/* <button type="button" className="heroBanner__viewLink">
              View <ChevronRight size={16} />
            </button> */}

            {unreadNotificationsCount > 0 && (
              <button
                type="button"
                className="heroBanner__viewLink"
                onClick={handleMarkNotificationsRead}
              >
                Mark all read
              </button>
            )}
          </div>

          <p className="heroBanner__cardText">
            {loading
              ? "Loading notifications..."
              : current
                ? getNotificationText(current)
                : "You're all caught up. No new notifications."}
          </p>

          <div className="heroBanner__dots">
            {notifications.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show notification ${index + 1}`}
                className={
                  index === activeIndex
                    ? "heroBanner__dot heroBanner__dot--active"
                    : "heroBanner__dot"
                }
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="heroBanner__actions">
        <button
          type="button"
          className="heroBanner__btn heroBanner__btn--outline"
          onClick={onRunNow}
        >
          Run Now
        </button>
        <button
          type="button"
          className="heroBanner__btn heroBanner__btn--outline"
          onClick={onExport}
        >
          Export <Upload size={14} />
        </button>
        <button
          type="button"
          className="heroBanner__btn heroBanner__btn--primary"
          onClick={onCreateWallet}
        >
          <Plus size={14} /> Create Wallet
        </button>
      </div>
    </section>
  );
}

export default HeroBanner;
