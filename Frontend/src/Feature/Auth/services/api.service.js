import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:3000/api/auth/",
  withCredentials: true,
});

export async function register({ username, email, password }) {
  const respones = await api.post("/register", {
    username,
    email,
    password,
  });

  return respones.data;
}

export async function login({ email, password }) {
  const respones = await api.post("/login", {
    email,
    password,
  });

  return respones.data;
}
