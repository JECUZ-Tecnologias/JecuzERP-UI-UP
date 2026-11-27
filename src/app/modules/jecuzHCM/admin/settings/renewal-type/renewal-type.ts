import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ContractRenewalTypeService } from '@core/services/contract-renewal-type.service';
import { ContractRenewalTypeModel } from '@core/models/contract-renewal-type.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-renewal-type',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './renewal-type.html',
})
export class RenewalType implements OnInit {
  renewalList: ContractRenewalTypeModel[] = [];
  filteredList: ContractRenewalTypeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private renewalService: ContractRenewalTypeService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.renewalService.getAll().subscribe({
      next: (response: any) => {
        const list: ContractRenewalTypeModel[] =
          this.apiUtils.extractData<ContractRenewalTypeModel>(response);
        this.renewalList = list;
        this.filteredList = list;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de renovação:', err);
        this.renewalList = [];
        this.filteredList = [];
        this.isLoading = false;
      },
    });
  }

  filterData(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredList = this.renewalList;
    } else {
      this.filteredList = this.renewalList.filter(
        (item) =>
          (item.code && item.code.toLowerCase().includes(term)) ||
          (item.description && item.description.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string | undefined): void {
    if (id === undefined) return;
    this.router.navigate(['/hcm/configuracoes/tipos-renovacao/editar', id]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.renewalList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.description : 'Selecionado';
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.renewalService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadData();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert('Não foi possível eliminar este tipo de renovação.');
      },
    });
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.itemToDeleteId = null;
    this.isDeleting = false;
  }
}
