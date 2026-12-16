import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../services/laguagem.service';
interface Department {
  value: string;
  labelKey: string;
  icon: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class Contact {
  contactForm = {
    name: '',
    email: '',
    department: 'support',
    subject: '',
    message: ''
  };

  submitted: boolean = false;

  departments: Department[] = [
    { value: 'support', labelKey: 'support.department_support', icon: 'bi-headset' },
    { value: 'sales', labelKey: 'support.department_sales', icon: 'bi-cart' },
    { value: 'billing', labelKey: 'support.department_billing', icon: 'bi-credit-card' },
    { value: 'other', labelKey: 'support.department_other', icon: 'bi-three-dots' }
  ];

  constructor(private languageService: LanguageService) {}

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  onSubmit(): void {
    if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
      alert(this.translate('alerts.fill_required_fields'));
      return;
    }

    this.submitted = true;

    // Simular envio
    setTimeout(() => {
      console.log('Form submitted:', this.contactForm);
      alert(this.translate('alerts.message_sent_success'));
      this.submitted = false;
      this.resetForm();
    }, 2000);
  }

  resetForm(): void {
    this.contactForm = {
      name: '',
      email: '',
      department: 'support',
      subject: '',
      message: ''
    };
  }
}




