import api from "./api";

export const getSplitRules = async () => {
  return await api.get("/split-rules");
};

export const getSplitRuleSummary = async () => {
  return await api.get("/split-rules/summary");
};

export const createSplitRule = async (ruleData) => {
  return await api.post("/split-rules", ruleData);
};

export const getSplitRuns = async () => {
  return await api.get("/split-runs", {
    params: {
      page: 1,
      limit: 10,
    },
  });
};

export const runSplit = async () => {
  return await api.post("/split-runs");
};

export const updateSplitRule = async (id, ruleData) => {
  return await api.patch(`/split-rules/${id}`, ruleData);
};
