import api from "./api"

// ================= AUTH =================

// Login
export const loginUser = async (payload) => {
  const res = await api.post("/login", payload)
  return res.data
}

// Register user
export const registerUser = async (payload) => {
  const res = await api.post("/user/register", payload)
  return res.data
}
