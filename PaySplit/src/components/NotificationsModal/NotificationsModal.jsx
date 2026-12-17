import CustomModal from "../CustomModal/CustomModal";
import {
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../../service/notificationApi";
import { getNotificationText } from "../../utils/notificationText";

export default function NotificationsModal({
  notifications,
  onClose,
  onChange,
}) {
  const readOne = async (id) => {
    await markNotificationAsRead(id).catch(() => null);
    onChange();
  };

  const readAll = async () => {
    await markAllNotificationsAsRead().catch(() => null);
    onChange();
  };

  return (
    <CustomModal
      title="Notifications"
      subtitle="Your latest updates"
      onClose={onClose}
    >
      {notifications.length === 0 && <p>You are all caught up.</p>}

      {notifications.map((item) => (
        <p
          key={item.id}
          onClick={() => readOne(item.id)}
          style={{
            cursor: "pointer",
            fontWeight:
              item.read || item.isRead || item.readAt ? "normal" : "bold",
          }}
        >
          {getNotificationText(item)}
        </p>
      ))}

      {notifications.length > 0 && (
        <button type="button" onClick={readAll}>
          Mark all read
        </button>
      )}
    </CustomModal>
  );
}
