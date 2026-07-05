import axios from "axios";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original?._retry) {
      original._retry = true;
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) {
        const { data } = await axios.post(`${API_URL}/api/auth/refresh`, { refreshToken });
        localStorage.setItem("accessToken", data.accessToken);
        original.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(original);
      }
    }
    return Promise.reject(error);
  }
);

export function documentFileUrl(id: string, final = false) {
  const token = localStorage.getItem("accessToken");
  const query = new URLSearchParams();
  if (final) query.set("final", "true");
  if (token) query.set("access_token", token);
  return `${API_URL}/api/documents/${id}/file?${query.toString()}`;
}

export function documentDownloadUrl(id: string) {
  const token = localStorage.getItem("accessToken");
  const query = token ? `?access_token=${encodeURIComponent(token)}` : "";
  return `${API_URL}/api/documents/${id}/download${query}`;
}

export function publicFileUrl(token: string) {
  return `${API_URL}/api/public/sign/${token}/file`;
}
