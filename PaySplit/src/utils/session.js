export const saveSession = (accessToken, firstName) => {
  localStorage.setItem("accessToken", accessToken);
  localStorage.setItem("userFirstName", firstName);
};

export const clearSession = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("userFirstName");
};
