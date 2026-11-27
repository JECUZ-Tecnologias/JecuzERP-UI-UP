import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DependentTypeService } from '@core/services/dependent-type.service';
import { DependentTypeModel } from '@core/models/dependent-type.model';

@Component({
  selector: 'app-dependent-type',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './dependent-type.html',
})
export class DependentType implements OnInit {
  list: DependentTypeModel[] = [];
  filteredList: DependentTypeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteDesc: string = '';

  constructor(
    private service: DependentTypeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (response: any) => {
        // Padrão robusto de verificação de resposta (Array, data ou content)
        let dataList: DependentTypeModel[] = [];
        if (Array.isArray(response)) dataList = response;
        else if (response?.data && Array.isArray(response.data))
          dataList = response.data;
        else if (response?.content && Array.isArray(response.content))
          dataList = response.content;

        this.list = dataList;
        this.filteredList = dataList;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de dependentes:', err);
        this.isLoading = false;
      },
    });
  }

  filterData(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredList = !term
      ? this.list
      : this.list.filter(
          (item) =>
            item.code.toLowerCase().includes(term) ||
            item.description.toLowerCase().includes(term),
        );
  }

  onEdit(id: number | string | undefined): void {
    if (id !== undefined) {
      this.router.navigate(['/hcm/configuracoes/tipo-dependente/editar', id]);
    }
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.list.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteDesc = target?.description || `Registo #${id}`;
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
    this.itemToDeleteDesc = '';
    this.isDeleting = false;
  }
}
