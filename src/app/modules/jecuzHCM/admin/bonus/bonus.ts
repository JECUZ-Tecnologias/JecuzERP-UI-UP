import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { BonusService } from '@core/services/bonus.service';
import { BonusModel } from '@core/models/bonus.model';
@Component({
  selector: 'app-bonus',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './bonus.html',
  styleUrl: './bonus.scss',
})
export class Bonus implements OnInit {
  bonusList: BonusModel[] = [];
  filteredBonuses: BonusModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private bonusService: BonusService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadBonuses();
  }

  loadBonuses(): void {
    this.isLoading = true;
    this.bonusService.getAll().subscribe({
      next: (response: any) => {
        let list: BonusModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.bonusList = list;
        this.filteredBonuses = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterBonuses();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar bónus:', err);
        this.bonusList = [];
        this.filteredBonuses = [];
        this.isLoading = false;
      },
    });
  }

  filterBonuses(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredBonuses = this.bonusList;
    } else {
      this.filteredBonuses = this.bonusList.filter(
        (item) =>
          (item.type && item.type.toLowerCase().includes(term)) ||
          (item.referenceYear && String(item.referenceYear).includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/bonus/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.bonusList.find((item) => item.id === id);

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
    this.bonusService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadBonuses();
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
