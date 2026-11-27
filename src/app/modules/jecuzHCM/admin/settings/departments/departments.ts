import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { OrganicStructureService } from '@core/services/organic-structure.service';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';
import { Department } from '@core/models';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './departments.html',
  styleUrl: './departments.scss',
})
export class Departments implements OnInit {
  departmentsList: Department[] = [];
  filteredDepartments: Department[] = [];
  searchTerm: string = '';

  isLoading: boolean = true; // Controlo exclusivo da tabela
  isDeleting: boolean = false; // Novo: Controlo exclusivo do botão do modal

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private organicStructureService: OrganicStructureService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.isLoading = true;
    this.organicStructureService.getAll().subscribe({
      next: (response: any) => {
        const list = this.apiUtils.extractData(response);
        this.departmentsList = list;
        this.filteredDepartments = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterDepartments();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar departamentos:', err);
        this.departmentsList = [];
        this.filteredDepartments = [];
        this.isLoading = false;
      },
    });
  }

  filterDepartments(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredDepartments = this.departmentsList;
    } else {
      this.filteredDepartments = this.departmentsList.filter(
        (d) =>
          (d.name && d.name.toLowerCase().includes(term)) ||
          (d.mainCode && d.mainCode.toLowerCase().includes(term)) ||
          (d.location && d.location.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/configuracoes/estrutura-organica/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.departmentsList.find((d) => d.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionada';
    this.isDeleting = false; // Garante que o botão entra ativo para clique
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true; // Ativa o spinner apenas no botão do modal
    this.organicStructureService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadDepartments();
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
