import api from "./api";

export const loginUser = async (data) => {
  const res = await api.post("/auth/login", data);
  return res.data;   // ← IMPORTANT
};

export const registerUser = async (data) => {
  console.log("Register payload:", data); // 👈 ADD THIS

  const res = await api.post("/auth/register", data);
  return res.data;
};
export const getProfile = (token) =>
  api.get("/auth/profile", {
    headers: { Authorization: `Bearer ${token}` },
  });