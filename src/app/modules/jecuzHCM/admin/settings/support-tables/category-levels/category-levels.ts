import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CategoryLevelService } from '@core/services/category-level.service';
import { CategoryLevelModel } from '@core/models/category-level.model';

@Component({
  selector: 'app-category-levels',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './category-levels.html',
  styleUrl: './category-levels.scss',
})
export class CategoryLevels implements OnInit {
  categoryLevelsList: CategoryLevelModel[] = [];
  filteredLevels: CategoryLevelModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private categoryLevelService: CategoryLevelService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadCategoryLevels();
  }

  loadCategoryLevels(): void {
    this.isLoading = true;
    this.categoryLevelService.getAll().subscribe({
      next: (response: any) => {
        let list: CategoryLevelModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        }

        this.categoryLevelsList = list;
        this.filteredLevels = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterLevels();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar níveis de categorias:', err);
        this.categoryLevelsList = [];
        this.filteredLevels = [];
        this.isLoading = false;
      },
    });
  }

  filterLevels(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredLevels = this.categoryLevelsList;
    } else {
      this.filteredLevels = this.categoryLevelsList.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string | undefined): void {
    if (id === undefined) return;
    this.router.navigate(['/hcm/configuracoes/niveis-categorias/editar', id]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.categoryLevelsList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.categoryLevelService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadCategoryLevels();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert('Não foi possível eliminar o nível de categoria.');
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
