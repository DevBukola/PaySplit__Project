import api from "./api";

export const getSalaryAccount = async () => {
  return await api.get("/salary-account");
};
