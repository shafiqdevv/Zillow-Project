
import api from "./api";

// GET: Fetch all tags
export async function getTags() {
  const response = await api.get("tags/");
  return response.data;
}

// GET: Fetch one tag
export async function getTag(id) {
  const response = await api.get(`tags/${id}/`);
  return response.data;
}

// POST: Create a tag
export async function createTag(data) {
  const response = await api.post("tags/", data);
  return response.data;
}

// PATCH: Update a tag
export async function updateTag(id, data) {
  const response = await api.patch(`tags/${id}/`, data);
  return response.data;
}

// DELETE: Delete a tag
export async function deleteTag(id) {
  const response = await api.delete(`tags/${id}/`);
  return response.data;
}

// GET: Fetch tagged properties
export async function getTaggedProperties() {
  const response = await api.get("tags/properties/");
  return response.data;
}

// POST: Assign a tag to a property
export async function assignTagToProperty(data) {
  const response = await api.post("tags/properties/", data);
  return response.data;
}

// DELETE: Remove a tag assignment
export async function removeTagFromProperty(id) {
  const response = await api.delete(`tags/properties/${id}/`);
  return response.data;
}
