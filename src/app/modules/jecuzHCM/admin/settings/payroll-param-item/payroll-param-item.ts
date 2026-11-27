import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PayrollParamItemService } from '@core/services/payroll-param-item.service';
import { PayrollParamItemModel } from '@core/models/payroll-param-item.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-payroll-param-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './payroll-param-item.html',
  styleUrl: './payroll-param-item.scss',
})
export class PayrollParamItem implements OnInit {
  itemList: PayrollParamItemModel[] = [];
  filteredItems: PayrollParamItemModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private payrollParamItemService: PayrollParamItemService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.isLoading = true;
    this.payrollParamItemService.getAll().subscribe({
      next: (response: any) => {
        const list: PayrollParamItemModel[] =
          this.apiUtils.extractData<PayrollParamItemModel>(response);
        this.itemList = list;
        this.filteredItems = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterItems();
        }
      },
      error: (err) => {
        console.error(
          'Erro ao carregar itens de parâmetros de processamento:',
          err,
        );
        this.itemList = [];
        this.filteredItems = [];
        this.isLoading = false;
      },
    });
  }
  filterItems(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredItems = this.itemList;
    } else {
      this.filteredItems = this.itemList.filter(
        (item) => item.id && String(item.id).toLowerCase().includes(term),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate([
      '/hcm/configuracoes/itens-parametros-folha/editar',
      id,
    ]);
  }

  onDelete(id: number | string): void {
    const target = this.itemList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? String(target.id) : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.payrollParamItemService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadItems();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert(
          'Não foi possível eliminar o registo. Verifique se existem dependências ativas.',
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
