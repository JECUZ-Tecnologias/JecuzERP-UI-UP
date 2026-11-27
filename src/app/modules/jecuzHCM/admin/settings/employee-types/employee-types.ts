import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { EmployeeTypeService } from '@core/services/employee-type.service';
import { EmployeeTypeModel } from '@core/models/employee-type.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-employee-types',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './employee-types.html',
  styleUrl: './employee-types.scss',
})
export class EmployeeTypes implements OnInit {
  employeeTypeList: EmployeeTypeModel[] = [];
  filteredTypes: EmployeeTypeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private employeeTypeService: EmployeeTypeService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadEmployeeTypes();
  }

  loadEmployeeTypes(): void {
    this.isLoading = true;
    this.employeeTypeService.getAll().subscribe({
      next: (response: any) => {
        const list: EmployeeTypeModel[] =
          this.apiUtils.extractData<EmployeeTypeModel>(response);
        this.employeeTypeList = list;
        this.filteredTypes = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterTypes();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de colaboradores:', err);
        this.employeeTypeList = [];
        this.filteredTypes = [];
        this.isLoading = false;
      },
    });
  }

  filterTypes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredTypes = this.employeeTypeList;
    } else {
      this.filteredTypes = this.employeeTypeList.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string | undefined): void {
    if (id === undefined) return;
    this.router.navigate(['/hcm/configuracoes/tipos-colaboradores/editar', id]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.employeeTypeList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.employeeTypeService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadEmployeeTypes();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert('Não foi possível eliminar o tipo de colaborador.');
      },
    });
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.itemToDeleteId = null;
    this.itemToDeleteName = '';
    this.isDeleting = false;
  }
}
