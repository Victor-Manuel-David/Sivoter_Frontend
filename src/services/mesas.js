import { publicApi } from "./api";

export async function getMesas(skip = 0, limit = 100) {
  const response = await publicApi.get(`/mesas-votacion?skip=${skip}&limit=${limit}`);
  return response.data;
}

export async function getMesaById(id) {
  const response = await publicApi.get(`/mesas-votacion/${id}`);
  return response.data;
}

export async function createMesa(data) {
  const response = await publicApi.post("/mesas-votacion", data);
  return response.data;
}

export async function updateMesa(id, data) {
  const response = await publicApi.put(`/mesas-votacion/${id}`, data);
  return response.data;
}

export async function deleteMesa(id) {
  await publicApi.delete(`/mesas-votacion/${id}`);
}