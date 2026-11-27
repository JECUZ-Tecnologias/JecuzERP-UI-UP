import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { PersonModel } from '@core/models/person.model';

@Component({
  selector: 'app-employees-table',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employees-table.html',
  styleUrls: ['./employees-table.scss'],
})
export class EmployeesTable implements OnInit, OnChanges {
  @Input() displayedEmployees: PersonModel[] = [];

  @Output() deleteRequested = new EventEmitter<any>();
  @Output() pageChange = new EventEmitter<{ page: number; size: number }>();

  public currentPage = 1;
  public pageSize = 7;
  public totalLength = 0;
  public totalPages = 1;
  public filterValue = '';
  public startIndex = 0;
  public endIndex = 0;
  public isLoading = true;

  private academicInstitutions: Record<number, string> = {
    40002: 'Universidade Agostinho Neto',
    40003: 'Universidade Católica de Angola',
  };

  private academicLevels: Record<number, string> = {
    1: 'Licenciatura',
    2: 'Mestrado',
    3: 'Doutoramento',
  };

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updatePaginationIndexes();
  }

  ngOnChanges(changes: SimpleChanges): void {
    //reage a mudanças em 'displayedEmployees'
    if (changes['displayedEmployees']) {
      this.updatePaginationIndexes();
    }
  }

  /**
   * Atualiza os índices de paginação com base na lista recebida.
   */
  private updatePaginationIndexes(): void {
    this.totalLength = this.displayedEmployees?.length || 0;
    this.totalPages = Math.ceil(this.totalLength / this.pageSize) || 1;
    this.startIndex = (this.currentPage - 1) * this.pageSize;
    this.endIndex = Math.min(this.startIndex + this.pageSize, this.totalLength);
    this.isLoading = false;
  }

  public openForm(): void {
    this.router.navigate(['/hcm/colaboradores/criar']);
  }

  public requestDelete(employee: any): void {
    this.deleteRequested.emit(employee);
  }

  public applyFilter(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.filterValue = target.value.trim().toLowerCase();
  }

  public clearFilter(): void {
    this.filterValue = '';
  }

  public goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.pageChange.emit({
        page: page - 1,
        size: this.pageSize,
      });
    }
  }

  public changePageSize(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.pageSize = Number(select.value);
    this.currentPage = 1;
    this.pageChange.emit({
      page: 0,
      size: this.pageSize,
    });
  }

  public getAcademicInstitution(id: number): string {
    return this.academicInstitutions[id] || 'Não Informada';
  }

  public getAcademicLevel(id: number): string {
    return this.academicLevels[id] || 'Não Informado';
  }

  public getEmployeeStatus(employee: any): string {
    return employee.isDeleted ? 'Inativo' : 'Ativo';
  }

  public getStatusClass(employee: any): string {
    return employee.isDeleted
      ? 'bg-danger-subtle text-danger border border-danger-subtle'
      : 'bg-success-subtle text-success border border-success-subtle';
  }

  public formatDate(dateString: string): string {
    if (!dateString) return 'Não informada';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-AO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }
}
