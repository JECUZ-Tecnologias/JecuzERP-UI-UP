import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { OvertimeTypeService } from '@core/services/overtime-type.service';
import { OvertimeTypeModel } from '@core/models/overtime-type.model';

@Component({
  selector: 'app-overtime-type',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './overtime-type.html',
  styleUrl: './overtime-type.scss',
})
export class OvertimeType implements OnInit {
  overtimeTypeList: OvertimeTypeModel[] = [];
  filteredOvertimeTypes: OvertimeTypeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private overtimeTypeService: OvertimeTypeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadOvertimeTypes();
  }

  loadOvertimeTypes(): void {
    this.isLoading = true;
    this.overtimeTypeService.getAll().subscribe({
      next: (response: any) => {
        let list: OvertimeTypeModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.overtimeTypeList = list;
        this.filteredOvertimeTypes = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterOvertimeTypes();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de horas extraordinárias:', err);
        this.overtimeTypeList = [];
        this.filteredOvertimeTypes = [];
        this.isLoading = false;
      },
    });
  }

  filterOvertimeTypes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredOvertimeTypes = this.overtimeTypeList;
    } else {
      this.filteredOvertimeTypes = this.overtimeTypeList.filter(
        (item) =>
          (item.code && item.code.toLowerCase().includes(term)) ||
          (item.description && item.description.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/configuracoes/tipos-horas-extras/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.overtimeTypeList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.code : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.overtimeTypeService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadOvertimeTypes();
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
