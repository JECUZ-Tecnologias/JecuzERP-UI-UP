import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AbsenceJustificationService } from '@core/services/absence-justification.service';
import { AbsenceJustificationModel } from '@core/models/absence-justification.model';

@Component({
  selector: 'app-absence-justification',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './absence-justification.html',
  styleUrl: './absence-justification.scss',
})
export class AbsenceJustification implements OnInit {
  list: AbsenceJustificationModel[] = [];
  filteredList: AbsenceJustificationModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private service: AbsenceJustificationService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (response: any) => {
        let items: AbsenceJustificationModel[] = [];

        if (Array.isArray(response)) {
          items = response;
        } else if (response && Array.isArray(response.data)) {
          items = response.data;
        } else if (response && Array.isArray(response.content)) {
          items = response.content;
        } else {
          items = [];
        }

        this.list = items;
        this.filteredList = items;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterItems();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar justificações de ausência:', err);
        this.list = [];
        this.filteredList = [];
        this.isLoading = false;
      },
    });
  }

  filterItems(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredList = this.list;
    } else {
      this.filteredList = this.list.filter(
        (item) => item.motive && item.motive.toLowerCase().includes(term),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/justificacoes-ausencia/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.list.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target
      ? target.motive || String(target.id)
      : 'Selecionado';
    this.isDeleting = false;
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
