import api from "./api";

export const getSetupProgress = async () => {
  return await api.get("/setup/progress");
};