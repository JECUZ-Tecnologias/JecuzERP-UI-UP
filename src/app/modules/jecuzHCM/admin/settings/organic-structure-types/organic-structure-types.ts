import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { OrganicStructureTypesService } from '@core/services/organic-structure-types.service';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';
import { OrganicStructureType } from '@core/models/organic-structure-type.model';

@Component({
  selector: 'app-organic-structure-types',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './organic-structure-types.html',
  styleUrl: './organic-structure-types.scss',
})
export class OrganicStructureTypes implements OnInit {
  organicStructureTypeList: OrganicStructureType[] = [];
  filteredOrganicStructureTypes: OrganicStructureType[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  // Variáveis para controlo do Modal Customizado
  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private typesService: OrganicStructureTypesService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadOrganicStructureTypes();
  }

  loadOrganicStructureTypes(): void {
    this.isLoading = true;
    this.typesService.getAll().subscribe({
      next: (response: any) => {
        const list: OrganicStructureType[] =
          this.apiUtils.extractData<OrganicStructureType>(response);
        this.organicStructureTypeList = list;
        this.filteredOrganicStructureTypes = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterOrganicStructureTypes();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de estrutura orgânica:', err);
        this.organicStructureTypeList = [];
        this.filteredOrganicStructureTypes = [];
        this.isLoading = false;
      },
    });
  }

  filterOrganicStructureTypes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredOrganicStructureTypes = this.organicStructureTypeList;
    } else {
      this.filteredOrganicStructureTypes = this.organicStructureTypeList.filter(
        (type) =>
          (type.name && type.name.toLowerCase().includes(term)) ||
          (type.code && type.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    // Alinhado com a árvore central de rotas de "configuracoes"
    this.router.navigate([
      '/hcm/configuracoes/tipos-estrutura-organica/editar',
      id,
    ]);
  }

  // Interceção do clique de eliminação na tabela
  onDelete(id: number | string): void {
    const target = this.organicStructureTypeList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionado';
    this.isDeleting = false; // Garante que o botão entra destravado
    this.showDeleteModal = true; // Abre o layout do modal
  }

  // Execução assíncrona após confirmação dentro do modal
  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true; // Ativa apenas o loader interno do botão do modal
    this.typesService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadOrganicStructureTypes(); // Atualiza os dados da tabela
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

  // Fecha o modal e limpa as referências de memória
  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.itemToDeleteId = null;
    this.itemToDeleteName = '';
    this.isDeleting = false;
  }
}
