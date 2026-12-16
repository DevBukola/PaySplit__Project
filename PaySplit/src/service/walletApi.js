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