import api from "./api";

export const getIncome = async () => {
  return await api.get("/setup/income");
};

export const saveIncome = async (incomeData) => {
  return await api.put("/setup/income", incomeData);
};
