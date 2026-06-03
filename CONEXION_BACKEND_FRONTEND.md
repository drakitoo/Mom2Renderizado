# 🚀 Guía de Ejecución - Frontend y Backend

## Paso 1: Abre 2 terminales

### Terminal 1 - Backend (NestJS)
```bash
cd backend
npm install  # Si es la primera vez
npm run start:dev
```

**Resultado esperado:**
```
Backend escuchando en http://localhost:3000
```

### Terminal 2 - Frontend (React + Vite)
```bash
npm install  # Si es la primera vez
npm run dev
```

**Resultado esperado:**
```
VITE v... ready in ... ms

➜  Local:   http://localhost:5173/
```

---

## ✅ Conexión Verificada

- ✅ Backend: http://localhost:3000
- ✅ Frontend: http://localhost:5173
- ✅ CORS habilitado en el backend
- ✅ Axios centralizado en `src/services/api.js`
- ✅ Componente Actividades conectado a la API

---

## 🧪 Prueba la Conexión

1. Abre http://localhost:5173 en el navegador
2. Ve a la página de Actividades
3. Intenta:
   - ➕ Agregar una tarea
   - ✅ Marcar como completada
   - 🗑️ Eliminar una tarea

Si ves los datos actualizándose, **¡La conexión está funcionando! ✨**

---

## 📋 Archivos Modificados

- ✅ Creado: `src/services/api.js` - Servicio centralizado de axios
- ✅ Actualizado: `src/pages/Actividades.jsx` - Usa el servicio de API

---

## 🔗 Estructura de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/actividades` | Obtener todas las tareas |
| POST | `/actividades` | Crear nueva tarea |
| PATCH | `/actividades/:id/completar` | Marcar tarea como completada |
| DELETE | `/actividades/:id` | Eliminar tarea |

