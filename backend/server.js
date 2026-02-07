const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importar base de datos
require('./config/database');

// Importar rutas
const employeeRoutes = require('./routes/employeeRoutes');
const departmentRoutes = require('./routes/departmentRoutes');

// Crear la aplicación Express
const app = express();

// Configurar el puerto
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba principal
app.get('/', (req, res) => {
  res.json({ 
    mensaje: '🏢 API de Gestión de Empleados',
    version: '1.0.0',
    endpoints: {
      employees: {
        'GET /api/employees': 'Obtener todos los empleados',
        'GET /api/employees/stats': 'Obtener estadísticas',
        'GET /api/employees/:id': 'Obtener un empleado por ID',
        'GET /api/employees/department/:departmentId': 'Empleados por departamento',
        'POST /api/employees': 'Crear nuevo empleado',
        'PUT /api/employees/:id': 'Actualizar empleado',
        'DELETE /api/employees/:id': 'Eliminar empleado'
      },
      departments: {
        'GET /api/departments': 'Obtener todos los departamentos',
        'GET /api/departments/:id': 'Obtener un departamento por ID',
        'POST /api/departments': 'Crear nuevo departamento',
        'PUT /api/departments/:id': 'Actualizar departamento',
        'DELETE /api/departments/:id': 'Eliminar departamento'
      }
    }
  });
});

// Usar las rutas
app.use('/api/employees', employeeRoutes);
app.use('/api/departments', departmentRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`👥 API Empleados: http://localhost:${PORT}/api/employees`);
  console.log(`🏢 API Departamentos: http://localhost:${PORT}/api/departments`);
});
