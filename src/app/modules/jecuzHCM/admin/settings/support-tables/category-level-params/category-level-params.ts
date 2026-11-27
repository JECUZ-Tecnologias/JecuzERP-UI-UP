import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CategoryLevelParamService } from '@core/services/category-level-param.service';
import { CategoryLevelParamModel } from '@core/models/category-level-param.model';
@Component({
  selector: 'app-category-level-params',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './category-level-params.html',
})
export class CategoryLevelParams implements OnInit {
  paramList: CategoryLevelParamModel[] = [];
  filteredParams: CategoryLevelParamModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteDesc: string = '';

  constructor(
    private paramService: CategoryLevelParamService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadParams();
  }

  loadParams(): void {
    this.isLoading = true;
    this.paramService.getAll().subscribe({
      next: (response: any) => {
        let list: CategoryLevelParamModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        }

        this.paramList = list;
        this.filteredParams = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterParams();
        }
      },
      error: (err) => {
        console.error('Erro ao obter parâmetros por nível:', err);
        this.isLoading = false;
      },
    });
  }

  filterParams(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredParams = this.paramList;
    } else {
      this.filteredParams = this.paramList.filter((item) =>
        item.description?.toLowerCase().includes(term),
      );
    }
  }

  onEdit(id: number | string | undefined): void {
    if (id === undefined) return;
    this.router.navigate(['/hcm/configuracoes/parametros-niveis/editar', id]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.paramList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteDesc = target?.description
      ? target.description
      : `Registo #${id}`;
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.paramService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadParams();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert('Erro ao tentar desvincular o parâmetro do nível.');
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
