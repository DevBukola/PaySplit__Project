export const getNotificationText = (item) =>
  item.text || item.message || item.title || item.body || "New notification";
