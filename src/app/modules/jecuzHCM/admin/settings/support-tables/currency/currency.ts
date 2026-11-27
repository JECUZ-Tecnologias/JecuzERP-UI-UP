import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CurrencyService } from '@core/services/currency.service';
import { CurrencyModel } from '@core/models/currency.model';

@Component({
  selector: 'app-currency',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './currency.html',
  styleUrl: './currency.scss',
})
export class Currency implements OnInit {
  currencyList: CurrencyModel[] = [];
  filteredCurrencies: CurrencyModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private currencyService: CurrencyService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadCurrencies();
  }

  loadCurrencies(): void {
    this.isLoading = true;
    this.currencyService.getAll().subscribe({
      next: (response: any) => {
        let list: CurrencyModel[] = [];

        if (Array.isArray(response)) {
          list = response;
        } else if (response && Array.isArray(response.data)) {
          list = response.data;
        } else if (response && Array.isArray(response.content)) {
          list = response.content;
        } else {
          list = [];
        }

        this.currencyList = list;
        this.filteredCurrencies = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterCurrencies();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar moedas:', err);
        this.currencyList = [];
        this.filteredCurrencies = [];
        this.isLoading = false;
      },
    });
  }

  filterCurrencies(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredCurrencies = this.currencyList;
    } else {
      this.filteredCurrencies = this.currencyList.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/configuracoes/moedas/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.currencyList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.currencyService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadCurrencies();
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
