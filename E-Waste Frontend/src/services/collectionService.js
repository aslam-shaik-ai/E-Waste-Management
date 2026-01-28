import api from "./api"

// ================= USER =================

export const createCollection=async(payload)=>
  api.post("/collection", payload).then(res=> res.data)

export const getMyCollections = async() =>
  await api.get("/userCollection").then(res => res.data)

export const getCollectionById = (id) =>
  api.get(`/collection/${id}`).then(res => res.data)


// ================= ADMIN =================

export const getAllCollections = () =>
  api.get("/collections").then(res => res.data)

export const getAllTechnicians = () =>
  api.get("/users/technicians").then(res => res.data)

export const assignTechnician = (collectionId, payload) =>
  api.put(`/collection/assign/${collectionId}`, payload)

// ================= TECHNICIAN =========s========

// get assigned collections

export const getAssignedCollections = () =>
  api.get("/collections/assigned").then(res => res.data)

export const pickCollection = (collectionId) =>
  api.put(`/collection/pick/${collectionId}`)

export const completeCollection = (collectionId) =>
  api.put(`/collection/complete/${collectionId}`)
