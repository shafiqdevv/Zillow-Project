
import api from "./api";

// GET: Fetch all users
export async function getUsers() {
  const response = await api.get("users/");

  return response.data;
}

// DELETE: Delete one user
export async function deleteUser(id) {
  const response = await api.delete(`users/${id}/`);

  return response.data;
}
