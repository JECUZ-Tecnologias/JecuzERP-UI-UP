import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PayrollAttendanceTypeService } from '@core/services/payroll-attendance-type.service';
import { PayrollAttendanceTypeModel } from '@core/models/payroll-attendance-type.model';

@Component({
  selector: 'app-payroll-attendance-type',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './payroll-attendance-type.html',
})
export class PayrollAttendanceType implements OnInit {
  list: PayrollAttendanceTypeModel[] = [];
  filteredList: PayrollAttendanceTypeModel[] = [];
  searchTerm: string = '';

  isLoading: boolean = true;
  isDeleting: boolean = false;

  showDeleteModal: boolean = false;
  itemToDeleteId: number | string | null = null;
  itemToDeleteName: string = '';

  constructor(
    private service: PayrollAttendanceTypeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (response: any) => {
        let data: PayrollAttendanceTypeModel[] = [];
        if (Array.isArray(response)) data = response;
        else if (response?.data) data = response.data;
        else if (response?.content) data = response.content;

        this.list = data;
        this.filteredList = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de processamento:', err);
        this.isLoading = false;
      },
    });
  }

  filterData(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredList = !term
      ? this.list
      : this.list.filter(
          (item) =>
            (item.code && item.code.toLowerCase().includes(term)) ||
            (item.description && item.description.toLowerCase().includes(term)),
        );
  }

  onEdit(id: number | string | undefined): void {
    if (id !== undefined)
      this.router.navigate(['/hcm/configuracoes/tipos-assiduidade/editar', id]);
  }

  onDelete(id: number | string | undefined): void {
    if (id === undefined) return;
    const target = this.list.find((item) => item.id === id);
    this.itemToDeleteId = id;
    this.itemToDeleteName = target ? target.description : 'Selecionado';
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.itemToDeleteId) return;
    this.isDeleting = true;
    this.service.delete(this.itemToDeleteId).subscribe({
      next: () => {
        this.closeDeleteModal();
        this.loadData();
      },
      error: (err) => {
        console.error('Erro ao eliminar:', err);
        this.isDeleting = false;
        alert('Não foi possível eliminar este registro.');
      },
    });
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.itemToDeleteId = null;
    this.isDeleting = false;
  }
}
