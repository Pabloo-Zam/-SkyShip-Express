import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function enviarContacto(datos) {
  const response = await axios.post(`${API_URL}/contactos`, datos);
  return response.data;
}