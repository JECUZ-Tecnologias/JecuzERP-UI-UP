import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PersonalProfileService } from '../../../../core/services/personal-profile.service';
import {
  PersonalProfile,
  Identification,
  Contact
} from '../../../../core/models/personal-profile.model';

@Component({
  selector: 'app-profile-personal',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './personal.html',
  styleUrls: ['./personal.scss']
})
export class ProfilePersonal implements OnInit {

  profile!: PersonalProfile;
  loading = true;

  constructor(private profileService: PersonalProfileService) { }

  ngOnInit(): void {
    this.profileService.getPersonalProfile().subscribe({
      next: (data) => {
        this.profile = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('pt-PT', {
      day: '2-digit',
      month: 'long',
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

  getGenderLabel(gender: string): string {
    switch (gender) {
      case 'male': return 'Masculino';
      case 'female': return 'Feminino';
      default: return 'Outro';
    }
  }

  getContactIcon(type: string): string {
    switch (type) {
      case 'phone': return 'fa-phone';
      case 'mobile': return 'fa-mobile-alt';
      case 'email': return 'fa-envelope';
      default: return 'fa-address-book';
    }
  }

  getContactLabel(type: string): string {
    switch (type) {
      case 'phone': return 'Telefone fixo';
      case 'mobile': return 'Telemóvel';
      case 'email': return 'Email';
      default: return 'Contacto';
    }
  }

  isDocumentExpiring(doc: Identification): boolean {
    const today = new Date();
    const expiry = new Date(doc.expiryDate);
    const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays > 0 && diffDays < 90;
  }

  isDocumentExpired(doc: Identification): boolean {
    return new Date(doc.expiryDate) < new Date();
  }
}
