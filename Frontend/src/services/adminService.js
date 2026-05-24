import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerUsuarios() {
  const response = await axios.get(`${API_URL}/usuarios`);
  return response.data;
}

export async function obtenerEnviosAdmin() {
  const response = await axios.get(`${API_URL}/envios`);
  return response.data;
}

export async function actualizarUsuario(id, datos) {
  const response = await axios.put(`${API_URL}/usuarios/${id}`, datos);
  return response.data;
}

export async function actualizarEnvio(id, datos) {
  const response = await axios.put(`${API_URL}/envios/${id}`, datos);
  return response.data;
}

export async function eliminarUsuario(id) {
  const response = await axios.delete(`${API_URL}/usuarios/${id}`);
  return response.data;
}

export async function eliminarEnvio(id) {
  const response = await axios.delete(`${API_URL}/envios/${id}`);
  return response.data;
}