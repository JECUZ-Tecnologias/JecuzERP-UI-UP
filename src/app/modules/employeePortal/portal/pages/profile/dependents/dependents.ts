import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { DependentService } from '../../../../core/services/dependent.service';
import { DependentProfile, Dependent } from '../../../../core/models/dependent.model';

@Component({
  selector: 'app-profile-dependents',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dependents.html',
  styleUrls: ['./dependents.scss']
})
export class ProfileDependents implements OnInit {

  profile!: DependentProfile;
  loading = true;

  constructor(
    private service: DependentService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadDependents();
  }

  loadDependents(): void {
    this.loading = true;
    this.service.getDependentProfile().subscribe({
      next: (data) => {
        this.profile = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  // Navega para o formulário de adicionar dependente
  addDependent(): void {
    this.router.navigate(['/portal/profile/edit'], {
      queryParams: { tab: 'dependent' }
    });
  }

  // Navega para o formulário com dados pré-preenchidos (modo edição)
  editDependent(dep: Dependent): void {
    this.router.navigate(['/portal/profile/edit'], {
      queryParams: { tab: 'dependent', id: dep.id }
    });
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('pt-PT', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  getAge(birthDate: Date): number {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  }

  getRelationshipLabel(rel: string): string {
    switch (rel) {
      case 'filho': return 'Filho';
      case 'filha': return 'Filha';
      case 'conjuge': return 'Cônjuge';
      case 'pai': return 'Pai';
      case 'mae': return 'Mãe';
      default: return 'Outro';
    }
  }

  getRelationshipIcon(rel: string): string {
    switch (rel) {
      case 'filho':
      case 'filha': return 'fa-child';
      case 'conjuge': return 'fa-heart';
      case 'pai':
      case 'mae': return 'fa-user-friends';
      default: return 'fa-user';
    }
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  removeDependent(dep: Dependent, event: Event): void {
    event.stopPropagation();
    if (confirm('Remover ' + dep.fullName + ' da lista de dependentes?')) {
      this.profile.dependents = this.profile.dependents.filter(d => d.id !== dep.id);
    }
  }
}