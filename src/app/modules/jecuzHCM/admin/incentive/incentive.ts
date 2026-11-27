// incentive.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IncentiveService } from '@core/services/incentive.service';
import { IncentiveModel } from '@core/models/incentive.model';

@Component({
  selector: 'app-incentive',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './incentive.html',
  styleUrl: './incentive.scss',
})
export class Incentive implements OnInit {
  incentiveList: IncentiveModel[] = [];
  filteredIncentives: IncentiveModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private incentiveService: IncentiveService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadIncentives();
  }

  loadIncentives(): void {
    this.isLoading = true;
    this.incentiveService.getAll().subscribe({
      next: (response: any) => {
        let list: IncentiveModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.incentiveList = list;
        this.filteredIncentives = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterIncentives();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar incentivos:', err);
        this.incentiveList = [];
        this.filteredIncentives = [];
        this.isLoading = false;
      },
    });
  }

  filterIncentives(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredIncentives = this.incentiveList;
    } else {
      this.filteredIncentives = this.incentiveList.filter(
        (item) =>
          (item.type && item.type.toLowerCase().includes(term)) ||
          (item.criteria && item.criteria.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/incentivos/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.incentiveList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target
      ? target.type || String(target.id)
      : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.incentiveService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadIncentives();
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
