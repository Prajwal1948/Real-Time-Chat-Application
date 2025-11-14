// import API from './api';

// export async function register(payload) {
//   const r = await API.post('/auth/register', payload);
//   localStorage.setItem('token', r.data.token);
//   return r.data;
// }
// export async function login(payload) {
//   const r = await API.post('/auth/login', payload);
//   localStorage.setItem('token', r.data.token);
//   return r.data;
// }
// export function logout() {
//   localStorage.removeItem('token');
// }
// export function getToken() { return localStorage.getItem('token'); }


// Utility functions for handling auth token
export const getToken = () => localStorage.getItem("token");
export const setToken = (token) => localStorage.setItem("token", token);
export const clearToken = () => localStorage.removeItem("token");

