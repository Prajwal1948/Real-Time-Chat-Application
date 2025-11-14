// import axios from 'axios';
// const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000' });

// API.interceptors.request.use((cfg) => {
//   const token = localStorage.getItem('token');
//   if (token) cfg.headers.Authorization = `Bearer ${token}`;
//   return cfg;
// });

// export default API;

// frontend/src/api.js
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function request(endpoint, method = "GET", body) {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem("token");
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  // 🟢 Proper error and JSON handling
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    console.error("Server response is not valid JSON:", text);
    throw new Error("Invalid server response");
  }

  if (!res.ok) throw new Error(data.error || "Server error");
  return data;
}

const API = {
  get: (url) => request(url, "GET"),
  post: (url, body) => request(url, "POST", body),
};

export default API;
