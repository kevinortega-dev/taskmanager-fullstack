import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartmentService, Department } from '../../services/department';

@Component({
  selector: 'app-department-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './department-list.html',
  styleUrl: './department-list.css'
})
export class DepartmentListComponent implements OnInit {
  departments: Department[] = [];
  loading = true;
  showForm = false;
  editingDepartment: Department | null = null;

  newDepartment: Department = {
    name: '',
    description: ''
  };

  constructor(private departmentService: DepartmentService) {}

  ngOnInit() {
    this.loadDepartments();
  }

  loadDepartments() {
    this.departmentService.getDepartments().subscribe({
      next: (data) => {
        this.departments = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar departamentos:', error);
        this.loading = false;
      }
    });
  }

  openForm() {
    this.showForm = true;
    this.editingDepartment = null;
    this.newDepartment = { name: '', description: '' };
  }

  editDepartment(dept: Department) {
    this.editingDepartment = dept;
    this.newDepartment = { ...dept };
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.editingDepartment = null;
  }

  saveDepartment() {
    if (this.editingDepartment && this.editingDepartment.id) {
      this.departmentService.updateDepartment(this.editingDepartment.id, this.newDepartment).subscribe({
        next: () => {
          this.loadDepartments();
          this.closeForm();
          alert('Departamento actualizado exitosamente');
        },
        error: (error) => {
          console.error('Error:', error);
          alert('Error al actualizar departamento');
        }
      });
    } else {
      this.departmentService.createDepartment(this.newDepartment).subscribe({
        next: () => {
          this.loadDepartments();
          this.closeForm();
          alert('Departamento creado exitosamente');
        },
        error: (error) => {
          console.error('Error:', error);
          alert('Error al crear departamento');
        }
      });
    }
  }

  deleteDepartment(id: number | undefined) {
    if (!id) return;
    
    if (confirm('¿Estás seguro de eliminar este departamento?')) {
      this.departmentService.deleteDepartment(id).subscribe({
        next: () => {
          this.loadDepartments();
          alert('Departamento eliminado exitosamente');
        },
        error: (error) => {
          console.error('Error:', error);
          alert(error.error?.error || 'Error al eliminar departamento');
        }
      });
    }
  }
}