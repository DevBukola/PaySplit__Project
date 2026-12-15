import api from "./api";

export const getTransactions = async (params = {}) => {
  return await api.get("/transactions", { params });
};
