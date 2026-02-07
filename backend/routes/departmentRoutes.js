const express = require('express');
const router = express.Router();
const {
  obtenerDepartamentos,
  obtenerDepartamentoPorId,
  crearDepartamento,
  actualizarDepartamento,
  eliminarDepartamento
} = require('../controllers/departmentController');

// Rutas de departamentos
router.get('/', obtenerDepartamentos);              // GET /api/departments
router.get('/:id', obtenerDepartamentoPorId);       // GET /api/departments/1
router.post('/', crearDepartamento);                // POST /api/departments
router.put('/:id', actualizarDepartamento);         // PUT /api/departments/1
router.delete('/:id', eliminarDepartamento);        // DELETE /api/departments/1

module.exports = router;