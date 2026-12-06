import api from "./api";

export async function getProperties() {
  const response = await api.get("properties/");
  return response.data;
}

export async function getProperty(id) {
  const response = await api.get(`properties/${id}/`);
  return response.data;
}