import axios from 'axios';

// Crear una instancia de axios con la URL base del backend
const API = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Servicios para Actividades
export const actividades = {
  getAll: () => API.get('/actividades'),
  create: (data) => API.post('/actividades', data),
  completar: (id) => API.patch(`/actividades/${id}/completar`),
  eliminar: (id) => API.delete(`/actividades/${id}`),
};

export default API;
