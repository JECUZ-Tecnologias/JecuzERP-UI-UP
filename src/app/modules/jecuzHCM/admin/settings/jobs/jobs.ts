import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { JobService } from '@core/services/job.service';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';
import { JobModel } from '@core/models/job.model';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './jobs.html',
  styleUrl: './jobs.scss',
})
export class Jobs implements OnInit {
  jobList: JobModel[] = [];
  filteredJobs: JobModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private jobService: JobService,
    private router: Router,
    private apiUtils: ApiUtilsService,
  ) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    this.isLoading = true;
    this.jobService.getAll().subscribe({
      next: (response: any) => {
        const list: JobModel[] = this.apiUtils.extractData<JobModel>(response);
        this.jobList = list;
        this.filteredJobs = list;
        this.isLoading = false;

        if (this.searchTerm) {
          this.filterJobs();
        }
      },
      error: (err) => {
        console.error('Erro ao carregar funções:', err);
        this.jobList = [];
        this.filteredJobs = [];
        this.isLoading = false;
      },
    });
  }

  filterJobs(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredJobs = this.jobList;
    } else {
      this.filteredJobs = this.jobList.filter(
        (item) =>
          (item.name && item.name.toLowerCase().includes(term)) ||
          (item.code && item.code.toLowerCase().includes(term)),
      );
    }
  }

  onEdit(id: number | string | undefined): void {
    this.router.navigate(['/hcm/configuracoes/funcoes/editar', id]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.jobList.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.name : 'Selecionada';
    this.isDeleting = false;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;

    this.isDeleting = true;
    this.jobService.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadJobs();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert(
          'Não foi possível eliminar a função. Verifique se existem dependências ativas.',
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
