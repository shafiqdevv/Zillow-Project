
import api from "./api";

export async function loginAdmin(username, password) {
  const response = await api.post("token/", {
    username,
    password,
  });

  localStorage.setItem("adminAccess", response.data.access);
  localStorage.setItem("adminRefresh", response.data.refresh);

  return response.data;
}

export function logoutAdmin() {
  localStorage.removeItem("adminAccess");
  localStorage.removeItem("adminRefresh");
}

export function isAdminLoggedIn() {
  return Boolean(localStorage.getItem("adminAccess"));
}
