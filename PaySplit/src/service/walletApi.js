import api from "./api";

export const getWalletCategories = async () => {
  return await api.get("/categories");
};

export const getWalletColors = async () => {
  return await api.get("/wallets/accent-colors");
};

export const createWallet = async (walletData) => {
  return await api.post("/wallets", walletData);
};

export const getWallets = async () => {
  return await api.get("/wallets");
};

export const deleteWallet = async (id) => {
  return await api.delete(`/wallets/${id}`);
};

export const getWalletById = async (id) => {
  return await api.get(`/wallets/${id}`);
};

export const getWalletTransactions = async (id, params = {}) => {
  return await api.get(`/wallets/${id}/transactions`, { params });
};

export const updateWallet = async (id, walletData) => {
  return await api.patch(`/wallets/${id}`, walletData);
};

export const moveWalletFunds = async (id, data) => {
  return await api.post(`/wallets/${id}/move`, data);
};
