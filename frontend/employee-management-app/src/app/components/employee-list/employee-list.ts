import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService, Employee } from '../../services/employee';
import { DepartmentService, Department } from '../../services/department';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  departments: Department[] = [];
  filteredEmployees: Employee[] = [];
  searchTerm = '';
  selectedDepartment = '';
  loading = true;
  showForm = false;
  editingEmployee: Employee | null = null;

  newEmployee: Employee = {
    name: '',
    email: '',
    position: '',
    department_id: 0,
    salary: 0
  };

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService
  ) {}

  ngOnInit() {
    this.loadEmployees();
    this.loadDepartments();
  }

  loadEmployees() {
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.filteredEmployees = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar empleados:', error);
        this.loading = false;
      }
    });
  }

  loadDepartments() {
    this.departmentService.getDepartments().subscribe({
      next: (data) => {
        this.departments = data;
      },
      error: (error) => console.error('Error al cargar departamentos:', error)
    });
  }

  filterEmployees() {
    this.filteredEmployees = this.employees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                          emp.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                          emp.position.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesDepartment = !this.selectedDepartment || 
                               emp.department_id.toString() === this.selectedDepartment;
      
      return matchesSearch && matchesDepartment;
    });
  }

  openForm() {
    this.showForm = true;
    this.editingEmployee = null;
    this.newEmployee = {
      name: '',
      email: '',
      position: '',
      department_id: 0,
      salary: 0
    };
  }

  editEmployee(employee: Employee) {
    this.editingEmployee = employee;
    this.newEmployee = { ...employee };
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.editingEmployee = null;
  }

  saveEmployee() {
    if (this.editingEmployee && this.editingEmployee.id) {
      // Actualizar
      this.employeeService.updateEmployee(this.editingEmployee.id, this.newEmployee).subscribe({
        next: () => {
          this.loadEmployees();
          this.closeForm();
          alert('Empleado actualizado exitosamente');
        },
        error: (error) => {
          console.error('Error al actualizar:', error);
          alert('Error al actualizar empleado');
        }
      });
    } else {
      // Crear
      this.employeeService.createEmployee(this.newEmployee).subscribe({
        next: () => {
          this.loadEmployees();
          this.closeForm();
          alert('Empleado creado exitosamente');
        },
        error: (error) => {
          console.error('Error al crear:', error);
          alert('Error al crear empleado');
        }
      });
    }
  }

  deleteEmployee(id: number | undefined) {
    if (!id) return;
    
    if (confirm('¿Estás seguro de eliminar este empleado?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          this.loadEmployees();
          alert('Empleado eliminado exitosamente');
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
          alert('Error al eliminar empleado');
        }
      });
    }
  }
}