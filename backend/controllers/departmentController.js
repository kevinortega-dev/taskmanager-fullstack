const db = require('../config/database');

// Obtener todos los departamentos
const obtenerDepartamentos = (req, res) => {
  const query = `
    SELECT 
      d.*,
      COUNT(e.id) as employee_count
    FROM departments d
    LEFT JOIN employees e ON d.id = e.department_id
    GROUP BY d.id
    ORDER BY d.name
  `;
  
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener departamentos' });
    }
    res.json(rows);
  });
};

// Obtener un departamento por ID
const obtenerDepartamentoPorId = (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM departments WHERE id = ?';
  
  db.get(query, [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener departamento' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Departamento no encontrado' });
    }
    res.json(row);
  });
};

// Crear un nuevo departamento
const crearDepartamento = (req, res) => {
  const { name, description } = req.body;
  
  if (!name) {
    return res.status(400).json({ error: 'El nombre es obligatorio' });
  }
  
  const query = 'INSERT INTO departments (name, description) VALUES (?, ?)';
  
  db.run(query, [name, description || ''], function(err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(400).json({ error: 'Ya existe un departamento con ese nombre' });
      }
      return res.status(500).json({ error: 'Error al crear departamento' });
    }
    res.status(201).json({
      id: this.lastID,
      name,
      description,
      mensaje: 'Departamento creado exitosamente'
    });
  });
};

// Actualizar un departamento
const actualizarDepartamento = (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  
  const query = 'UPDATE departments SET name = ?, description = ? WHERE id = ?';
  
  db.run(query, [name, description, id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error al actualizar departamento' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Departamento no encontrado' });
    }
    res.json({ mensaje: 'Departamento actualizado exitosamente' });
  });
};

// Eliminar un departamento
const eliminarDepartamento = (req, res) => {
  const { id } = req.params;
  
  // Verificar si hay empleados en este departamento
  db.get('SELECT COUNT(*) as count FROM employees WHERE department_id = ?', [id], (err, row) => {
    if (row.count > 0) {
      return res.status(400).json({ 
        error: 'No se puede eliminar. Hay empleados asignados a este departamento.' 
      });
    }
    
    const query = 'DELETE FROM departments WHERE id = ?';
    
    db.run(query, [id], function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error al eliminar departamento' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Departamento no encontrado' });
      }
      res.json({ mensaje: 'Departamento eliminado exitosamente' });
    });
  });
};

module.exports = {
  obtenerDepartamentos,
  obtenerDepartamentoPorId,
  crearDepartamento,
  actualizarDepartamento,
  eliminarDepartamento
};