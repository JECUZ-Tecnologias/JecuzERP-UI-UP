import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MaritalStatusService } from '@core/services/marital-status.service';
import { MaritalStatusModel } from '@core/models/marital-status.model';

@Component({
  selector: 'app-marital-status',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './marital-status.html',
  styleUrl: './marital-status.scss',
})
export class MaritalStatus implements OnInit {
  maritalStatusList: MaritalStatusModel[] = [];
  filteredStatus: MaritalStatusModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private maritalStatusService: MaritalStatusService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadMaritalStatus();
  }

  loadMaritalStatus(): void {
    this.isLoading = true;
    this.maritalStatusService.getAll().subscribe({
      next: (response: any) => {
        let list: MaritalStatusModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.maritalStatusList = list;
        this.filteredStatus = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterStatus();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar estados civis:', err);
        this.maritalStatusList = [];
        this.filteredStatus = [];
        this.isLoading = false;
      },
    });
  }

  filterStatus(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredStatus = this.maritalStatusList;
    } else {
      this.filteredStatus = this.maritalStatusList.filter(
        (item) =>
          (item.description && item.description.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/configuracoes/estados-civis/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.maritalStatusList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.description : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.maritalStatusService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadMaritalStatus();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert('Não foi possível eliminar o estado civil.');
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
