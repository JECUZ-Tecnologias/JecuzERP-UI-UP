import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CategoryService } from '@core/services/category.service';
import { CategoryModel } from '@core/models/category.model';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories implements OnInit {
  categoryList: CategoryModel[] = [];
  filteredCategories: CategoryModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private categoryService: CategoryService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.isLoading = true;
    this.categoryService.getAll().subscribe({
      next: (response: any) => {
        let list: CategoryModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        }

        this.categoryList = list;
        this.filteredCategories = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterCategories();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar categorias profissionais:', err);
        this.categoryList = [];
        this.filteredCategories = [];
        this.isLoading = false;
      },
    });
  }

  filterCategories(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredCategories = this.categoryList;
    } else {
      this.filteredCategories = this.categoryList.filter(
        (item) =>
          (item.nome && item.nome.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string | undefined): void {
    if (id === undefined) return;
    this.router.navigate(['/hcm/configuracoes/categorias/editar', id]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.categoryList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.nome : 'Selecionada';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.categoryService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadCategories();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert(
          'Não foi possível eliminar a categoria. Verifique se existem dependências ativas.',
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
