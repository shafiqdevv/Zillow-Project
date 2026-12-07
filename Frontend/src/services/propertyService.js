
import api from "./api";

// GET: Fetch all properties (with optional filters)
export async function getProperties(filters = {}) {
  const response = await api.get("properties/", {
    params: filters,
  });

  return response.data;
}

// GET: Fetch one property
export async function getProperty(id) {
  const response = await api.get(`properties/${id}/`);
  return response.data;
}

// POST: Create a property
export async function createProperty(data) {
  const response = await api.post("properties/", data);
  return response.data;
}

// PATCH: Update a property
export async function updateProperty(id, data) {
  const response = await api.patch(`properties/${id}/`, data);
  return response.data;
}

// DELETE: Delete a property
export async function deleteProperty(id) {
  const response = await api.delete(`properties/${id}/`);
  return response.data;
}
