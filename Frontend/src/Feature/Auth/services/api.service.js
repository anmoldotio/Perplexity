import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:3000/api/auth",
  withCredentials: true,
});

export const register = (username, email, password) => {
  return API.post("/register", {
    username,
    email,
    password,
  });
};

export const login = (email, password) => {
  return API.post("/login", {
    email,
    password,
  });
};

export const otpVerify = (otp) => {
  return API.post("/otp-verification", {
    otp,
  });
};
