import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PayrollParamService } from '@core/services/payroll-param.service';
import { PayrollParamModel } from '@core/models/payroll-param.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-payroll-params',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './payroll-params.html',
})
export class PayrollParams implements OnInit {
  paramList: PayrollParamModel[] = [];
  filteredParams: PayrollParamModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private payrollParamService: PayrollParamService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadParams();
  }

  loadParams(): void {
    this.isLoading = true;
    this.payrollParamService.getAll().subscribe({
      next: (response: any) => {
        const list: PayrollParamModel[] =
          this.apiUtils.extractData<PayrollParamModel>(response);
        this.paramList = list;
        this.filteredParams = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterParams();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar parâmetros salariais:', err);
        this.paramList = [];
        this.filteredParams = [];
        this.isLoading = false;
      },
    });
  }

  filterParams(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredParams = this.paramList;
    } else {
      this.filteredParams = this.paramList.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string | undefined): void {
    if (id === undefined) return;
    this.router.navigate(['/hcm/configuracoes/parametros-folha/editar', id]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.paramList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.payrollParamService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadParams();
      },
      error: (err) => {
        console.error('Erro ao eliminar verba:', err);
        this.isDeleting = false;
        alert(
          'Impossível eliminar o parâmetro. Verifique se ele não está vinculado a algum escalão ativo.',
        );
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
