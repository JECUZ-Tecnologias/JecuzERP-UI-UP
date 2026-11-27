import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TaxChargeTypeService } from '@core/services/tax-charge-type.service';
import { TaxChargeTypeModel } from '@core/models/tax-charge-type.model';

@Component({
  selector: 'app-tax-charge-type',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './tax-charge-type.html',
  styleUrl: './tax-charge-type.scss',
})
export class TaxChargeType implements OnInit {
  taxChargeTypeList: TaxChargeTypeModel[] = [];
  filteredTaxChargeTypes: TaxChargeTypeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private taxChargeTypeService: TaxChargeTypeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadTaxChargeTypes();
  }

  loadTaxChargeTypes(): void {
    this.isLoading = true;
    this.taxChargeTypeService.getAll().subscribe({
      next: (response: any) => {
        let list: TaxChargeTypeModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.taxChargeTypeList = list;
        this.filteredTaxChargeTypes = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterTaxChargeTypes();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de encargos fiscais:', err);
        this.taxChargeTypeList = [];
        this.filteredTaxChargeTypes = [];
        this.isLoading = false;
      },
    });
  }

  filterTaxChargeTypes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredTaxChargeTypes = this.taxChargeTypeList;
    } else {
      this.filteredTaxChargeTypes = this.taxChargeTypeList.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate([
      '/hcm/configuracoes/tipos-encargos-fiscais/editar',
      id,
    ]);
  }

  onDelete(id: number | string): void {
    const target = this.taxChargeTypeList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.taxChargeTypeService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadTaxChargeTypes();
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
