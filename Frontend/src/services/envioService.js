import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerEnviosPorUsuario(usuarioId) {
  const response = await axios.get(`${API_URL}/envios/usuario/${usuarioId}`);
  return response.data;
}

export async function cotizarEnvio(datos) {
  const response = await axios.post(`${API_URL}/envios/cotizar`, datos);
  return response.data;
}

export async function crearEnvio(datos) {
  const response = await axios.post(`${API_URL}/envios`, datos);
  return response.data;
}