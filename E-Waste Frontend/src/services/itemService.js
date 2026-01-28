import api from "./api"

// GET all e-waste items (USER / ADMIN / TECHNICIAN)

export const getAllItems = async () => {
  const res=await api.get("/items")
  return res.data
}
