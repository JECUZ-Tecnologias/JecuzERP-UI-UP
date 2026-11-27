import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { VacationStatusService } from '@core/services/vacation-status.service';
import { VacationStatusModel } from '@core/models/vacation-status.model';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-vacation-status',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './vacation-status.html',
  styleUrl: './vacation-status.scss',
})
export class VacationStatus implements OnInit {
  vacationStatusList: VacationStatusModel[] = [];
  filteredVacationStatuses: VacationStatusModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private vacationStatusService: VacationStatusService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadVacationStatuses();
  }

  loadVacationStatuses(): void {
    this.isLoading = true;
    this.vacationStatusService.getAll().subscribe({
      next: (response: any) => {
        const list: VacationStatusModel[] =
          this.apiUtils.extractData<VacationStatusModel>(response);
        this.vacationStatusList = list;
        this.filteredVacationStatuses = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterVacationStatuses();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar status de férias:', err);
        this.vacationStatusList = [];
        this.filteredVacationStatuses = [];
        this.isLoading = false;
      },
    });
  }

  filterVacationStatuses(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredVacationStatuses = this.vacationStatusList;
    } else {
      this.filteredVacationStatuses = this.vacationStatusList.filter(
        (item) =>
          (item.code && item.code.toLowerCase().includes(term)) ||
          (item.description && item.description.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string): void {
    this.router.navigate(['/hcm/configuracoes/status-ferias/editar', id]);
  }

  onDelete(id: number | string): void {
    const target = this.vacationStatusList.find((item) => item.id === id);

    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.code : 'Selecionado';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.vacationStatusService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadVacationStatuses();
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
