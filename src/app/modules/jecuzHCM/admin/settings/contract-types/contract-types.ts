import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ContractTypeService } from '@core/services/contract-type.service';
import { ContractTypeModel } from '@core/models/contract-type.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-contract-types',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './contract-types.html',
  styleUrl: './contract-types.scss',
})
export class ContractTypes implements OnInit {
  contractTypeList: ContractTypeModel[] = [];
  filteredTypes: ContractTypeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteDescription: string = '';

  constructor(
    private contractTypeService: ContractTypeService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadContractTypes();
  }
  loadContractTypes(): void {
    this.isLoading = true;
    this.contractTypeService.getAll().subscribe({
      next: (response: any) => {
        const list = this.apiUtils.extractData(response);
        this.contractTypeList = list;
        this.filteredTypes = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterTypes();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de contratos:', err);
        this.contractTypeList = [];
        this.filteredTypes = [];
        this.isLoading = false;
      },
    });
  }

  filterTypes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredTypes = this.contractTypeList;
    } else {
      this.filteredTypes = this.contractTypeList.filter(
        (item) =>
          (item.description && item.description.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string | undefined): void {
    if (id === undefined) return;
    this.router.navigate(['/hcm/configuracoes/tipos-contratos/editar', id]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.contractTypeList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteDescription = target
      ? (target.description ?? 'Selecionado')
      : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.contractTypeService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadContractTypes();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert('Não foi possível eliminar o tipo de contrato.');
      },
    });
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.itemToDeleteId = null;
    this.itemToDeleteDescription = '';
    this.isDeleting = false;
  }
}
