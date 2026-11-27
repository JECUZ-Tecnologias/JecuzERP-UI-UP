import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

// type UserRole = 'admin' | 'viewer' | 'operator';

interface UserFormData {
  firstName: string;
  lastName: string;
  // middleName: string;
  fullName: string;
  email: string;
  recoveryEmail: string;
  // mobile: string;
  phoneNumber: string;
  username: string;
  employeeNumber: string;
  jobTitle: string;
  department: string;
  // userType: string;
  primaryWorkLocation: string;
  secondaryWorkLocation: string;
  // preferredLanguage: string;
  // role: UserRole;
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.scss',
})
export class User {
  formData: UserFormData = {
    firstName: '',
    lastName: '',
    // middleName: '',
    fullName: '',
    email: '',
    recoveryEmail: '',
    // mobile: '',
    phoneNumber: '',
    username: '',
    employeeNumber: '',
    jobTitle: '',
    department: '',
    // userType: '',
    primaryWorkLocation: '',
    secondaryWorkLocation: '',
    // preferredLanguage: 'pt-BR',
    // role: 'viewer',
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  };

  // languages = [
  //   { value: 'pt-BR', label: 'Português (BR)' },
  //   { value: 'en-US', label: 'English (US)' },
  //   { value: 'es-ES', label: 'Español' }
  // ];

  // roles = [
  //   { value: 'admin', label: 'Administrador' },
  //   { value: 'viewer', label: 'Visualizador' },
  //   { value: 'operator', label: 'Operador' }
  // ];

  onSubmit() {
    console.log('Form data submitted:', this.formData);
    // Aqui você pode adicionar a lógica para enviar os dados
    alert('Perfil atualizado com sucesso!');
  }

  onReset() {
    this.formData = {
      firstName: '',
      lastName: '',
      // middleName: '',
      fullName: '',
      email: '',
      recoveryEmail: '',
      // mobile: '',
      phoneNumber: '',
      username: '',
      employeeNumber: '',
      jobTitle: '',
      department: '',
      // userType: '',
      primaryWorkLocation: '',
      secondaryWorkLocation: '',
      // preferredLanguage: 'pt-BR',
      // role: 'viewer',
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    };
  }

  // Método auxiliar para formatação de telefone (opcional)
  formatPhoneNumber(field: keyof Pick<UserFormData, 'phoneNumber'>) {
    let value = this.formData[field];
    value = value.replace(/\D/g, '');

    if (value.length <= 10) {
      value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else {
      value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }

    this.formData[field] = value;
  }
}
