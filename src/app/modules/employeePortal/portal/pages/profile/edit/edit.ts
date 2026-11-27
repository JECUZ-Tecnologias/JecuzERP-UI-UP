import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PersonalForm } from './components/personal-form/personal-form';
import { BankForm } from './components/bank-form/bank-form';
import { DependentForm } from './components/dependent-form/dependent-form';
import { EditPersonalForm, EditPersonalFormResult } from '../../../../core/models/edit-personal-form.model';
import { EditBankForm, EditBankFormResult } from '../../../../core/models/edit-bank-form.model';
import { EditDependentForm, EditDependentFormResult } from '../../../../core/models/edit-dependent-form.model';

type EditTab = 'personal' | 'bank' | 'dependent';

interface Toast {
  type: 'success' | 'error';
  message: string;
}

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, RouterModule, PersonalForm, BankForm, DependentForm],
  templateUrl: './edit.html',
  styleUrls: ['./edit.scss']
})
export class ProfileEdit implements OnInit {

  activeTab: EditTab = 'personal';
  toast: Toast | null = null;
  private toastTimer: any = null;

  tabs: { key: EditTab; label: string; icon: string; description: string }[] = [
    { key: 'personal', label: 'Dados Pessoais', icon: 'fa-user', description: 'Nome, contactos e endereço' },
    { key: 'bank', label: 'Dados Bancários', icon: 'fa-university', description: 'Conta para processamento salarial' },
    { key: 'dependent', label: 'Dependentes', icon: 'fa-users', description: 'Adicionar ou editar dependentes' }
  ];

  personalInitialData: Partial<EditPersonalForm> = {
    firstName: 'João',
    lastName: 'Manuel Ferreira',
    birthDate: '1990-05-14',
    gender: 'male',
    nationality: 'Angolana',
    maritalStatus: 'Casado(a)',
    phone: '+244 923 456 789',
    email: 'joao.ferreira@jecuz.com',
    street: 'Rua Amílcar Cabral',
    number: '125',
    neighborhood: 'Bairro Ingombota',
    city: 'Luanda',
    province: 'Luanda',
    country: 'Angola',
    postalCode: '0000-000'
  };

  bankInitialData: Partial<EditBankForm> = {
    bankName: 'Banco Angolano de Investimentos (BAI)',
    iban: 'AO06 0040 0000 1234 5678 9012 3',
    accountNumber: '0040 0000 1234 5678 9012 3',
    holderName: 'João Manuel Ferreira',
    branch: 'Agência Luanda — Maianga',
    swift: 'BAIPAOLU'
  };

  dependentInitialData: Partial<EditDependentForm> = {
    gender: 'male',
    relationship: 'filho',
    fiscalDependent: true,
    healthInsurance: false
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Lê o query param 'tab' (?tab=dependent | ?tab=bank | ?tab=personal)
    this.route.queryParamMap.subscribe(params => {
      const tabParam = params.get('tab') as EditTab | null;
      if (tabParam && ['personal', 'bank', 'dependent'].includes(tabParam)) {
        this.activeTab = tabParam;
      }
    });
  }

  setTab(tab: EditTab): void {
    this.activeTab = tab;
    // Atualiza o URL sem recarregar a página
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  onPersonalSaved(result: EditPersonalFormResult): void {
    this.showToast(result.success ? 'success' : 'error', result.message || '');
    if (result.success) console.log('Dados pessoais guardados:', result.data);
  }

  onBankSaved(result: EditBankFormResult): void {
    this.showToast(result.success ? 'success' : 'error', result.message || '');
    if (result.success) console.log('Dados bancários guardados:', result.data);
  }

  onDependentSaved(result: EditDependentFormResult): void {
    this.showToast(result.success ? 'success' : 'error', result.message || '');
    if (result.success) {
      console.log('Dependente guardado:', result.data);
      // Redireciona de volta para a lista de dependentes após 1.5s
      setTimeout(() => {
        this.router.navigate(['/portal/profile/dependents']);
      }, 1500);
    }
  }

  onCancelled(): void {
    this.router.navigate(['/portal/profile/personal']);
  }

  private showToast(type: 'success' | 'error', message: string): void {
    this.toast = { type, message };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toast = null;
      this.toastTimer = null;
    }, 4000);
  }

  dismissToast(): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toast = null;
  }
}