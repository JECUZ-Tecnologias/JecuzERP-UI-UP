import { Component, OnInit } from '@angular/core';

import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StatusTypeService } from '@core/services/status-type.service';
import { StatusTypeModel } from '@core/models/status-type.model';

@Component({
  selector: 'app-status-type',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './status-type.html',
  styleUrl: './status-type.scss',
})
export class StatusType implements OnInit {
  statusTypes: StatusTypeModel[] = [];
  filteredStatusTypes: StatusTypeModel[] = [];
  searchTerm: string = '';
  isLoading = true;
  isDeleting = false;
  showDeleteModal = false;
  itemToDeleteId!: number | string;
  itemToDeleteName: string = '';

  constructor(
    private statusTypeService: StatusTypeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadStatusTypes();
  }

  loadStatusTypes(): void {
    this.isLoading = true;
    this.statusTypeService.getAll().subscribe({
      next: (response: any) => {
        let list: StatusTypeModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.statusTypes = list;
        this.filteredStatusTypes = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterStatusTypes();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de status:', err);
        this.isLoading = false;
      },
    });
  }

  filterStatusTypes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredStatusTypes = this.statusTypes.filter(
      (s) =>
        s.name?.toLowerCase().includes(term) ||
        s.code?.toLowerCase().includes(term),
    );
  }

  onEdit(id: number | string): void {
    this.router.navigate([`/hcm/configuracoes/tipos-status/editar/${id}`]);
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.isDeleting = false;
  }

  onDelete(id: number | string, name: string): void {
    this.itemToDeleteId = id;
    this.itemToDeleteName = name;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    this.isDeleting = true;
    this.statusTypeService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.statusTypes = this.statusTypes.filter(
          (s) => s.id !== this.itemToDeleteId,
        );
        this.filterStatusTypes();
        this.showDeleteModal = false;
        this.isDeleting = false;
      },
      error: () => {
        this.isDeleting = false;
        this.showDeleteModal = false;
      },
    });
  }
}
