import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
  withCredentials: false, // keep false unless using cookies
});

// ✅ SAFE STORAGE ACCESS (prevents SSR crash)
function getStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(key);
}

// ✅ CLEAN TENANT CHECK
function isValidTenantId(value: string | null) {
  if (!value) return false;
  if (value === "null" || value === "undefined") return false;
  if (value.trim() === "") return false;
  return true;
}

// ✅ REQUEST INTERCEPTOR
api.interceptors.request.use((config) => {
  const token = getStorage("token");
  const tenantId = getStorage("tenantId");

if (!config.headers) {
  config.headers = new axios.AxiosHeaders();
}

  // AUTH
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // TENANT
  if (isValidTenantId(tenantId)) {
    config.headers["x-tenant-id"] = tenantId!;
  } else {
    delete config.headers["x-tenant-id"];
  }

  return config;
});

// ✅ RESPONSE INTERCEPTOR (OPTIONAL BUT POWERFUL)
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const msg =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";

    console.log("API ERROR:", msg);

    return Promise.reject(error);
  }
);

export default api;
