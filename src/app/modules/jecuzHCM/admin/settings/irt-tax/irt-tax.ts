import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IrtTaxService } from '@core/services/irt-tax.service';
import { IrtTaxModel } from '@core/models/irt-tax.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-irt-tax',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './irt-tax.html',
  styleUrl: './irt-tax.scss',
})
export class IrtTax implements OnInit {
  irtTaxList: IrtTaxModel[] = [];
  filteredIrtTaxes: IrtTaxModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private irtTaxService: IrtTaxService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadIrtTaxes();
  }

  loadIrtTaxes(): void {
    this.isLoading = true;
    this.irtTaxService.getAll().subscribe({
      next: (response: any) => {
        const list: IrtTaxModel[] =
          this.apiUtils.extractData<IrtTaxModel>(response);
        this.irtTaxList = list;
        this.filteredIrtTaxes = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterIrtTaxes();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar taxas de IRT:', err);
        this.irtTaxList = [];
        this.filteredIrtTaxes = [];
        this.isLoading = false;
      },
    });
  }

  filterIrtTaxes(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredIrtTaxes = this.irtTaxList;
    } else {
      this.filteredIrtTaxes = this.irtTaxList.filter(
        (item) => item.scale && item.scale.toLowerCase().includes(term),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/configuracoes/tabela-irt/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.irtTaxList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.scale : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.irtTaxService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadIrtTaxes();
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
