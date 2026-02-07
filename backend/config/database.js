const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Ruta del archivo de base de datos
const dbPath = path.join(__dirname, '..', 'employee_management.db');

// Crear conexión
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Error al conectar con SQLite:', err.message);
  } else {
    console.log('✅ Conexión exitosa a SQLite');
    inicializarDB();
  }
});

// Crear tablas si no existen
const inicializarDB = () => {
  // Tabla de departamentos
  const crearTablaDepartamentos = `
    CREATE TABLE IF NOT EXISTS departments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;

  // Tabla de empleados
  const crearTablaEmpleados = `
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      position TEXT NOT NULL,
      department_id INTEGER,
      hire_date DATE DEFAULT CURRENT_DATE,
      salary REAL,
      avatar_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (department_id) REFERENCES departments(id)
    )
  `;

  // Crear tabla de departamentos
  db.run(crearTablaDepartamentos, (err) => {
    if (err) {
      console.error('❌ Error al crear tabla departments:', err.message);
    } else {
      console.log('✅ Tabla "departments" lista');
    }
  });

  // Crear tabla de empleados
  db.run(crearTablaEmpleados, (err) => {
    if (err) {
      console.error('❌ Error al crear tabla employees:', err.message);
    } else {
      console.log('✅ Tabla "employees" lista');
      insertarDatosIniciales();
    }
  });
};

// Insertar datos de ejemplo
const insertarDatosIniciales = () => {
  // Verificar si ya hay datos
  db.get('SELECT COUNT(*) as count FROM departments', (err, row) => {
    if (row.count === 0) {
      console.log('📝 Insertando datos de ejemplo...');
      
      // Insertar departamentos
      const insertDept = `INSERT INTO departments (name, description) VALUES (?, ?)`;
      
      db.run(insertDept, ['Desarrollo', 'Equipo de desarrollo de software']);
      db.run(insertDept, ['Recursos Humanos', 'Gestión de personal y talento']);
      db.run(insertDept, ['Ventas', 'Equipo comercial y ventas']);
      db.run(insertDept, ['Soporte Técnico', 'Atención y soporte a clientes'], () => {
        
        // Insertar empleados después de los departamentos
        const insertEmp = `INSERT INTO employees (name, email, position, department_id, hire_date, salary, avatar_url) VALUES (?, ?, ?, ?, ?, ?, ?)`;
        
        db.run(insertEmp, ['Carlos Mendez', 'carlos.mendez@empresa.com', 'Desarrollador Senior', 1, '2023-01-15', 2500000, 'https://i.pravatar.cc/150?img=12']);
        db.run(insertEmp, ['María González', 'maria.gonzalez@empresa.com', 'Desarrolladora Full Stack', 1, '2023-03-20', 2800000, 'https://i.pravatar.cc/150?img=5']);
        db.run(insertEmp, ['Juan Pérez', 'juan.perez@empresa.com', 'Desarrollador Junior', 1, '2024-06-10', 1800000, 'https://i.pravatar.cc/150?img=33']);
        db.run(insertEmp, ['Ana Silva', 'ana.silva@empresa.com', 'Gerente de RRHH', 2, '2022-08-01', 3200000, 'https://i.pravatar.cc/150?img=9']);
        db.run(insertEmp, ['Pedro Ramírez', 'pedro.ramirez@empresa.com', 'Reclutador', 2, '2023-11-15', 2000000, 'https://i.pravatar.cc/150?img=15']);
        db.run(insertEmp, ['Laura Torres', 'laura.torres@empresa.com', 'Ejecutiva de Ventas', 3, '2023-05-20', 2300000, 'https://i.pravatar.cc/150?img=10']);
        db.run(insertEmp, ['Diego Vargas', 'diego.vargas@empresa.com', 'Gerente de Ventas', 3, '2022-02-10', 3500000, 'https://i.pravatar.cc/150?img=52']);
        db.run(insertEmp, ['Sofía Castro', 'sofia.castro@empresa.com', 'Soporte Técnico Senior', 4, '2023-09-01', 2200000, 'https://i.pravatar.cc/150?img=16'], () => {
          console.log('✅ Datos de ejemplo insertados');
          console.log('👥 8 empleados creados en 4 departamentos');
        });
      });
    }
  });
};

module.exports = db;