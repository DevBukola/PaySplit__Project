import api from "./api";

export const getBanks = async () => {
  return await api.get("/banks");
};

export const resolveAccount = async (accountData) => {
  return await api.post("/beneficiaries/resolve", accountData);
};

export const createBeneficiary = async (beneficiaryData) => {
  return await api.post("/beneficiaries", beneficiaryData);
};

export const getBeneficiaries = async () => {
  return await api.get("/beneficiaries");
};

export const deleteBeneficiary = async (id) => {
  return await api.delete(`/beneficiaries/${id}`);
};