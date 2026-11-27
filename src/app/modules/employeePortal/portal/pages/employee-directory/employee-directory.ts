import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TeamService } from '../../../core/services/team.service';
import { DirectoryContact } from '../../../core/models/team.model';

@Component({
  selector: 'app-employee-directory',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './employee-directory.html',
  styleUrls: ['./employee-directory.scss']
})
export class EmployeeDirectory implements OnInit {
  contacts: DirectoryContact[] = [];
  filtered: DirectoryContact[] = [];
  departments: string[] = [];
  loading = true;
  searchTerm = '';
  activeDepartment: 'all' | string = 'all';
  onlyOnline = false;
  viewMode: 'grid' | 'list' = 'grid';
  selectedContact: DirectoryContact | null = null;
  toast: { type: 'success' | 'error'; message: string } | null = null;
  private toastTimer: any = null;

  constructor(private service: TeamService) { }

  ngOnInit(): void {
    this.departments = this.service.getDepartments();
    this.service.getDirectory().subscribe(c => {
      this.contacts = c;
      this.applyFilter();
      this.loading = false;
    });
  }

  setDepartment(d: 'all' | string): void { this.activeDepartment = d; this.applyFilter(); }
  setView(v: 'grid' | 'list'): void { this.viewMode = v; }
  onSearch(): void { this.applyFilter(); }
  toggleOnline(): void { this.onlyOnline = !this.onlyOnline; this.applyFilter(); }

  applyFilter(): void {
    let list = [...this.contacts];
    if (this.activeDepartment !== 'all') list = list.filter(c => c.department === this.activeDepartment);
    if (this.onlyOnline) list = list.filter(c => c.status === 'online' || c.status === 'busy');
    if (this.searchTerm.trim()) {
      const t = this.searchTerm.toLowerCase();
      list = list.filter(c =>
        c.fullName.toLowerCase().includes(t) ||
        c.position.toLowerCase().includes(t) ||
        c.email.toLowerCase().includes(t) ||
        c.skills.some(s => s.toLowerCase().includes(t))
      );
    }
    this.filtered = list;
  }

  countByDepartment(d: string): number { return this.contacts.filter(c => c.department === d).length; }

  openContact(c: DirectoryContact): void { this.selectedContact = c; }
  closeContact(): void { this.selectedContact = null; }

  toggleFavorite(c: DirectoryContact, ev?: Event): void {
    if (ev) ev.stopPropagation();
    c.isFavorite = !c.isFavorite;
    this.service.toggleFavorite(c.id).subscribe(res => {
      if (res.success) {
        this.showToast('success', c.isFavorite ? 'Adicionado aos favoritos' : 'Removido dos favoritos');
      }
    });
  }

  sendEmail(c: DirectoryContact): void { window.location.href = 'mailto:' + c.email; }
  call(c: DirectoryContact): void { this.showToast('success', 'A ligar para ' + c.phone); }
  chat(c: DirectoryContact): void { this.showToast('success', 'Chat iniciado com ' + c.fullName); }

  getStatusLabel(s: string): string {
    const m: any = { online: 'Online', busy: 'Ocupado', away: 'Ausente', vacation: 'Férias', leave: 'Licença', offline: 'Offline' };
    return m[s] || s;
  }

  formatDepartment(d: string): string {
    const m: any = {
      'Tecnologia de Informação': 'TI',
      'Financeiro': 'Financeiro',
      'Recursos Humanos': 'RH',
      'Comercial': 'Comercial',
      'Operações': 'Operações',
      'Instalações': 'Instalações',
      'Jurídico': 'Jurídico'
    };
    return m[d] || d;
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast = null, 3000);
  }
}