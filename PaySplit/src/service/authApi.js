import api from "./api";

export const signup = async (firstName, lastName, email) => {
  return await api.post("auth/signup", {
    firstName,
    lastName,
    email,
  });
};

export const userLogin = async (email, password, rememberMe) => {
  return await api.post("auth/login", {
    email,
    password,
    rememberMe,
  });
};

export const verifyEmail = async ({ email, code }) => {
  return await api.post("auth/email/verify", {
    email,
    code,
  });
};

export const createPassword = async ({
  password,
  confirmPassword,
  setupToken,
}) => {
  return await api.post(
    "auth/password/set",
    {
      password,
      confirmPassword,
    },
    {
      headers: {
        Authorization: `Bearer ${setupToken}`,
      },
    },
  );
};

export const logout = async () => {
  return await api.post("auth/logout");
};
