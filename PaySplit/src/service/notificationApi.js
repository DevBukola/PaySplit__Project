import api from "./api";

export const getNotifications = async (
  page = 1,
  limit = 10,
  unreadOnly = false,
) => {
  return await api.get("/notifications", {
    params: {
      page,
      limit,
      unreadOnly,
    },
  });
};

export const markNotificationAsRead = async (id) => {
  return await api.post(`/notifications/${id}/read`);
};

export const markAllNotificationsAsRead = async () => {
  return await api.post("/notifications/read-all");
};
