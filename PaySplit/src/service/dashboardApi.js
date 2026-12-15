import api from "./api";

export const getDashboardSummary = async () => {
  return await api.get("/dashboard/summary");
};

export const getCashFlow = async () => {
  return await api.get("/dashboard/cash-flow");
};