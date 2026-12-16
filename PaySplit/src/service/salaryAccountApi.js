import api from "./api";

export const getSalaryAccount = async () => {
  return await api.get("/salary-account");
};


export const simulateSalaryCredit = async (data) => {
  return await api.post("/salary-account/simulate-credit", data);
};