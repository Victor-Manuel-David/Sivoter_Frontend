import { publicApi } from "./api";

export async function getCandidatos(skip = 0, limit = 100) {
  const response = await publicApi.get(`/candidatos?skip=${skip}&limit=${limit}`);
  return response.data;
}

export async function getCandidatoById(id) {
  const response = await publicApi.get(`/candidatos/${id}`);
  return response.data;
}

export async function createCandidato(data) {
  const response = await publicApi.post("/candidatos", data);
  return response.data;
}

export async function updateCandidato(id, data) {
  const response = await publicApi.put(`/candidatos/${id}`, data);
  return response.data;
}

export async function deleteCandidato(id) {
  await publicApi.delete(`/candidatos/${id}`);
}