import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { VacationService } from '@core/services/vacation.service';
import { VacationModel } from '@core/models/vacation.model';

@Component({
  selector: 'app-vacation',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './vacation.html',
  styleUrl: './vacation.scss',
})
export class Vacation implements OnInit {
  vacationList: VacationModel[] = [];
  filteredVacations: VacationModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private vacationService: VacationService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadVacations();
  }

  loadVacations(): void {
    this.isLoading = true;
    this.vacationService.getAll().subscribe({
      next: (response: any) => {
        let list: VacationModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.vacationList = list;
        this.filteredVacations = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterVacations();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar férias:', err);
        this.vacationList = [];
        this.filteredVacations = [];
        this.isLoading = false;
      },
    });
  }

  filterVacations(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredVacations = this.vacationList;
    } else {
      this.filteredVacations = this.vacationList.filter(
        (item) => item.id && String(item.id).toLowerCase().includes(term),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/ferias/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.vacationList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? String(target.id) : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.vacationService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadVacations();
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
