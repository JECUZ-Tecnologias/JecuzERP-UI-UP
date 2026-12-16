import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LanguageService } from '../../services/laguagem.service';
interface UserProfile {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: string;
  mobile: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  role: 'admin' | 'manager' | 'operator' | 'viewer';
  department: string;
  status: 'active' | 'inactive' | 'blocked';
  avatar?: string;
  createdAt: string;
  lastLogin?: string;
  twoFactorEnabled: boolean;
  notificationsEnabled: boolean;
}

interface Activity {
  icon: string;
  title: string;
  timestamp: string;
  color: string;
}

interface DepartmentOption {
  value: string;
  labelKey: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class Profile implements OnInit {
  isEditing: boolean = false;
  profileImage: string = '';
  showPasswordModal: boolean = false;

  profile: UserProfile = {
    id: '',
    code: '',
    name: '',
    email: '',
    phone: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    role: 'admin',
    department: 'admin',
    status: 'active',
    createdAt: '',
    twoFactorEnabled: false,
    notificationsEnabled: true
  };

  passwordData = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  states: string[] = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ];

  departments: DepartmentOption[] = [
    { value: 'admin', labelKey: 'departments.admin' },
    { value: 'stock', labelKey: 'departments.stock_management' },
    { value: 'sales', labelKey: 'departments.sales' },
    { value: 'purchases', labelKey: 'departments.purchases' },
    { value: 'logistics', labelKey: 'departments.logistics' },
    { value: 'financial', labelKey: 'departments.financial' },
    { value: 'hr', labelKey: 'departments.hr' },
    { value: 'it', labelKey: 'departments.it' }
  ];

  recentActivities: Activity[] = [];

  constructor(
    private languageService: LanguageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProfile();
    this.loadRecentActivities();
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  loadProfile(): void {
    // Simular carregamento do perfil do localStorage ou API
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.profile = {
        id: user.id || '1',
        code: user.code || 'USR-001',
        name: user.name || 'Jos� Machado',
        email: user.email || 'jose.machado@jecuz.com',
        phone: user.phone || '+244 923 456 789',
        mobile: user.mobile || '+244 923 456 789',
        address: user.address || 'Av. 4 de Fevereiro, 100',
        city: user.city || 'Luanda',
        state: user.state || 'Luanda',
        zipCode: user.zipCode || '0000-000',
        role: user.role || 'admin',
        department: user.department || 'admin',
        status: user.status || 'active',
        avatar: user.avatar || '',
        createdAt: user.createdAt || '2024-01-01',
        lastLogin: user.lastLogin || new Date().toISOString(),
        twoFactorEnabled: user.twoFactorEnabled || false,
        notificationsEnabled: user.notificationsEnabled !== false
      };
      this.profileImage = this.profile.avatar || '';
    } else {
      // Dados padr�o
      this.profile = {
        id: '1',
        code: 'USR-001',
        name: 'Jos� Machado',
        email: 'jose.machado@jecuz.com',
        phone: '+244 923 456 789',
        mobile: '+244 923 456 789',
        address: 'Av. 4 de Fevereiro, 100',
        city: 'Luanda',
        state: 'Luanda',
        zipCode: '0000-000',
        role: 'admin',
        department: 'admin',
        status: 'active',
        createdAt: '2024-01-01',
        lastLogin: new Date().toISOString(),
        twoFactorEnabled: false,
        notificationsEnabled: true
      };
    }
  }

  loadRecentActivities(): void {
    this.recentActivities = [
      { icon: 'bi bi-box-arrow-in-down', title: this.translate('profile.activity_login'), timestamp: new Date().toISOString(), color: '#10b981' },
      { icon: 'bi bi-pencil', title: this.translate('profile.activity_profile_update'), timestamp: new Date(Date.now() - 86400000).toISOString(), color: '#3b82f6' },
      { icon: 'bi bi-file-text', title: this.translate('profile.activity_report_generated'), timestamp: new Date(Date.now() - 172800000).toISOString(), color: '#f59e0b' }
    ];
  }

  toggleEditMode(): void {
    this.isEditing = true;
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.loadProfile(); // Recarregar dados originais
  }

  saveProfile(): void {
    // Valida��es
    if (!this.profile.name) {
      alert(this.translate('alerts.name_required'));
      return;
    }

    if (!this.profile.email) {
      alert(this.translate('alerts.email_required'));
      return;
    }

    // Salvar no localStorage
    localStorage.setItem('user', JSON.stringify(this.profile));

    this.isEditing = false;
    alert(this.translate('alerts.save_success'));
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profileImage = e.target.result;
        this.profile.avatar = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  getRoleText(role: string): string {
    switch(role) {
      case 'admin': return this.translate('users.role_admin');
      case 'manager': return this.translate('users.role_manager');
      case 'operator': return this.translate('users.role_operator');
      case 'viewer': return this.translate('users.role_viewer');
      default: return role;
    }
  }

  getStatusText(status: string): string {
    switch(status) {
      case 'active': return this.translate('status.active');
      case 'inactive': return this.translate('status.inactive');
      case 'blocked': return this.translate('status.blocked');
      default: return status;
    }
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'active': return 'status-active';
      case 'inactive': return 'status-inactive';
      case 'blocked': return 'status-blocked';
      default: return '';
    }
  }

  getDepartmentName(departmentKey: string): string {
    const dept = this.departments.find(d => d.value === departmentKey);
    return dept ? this.translate(dept.labelKey) : departmentKey;
  }

  openChangePasswordModal(): void {
    this.passwordData = { currentPassword: '', newPassword: '', confirmPassword: '' };
    this.showPasswordModal = true;
  }

  closePasswordModal(): void {
    this.showPasswordModal = false;
  }

  changePassword(): void {
    if (!this.passwordData.currentPassword) {
      alert(this.translate('alerts.current_password_required'));
      return;
    }

    if (!this.passwordData.newPassword) {
      alert(this.translate('alerts.new_password_required'));
      return;
    }

    if (this.passwordData.newPassword.length < 6) {
      alert(this.translate('alerts.password_min_length'));
      return;
    }

    if (this.passwordData.newPassword !== this.passwordData.confirmPassword) {
      alert(this.translate('alerts.password_mismatch'));
      return;
    }

    // Simular altera��o de senha
    alert(this.translate('alerts.password_changed'));
    this.closePasswordModal();
  }

  toggleTwoFactor(): void {
    this.profile.twoFactorEnabled = !this.profile.twoFactorEnabled;
    localStorage.setItem('user', JSON.stringify(this.profile));
    alert(this.profile.twoFactorEnabled ? this.translate('alerts.two_factor_enabled') : this.translate('alerts.two_factor_disabled'));
  }

  formatDate(date: string): string {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('pt-PT');
  }

  formatDateTime(date: string): string {
    if (!date) return '-';
    return new Date(date).toLocaleString('pt-PT');
  }
}


