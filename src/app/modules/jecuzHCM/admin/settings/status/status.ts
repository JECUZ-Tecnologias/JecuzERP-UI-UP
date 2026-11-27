import { Component, OnInit } from '@angular/core';

import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StatusService } from '@core/services/status.service';
import { StatusModel } from '@core/models/status.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-status',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './status.html',
  styleUrls: ['./status.scss'],
})
export class Status implements OnInit {
  items: StatusModel[] = [];
  filteredItems: StatusModel[] = [];
  searchTerm: string = '';
  isLoading = true;
  showDeleteModal = false;
  itemToDeleteId!: number | string;
  itemToDeleteName: string = '';
  isDeleting = false;

  constructor(
    private statusService: StatusService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.statusService.getAll().subscribe({
      next: (response: any) => {
        const list: StatusModel[] =
          this.apiUtils.extractData<StatusModel>(response);
        this.items = list;
        this.filteredItems = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterItems();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de contratos:', err);
        this.items = [];
        this.filteredItems = [];
        this.isLoading = false;
      },
    });
  }

  filterItems(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredItems = this.items.filter(
      (i) =>
        i.name.toLowerCase().includes(term) ||
        i.code.toLowerCase().includes(term),
    );
  }

  onEdit(id: number | string): void {
    this.router.navigate([`/hcm/configuracoes/status/editar/${id}`]);
  }

  onDelete(id: number | string, name: string): void {
    this.itemToDeleteId = id;
    this.itemToDeleteName = name;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
  }

  confirmDelete(): void {
    this.isDeleting = true;
    this.statusService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.items = this.items.filter((i) => i.id !== this.itemToDeleteId);
        this.filterItems();
        this.closeDeleteModal();
        this.isDeleting = false;
      },
      error: () => (this.isDeleting = false),
    });
  }
}
