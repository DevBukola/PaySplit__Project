import api from "./api";

export const getCountries = async () => {
  return await api.get("kyc/countries");
};

export const getKycStatus = async () => {
  return await api.get("kyc/status");
};

export const saveKycProfile = async (countryCode, phoneNumber) => {
  return await api.put("kyc/profile", {
    countryCode,
    phoneNumber,
  });
};

export const verifyNigeriaIdentity = async (method, idNumber) => {
  return await api.post("kyc/identity/nigeria", {
    method,
    idNumber,
  });
};

export const verifyInternationalIdentity = async (formData) => {
  return await api.post("kyc/identity/international", formData);
};

export const submitLiveness = async (formData) => {
  return await api.post("kyc/liveness", formData);
};
