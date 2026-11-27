import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { OvertimeService } from '@core/services/overtime.service';
import { OvertimeModel } from '@core/models/overtime.model';

@Component({
  selector: 'app-overtime',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './overtime.html',
  styleUrl: './overtime.scss',
})
export class Overtime implements OnInit {
  overtimeList: OvertimeModel[] = [];
  filteredOvertimes: OvertimeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private overtimeService: OvertimeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadOvertimes();
  }

  loadOvertimes(): void {
    this.isLoading = true;
    this.overtimeService.getAll().subscribe({
      next: (response: any) => {
        let list: OvertimeModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.overtimeList = list;
        this.filteredOvertimes = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterOvertimes();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar horas extraordinárias:', err);
        this.overtimeList = [];
        this.filteredOvertimes = [];
        this.isLoading = false;
      },
    });
  }

  filterOvertimes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredOvertimes = this.overtimeList;
    } else {
      this.filteredOvertimes = this.overtimeList.filter(
        (item) =>
          (item.remarks && item.remarks.toLowerCase().includes(term)) ||
          (item.overtimeType?.description &&
            item.overtimeType.description.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/horas-extraordinarias/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.overtimeList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target
      ? target.remarks || String(target.id)
      : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.overtimeService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadOvertimes();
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
