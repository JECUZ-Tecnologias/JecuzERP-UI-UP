import { Component, OnInit, inject } from '@angular/core';

import { RouterLink } from '@angular/router';
import { OrganicStructureService } from '@core/services/organic-structure.service';
import { OrganicStructureTypesService } from '@core/services/organic-structure-types.service';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';
import { OrganicStructureType } from '@core/models/organic-structure-type.model';
import { Department } from '@core/models';

@Component({
  selector: 'app-organic-structure-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './organic-structure-list.html',
  styleUrl: './organic-structure-list.scss',
})
export class OrganicStructureList implements OnInit {
  private organicStructureService = inject(OrganicStructureService);
  private structureTypesService = inject(OrganicStructureTypesService);
  private apiUtils = inject(ApiUtilsService);

  isLoading: boolean = false;
  structures: Department[] = [];
  structureTypes: OrganicStructureType[] = [];

  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  ngOnInit(): void {
    this.loadInitialData();
  }

  private loadInitialData(): void {
    this.isLoading = true;

    // 1. Carrega os tipos (Direção, Departamento...) para traduzir o branchTypeId
    this.structureTypesService.getAll().subscribe({
      next: (typeResponse: any) => {
        this.structureTypes = this.apiUtils.extractData(typeResponse);

        // 2. Carrega as estruturas cadastradas
        this.loadStructures();
      },
      error: (err) => {
        console.error('Error loading types:', err);
        this.structureTypes = [];
        this.isLoading = false;
      },
    });
  }

  loadStructures(): void {
    this.organicStructureService.getAll().subscribe({
      next: (response: any) => {
        this.structures = this.apiUtils.extractData(response);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading structures:', err);
        this.structures = [];
        this.isLoading = false;
      },
    });
  }

  /** Procura o nome amigável do tipo pelo ID (ex: Retorna "Departamento") **/
  getTypeName(typeId: number): string {
    const type = this.structureTypes.find((t) => t.id === typeId);
    return type ? type.name : 'Desconhecido';
  }

  /** Procura o nome da estrutura Pai com base no parentBranch ID **/
  getParentName(parentId: number): string {
    const parent = this.structures.find((s) => s.id === parentId);
    return parent ? parent.fullName : 'Nó Superior';
  }

  onDelete(id: number | string): void {
    const target = this.structures.find((d) => d.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.fullName : 'Selecionada';
    this.isDeleting = false; // Garante que o botão entra ativo para clique
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true; // Ativa o spinner apenas no botão do modal
    this.organicStructureService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadStructures();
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
