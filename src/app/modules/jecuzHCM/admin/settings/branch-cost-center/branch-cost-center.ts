import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { BranchCostCenterService } from '@core/services/branch-cost-center.service';
import { BranchCostCenterModel } from '@core/models/branch-cost-center.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-branch-cost-center',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './branch-cost-center.html',
})
export class BranchCostCenter implements OnInit {
  list: BranchCostCenterModel[] = [];
  filteredList: BranchCostCenterModel[] = [];
  searchTerm: string = '';

  isLoading = true;
  isDeleting = false;
  showDeleteModal = false;

  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  statusList: Record<string, string> = {
    true: 'Ativo',
    false: 'Inativo',
  };

  constructor(
    private service: BranchCostCenterService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (response: any) => {
        const dataList = Array.isArray(response)
          ? response
          : this.apiUtils.extractData(response);
        this.list = dataList;
        this.filteredList = dataList;
        this.isLoading = false;
      },
      error: () => (this.isLoading = false),
    });
  }

  filterData(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredList = !term
      ? this.list
      : this.list.filter(
          (item) =>
            (item.costCenterCode &&
              item.costCenterCode.toLowerCase().includes(term)) ||
            (item.name && item.name.toLowerCase().includes(term)),
        );
  }

  onEdit(id: number | string | undefined): void {
    if (id !== undefined)
      this.router.navigate(['/hcm/configuracoes/centros-custo/editar', id]);
  }

  getStatusLabel(active: boolean): string {
    return this.statusList[String(active)] ?? 'Desconhecido';
  }

  getStatusClass(active: boolean): string {
    return active ? 'bg-success' : 'bg-secondary';
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.list.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionado';
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;
    this.isDeleting = true;
    this.service.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadData();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
      },
    });
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.itemToDeleteId = null;
    this.isDeleting = false;
  }
}
