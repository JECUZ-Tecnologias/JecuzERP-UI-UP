import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TaxChargeService } from '@core/services/tax-charge.service';
import { TaxChargeModel } from '@core/models/tax-charge.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-tax-charge',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './tax-charge.html',
  styleUrl: './tax-charge.scss',
})
export class TaxCharge implements OnInit {
  taxChargeList: TaxChargeModel[] = [];
  filteredTaxCharges: TaxChargeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private taxChargeService: TaxChargeService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadTaxCharges();
  }

  loadTaxCharges(): void {
    this.isLoading = true;
    this.taxChargeService.getAll().subscribe({
      next: (response: any) => {
        const list: TaxChargeModel[] =
          this.apiUtils.extractData<TaxChargeModel>(response);
        this.taxChargeList = list;
        this.filteredTaxCharges = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterTaxCharges();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar taxas e encargos:', err);
        this.taxChargeList = [];
        this.filteredTaxCharges = [];
        this.isLoading = false;
      },
    });
  }

  filterTaxCharges(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredTaxCharges = this.taxChargeList;
    } else {
      this.filteredTaxCharges = this.taxChargeList.filter(
        (item) =>
          (item.taxCode && item.taxCode.toLowerCase().includes(term)) ||
          (item.taxName && item.taxName.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/configuracoes/taxas-encargos/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.taxChargeList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target
      ? target.taxName || target.taxCode
      : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.taxChargeService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadTaxCharges();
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
