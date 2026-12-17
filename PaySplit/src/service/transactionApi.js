import api from "./api";

export const getTransactions = async (params = {}) => {
  return await api.get("/transactions", { params });
};

export const exportTransactions = async () => {
  return await api.get("/transactions/export", { responseType: "blob" });
};
