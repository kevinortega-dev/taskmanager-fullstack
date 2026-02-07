const db = require('../config/database');

// Obtener todos los empleados con información del departamento
const obtenerEmpleados = (req, res) => {
  const query = `
    SELECT 
      e.*,
      d.name as department_name
    FROM employees e
    LEFT JOIN departments d ON e.department_id = d.id
    ORDER BY e.name
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener empleados' });
    }
    res.json(rows);
  });
};

// Obtener un empleado por ID
const obtenerEmpleadoPorId = (req, res) => {
  const { id } = req.params;
  const query = `
    SELECT 
      e.*,
      d.name as department_name
    FROM employees e
    LEFT JOIN departments d ON e.department_id = d.id
    WHERE e.id = ?
  `;
  
  db.get(query, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener empleado' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }
    res.json(row);
  });
};

// Obtener empleados por departamento
const obtenerEmpleadosPorDepartamento = (req, res) => {
  const { departmentId } = req.params;
  const query = `
    SELECT 
      e.*,
      d.name as department_name
    FROM employees e
    LEFT JOIN departments d ON e.department_id = d.id
    WHERE e.department_id = ?
    ORDER BY e.name
  `;
  
  db.all(query, [departmentId], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener empleados' });
    }
    res.json(rows);
  });
};

// Crear un nuevo empleado
const crearEmpleado = (req, res) => {
  const { name, email, position, department_id, hire_date, salary, avatar_url } = req.body;
  
  if (!name || !email || !position) {
    return res.status(400).json({ error: 'Nombre, email y cargo son obligatorios' });
  }
  
  const query = `
    INSERT INTO employees (name, email, position, department_id, hire_date, salary, avatar_url) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.run(query, [
    name, 
    email, 
    position, 
    department_id || null, 
    hire_date || new Date().toISOString().split('T')[0],
    salary || null,
    avatar_url || `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
  ], function(err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(400).json({ error: 'Ya existe un empleado con ese email' });
      }
      return res.status(500).json({ error: 'Error al crear empleado' });
    }
    res.status(201).json({
      id: this.lastID,
      name,
      email,
      position,
      mensaje: 'Empleado creado exitosamente'
    });
  });
};

// Actualizar un empleado
const actualizarEmpleado = (req, res) => {
  const { id } = req.params;
  const { name, email, position, department_id, hire_date, salary, avatar_url } = req.body;
  
  const query = `
    UPDATE employees 
    SET name = ?, email = ?, position = ?, department_id = ?, hire_date = ?, salary = ?, avatar_url = ?
    WHERE id = ?
  `;
  
  db.run(query, [name, email, position, department_id, hire_date, salary, avatar_url, id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error al actualizar empleado' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }
    res.json({ mensaje: 'Empleado actualizado exitosamente' });
  });
};

// Eliminar un empleado
const eliminarEmpleado = (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM employees WHERE id = ?';
  
  db.run(query, [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error al eliminar empleado' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }
    res.json({ mensaje: 'Empleado eliminado exitosamente' });
  });
};

// Obtener estadísticas
const obtenerEstadisticas = (req, res) => {
  const queries = {
    totalEmpleados: 'SELECT COUNT(*) as total FROM employees',
    totalDepartamentos: 'SELECT COUNT(*) as total FROM departments',
    salarioPromedio: 'SELECT AVG(salary) as promedio FROM employees WHERE salary IS NOT NULL',
    empleadosPorDepartamento: `
      SELECT 
        d.name as departamento,
        COUNT(e.id) as cantidad
      FROM departments d
      LEFT JOIN employees e ON d.id = e.department_id
      GROUP BY d.id, d.name
    `
  };
  
  const estadisticas = {};
  
  db.get(queries.totalEmpleados, [], (err, row) => {
    estadisticas.totalEmpleados = row.total;
    
    db.get(queries.totalDepartamentos, [], (err, row) => {
      estadisticas.totalDepartamentos = row.total;
      
      db.get(queries.salarioPromedio, [], (err, row) => {
        estadisticas.salarioPromedio = row.promedio ? Math.round(row.promedio) : 0;
        
        db.all(queries.empleadosPorDepartamento, [], (err, rows) => {
          estadisticas.empleadosPorDepartamento = rows;
          res.json(estadisticas);
        });
      });
    });
  });
};

module.exports = {
  obtenerEmpleados,
  obtenerEmpleadoPorId,
  obtenerEmpleadosPorDepartamento,
  crearEmpleado,
  actualizarEmpleado,
  eliminarEmpleado,
  obtenerEstadisticas
};