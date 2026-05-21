import axios from "axios";

const API_URL = "http://localhost:4000/api/auth";

export async function registrarUsuario(datos) {
  const response = await axios.post(`${API_URL}/register`, datos);
  return response.data;
}

export async function loginUsuario(datos) {
  const response = await axios.post(`${API_URL}/login`, datos);
  return response.data;
}