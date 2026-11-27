import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AcademicInstitutionService } from '@core/services/academic-institution.service';
import { AcademicInstitutionModel } from '@core/models/academic-institution.model';

@Component({
  selector: 'app-academic-institution',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './academic-institution.html',
  styleUrl: './academic-institution.scss',
})
export class AcademicInstitution implements OnInit {
  institutionList: AcademicInstitutionModel[] = [];
  filteredInstitutions: AcademicInstitutionModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private institutionService: AcademicInstitutionService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadInstitutions();
  }

  loadInstitutions(): void {
    this.isLoading = true;
    this.institutionService.getAll().subscribe({
      // Alterado de AcademicInstitutionModel[] para any para permitir a validação condicional abaixo
      next: (response: any) => {
        let list: AcademicInstitutionModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.institutionList = list;
        this.filteredInstitutions = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterInstitutions();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar instituições:', err);
        this.institutionList = [];
        this.filteredInstitutions = [];
        this.isLoading = false;
      },
    });
  }

  filterInstitutions(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredInstitutions = this.institutionList;
    } else {
      this.filteredInstitutions = this.institutionList.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)) ||
          (item.email && item.email.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate([
      '/hcm/configuracoes/instituicoes-academicas/editar',
      id,
    ]);
  }

  onDelete(id: number | string): void {
    const target = this.institutionList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionada';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.institutionService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadInstitutions();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert('Não foi possível eliminar a instituição académica.');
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
