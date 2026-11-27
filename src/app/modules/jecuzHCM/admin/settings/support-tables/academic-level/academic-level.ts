import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AcademicLevelService } from '@core/services/academic-level.service';
import { AcademicLevelModel } from '@core/models/academic-level.model';

@Component({
  selector: 'app-academic-level',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './academic-level.html',
  styleUrl: './academic-level.scss',
})
export class AcademicLevel implements OnInit {
  academicLevelList: AcademicLevelModel[] = [];
  filteredLevels: AcademicLevelModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private academicLevelService: AcademicLevelService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadAcademicLevels();
  }

  loadAcademicLevels(): void {
    this.isLoading = true;
    this.academicLevelService.getAll().subscribe({
      next: (response: any) => {
        let list: AcademicLevelModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.academicLevelList = list;
        this.filteredLevels = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterLevels();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar níveis académicos:', err);
        this.academicLevelList = [];
        this.filteredLevels = [];
        this.isLoading = false;
      },
    });
  }

  filterLevels(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredLevels = this.academicLevelList;
    } else {
      this.filteredLevels = this.academicLevelList.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/configuracoes/niveis-academicos/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.academicLevelList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.academicLevelService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadAcademicLevels();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert('Não foi possível eliminar o nível académico.');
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
