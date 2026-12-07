import api from "./api";


export async function getProperties(status) {
  const response = await api.get("properties/", {
    params: {
      status: status,
    },
  });

  return response.data;
}

export async function getProperty(id) {
  const response = await api.get(`properties/${id}/`);
  return response.data;
}
