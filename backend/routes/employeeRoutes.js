const express = require('express');
const router = express.Router();
const {
  obtenerEmpleados,
  obtenerEmpleadoPorId,
  obtenerEmpleadosPorDepartamento,
  crearEmpleado,
  actualizarEmpleado,
  eliminarEmpleado,
  obtenerEstadisticas
} = require('../controllers/employeeController');

// Rutas de empleados
router.get('/', obtenerEmpleados);                           // GET /api/employees
router.get('/stats', obtenerEstadisticas);                   // GET /api/employees/stats
router.get('/department/:departmentId', obtenerEmpleadosPorDepartamento); // GET /api/employees/department/1
router.get('/:id', obtenerEmpleadoPorId);                    // GET /api/employees/1
router.post('/', crearEmpleado);                             // POST /api/employees
router.put('/:id', actualizarEmpleado);                      // PUT /api/employees/1
router.delete('/:id', eliminarEmpleado);                     // DELETE /api/employees/1

module.exports = router;