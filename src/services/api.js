import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const publicApi = axios.create({
  baseURL: API_URL,
});

export async function getProtectedClient(getAccessTokenSilently) {
  const token = await getAccessTokenSilently({
    authorizationParams: {
      audience: import.meta.env.VITE_AUTH0_AUDIENCE,
    },
  });

  return axios.create({
    baseURL: API_URL,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}