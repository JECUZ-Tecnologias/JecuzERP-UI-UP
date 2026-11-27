import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProfessionalProfileService } from '../../../../core/services/professional-profile.service';
import { ProfessionalProfile, CareerProgress } from '../../../../core/models/professional-profile.model';

@Component({
  selector: 'app-profile-professional',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './professional.html',
  styleUrls: ['./professional.scss']
})
export class ProfileProfessional implements OnInit {
  profile!: ProfessionalProfile;
  loading = true;

  constructor(private service: ProfessionalProfileService) { }

  ngOnInit(): void {
    this.service.getProfessionalProfile().subscribe({
      next: (data) => { this.profile = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('pt-PT', {
      day: '2-digit', month: 'long', year: 'numeric'
    });
  }

  getSeniority(startDate: Date): string {
    const start = new Date(startDate);
    const now = new Date();
    const years = now.getFullYear() - start.getFullYear();
    const months = now.getMonth() - start.getMonth();
    const totalMonths = years * 12 + months;
    const y = Math.floor(totalMonths / 12);
    const m = totalMonths % 12;
    if (y === 0) return `${m} ${m === 1 ? 'mês' : 'meses'}`;
    if (m === 0) return `${y} ${y === 1 ? 'ano' : 'anos'}`;
    return `${y} ${y === 1 ? 'ano' : 'anos'} e ${m} ${m === 1 ? 'mês' : 'meses'}`;
  }

  getProgressIcon(type: string): string {
    switch (type) {
      case 'promotion': return 'fa-arrow-up';
      case 'progression': return 'fa-arrow-right';
      case 'lateral': return 'fa-exchange-alt';
      default: return 'fa-circle';
    }
  }

  getProgressLabel(type: string): string {
    switch (type) {
      case 'promotion': return 'Promoção';
      case 'progression': return 'Progressão';
      case 'lateral': return 'Mudança lateral';
      default: return 'Ajuste';
    }
  }

  getProgressColor(type: string): string {
    switch (type) {
      case 'promotion': return '#16a34a';
      case 'progression': return '#0b3ba3';
      case 'lateral': return '#7c3aed';
      default: return '#64748b';
    }
  }
}
