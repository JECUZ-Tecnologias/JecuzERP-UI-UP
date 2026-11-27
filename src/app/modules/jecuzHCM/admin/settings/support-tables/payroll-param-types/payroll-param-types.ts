import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PayrollParamTypeService } from '@core/services/payroll-param-type.service';
import { PayrollParamTypeModel } from '@core/models/payroll-param-type.model';

@Component({
  selector: 'app-payroll-param-types',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './payroll-param-types.html',
})
export class PayrollParamTypes implements OnInit {
  typeList: PayrollParamTypeModel[] = [];
  filteredTypes: PayrollParamTypeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteDesc: string = '';

  constructor(
    private typeService: PayrollParamTypeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadParamTypes();
  }

  loadParamTypes(): void {
    this.isLoading = true;
    this.typeService.getAll().subscribe({
      next: (response: any) => {
        let list: PayrollParamTypeModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        }

        this.typeList = list;
        this.filteredTypes = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterTypes();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de parâmetros:', err);
        this.typeList = [];
        this.filteredTypes = [];
        this.isLoading = false;
      },
    });
  }

  filterTypes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredTypes = this.typeList;
    } else {
      this.filteredTypes = this.typeList.filter(
        (item) =>
          (item.description && item.description.toLowerCase().includes(term)) ||
          (item.code && item.code.toString().includes(term)),
      );
    }
  }

  onEdit(id: number | string | undefined): void {
    if (id === undefined) return;
    this.router.navigate([
      '/hcm/configuracoes/tipos-parametros-folha/editar',
      id,
    ]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.typeList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteDesc = target ? target.description : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.typeService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadParamTypes();
      },
      error: (err) => {
        console.error('Erro ao eliminar tipo:', err);
        this.isDeleting = false;
        alert(
          'Não foi possível eliminar o tipo de parâmetro. Certifique-se de que não existem verbas ativas vinculadas a ele.',
        );
      },
    });
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.itemToDeleteId = null;
    this.itemToDeleteDesc = '';
    this.isDeleting = false;
  }
}
