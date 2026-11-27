import { Component } from '@angular/core';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive,
  Router,
  NavigationEnd,
} from '@angular/router';

import { filter } from 'rxjs/operators';

interface SettingOption {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings {
  // Categoria atualmente selecionada ('estrutura' | 'apoio' | null)
  selectedCategory: string | null = null;
  // Controla a visibilidade da barra de opções (mantida sempre verdadeira quando há categoria)
  showOptions: boolean = false;
  // Rota atualmente selecionada (última parte)
  activeOptionRoute: string | null = null;
  // Itens da estrutura organizacional
  estruturaOrganizacionalItems: SettingOption[] = [
    {
      label: 'Estrutura Organica',
      route: 'estrutura-organica',
      icon: 'bi-diagram-3-fill',
    },
    {
      label: 'Função / Cargo',
      route: 'funcoes',
      icon: 'bi-briefcase-fill',
    },
    {
      label: 'Centros de Custo',
      route: 'centros-custo',
      icon: 'bi-geo-alt-fill',
    },
    {
      label: 'Status',
      route: 'status',
      icon: 'bi-check2-circle',
    },
    {
      label: 'Categorias Profissionais',
      route: 'categorias',
      icon: 'bi-tags',
    },
    {
      label: 'Categorias de Pagamento',
      route: 'categorias-pagamento',
      icon: 'bi-cash-coin',
    },
    {
      label: 'Parâmetros de Níveis',
      route: 'parametros-niveis',
      icon: 'bi-gear',
    },
    {
      label: 'Níveis Académicos',
      route: 'niveis-academicos',
      icon: 'bi-mortarboard-fill',
    },
    { label: 'Estado civil', route: 'estado-civil', icon: 'bi-person-fill' },
    {
      label: 'Instituições Académicas',
      route: 'instituicao-academicas',
      icon: 'bi-award',
    },
  ];

  payrollItemOptions: SettingOption[] = [
    {
      label: 'Moedas',
      route: 'moedas',
      icon: 'bi-currency-dollar',
    },
    {
      label: 'Tipo de parâmetro de folha de pagamento',
      route: 'tipos-parametros-folha',
      icon: 'bi-gear-fill',
    },
    {
      label: 'Parâmetros da folha de pagamento',
      route: 'parametros-folha',
      icon: 'bi-clipboard2-data',
    },
    {
      label: 'Itens de Parâmetros de Salário',
      route: 'itens-parametros-folha',
      icon: 'bi-gear-fill',
    },
  ];

  attendanceItems: SettingOption[] = [
    {
      label: 'Tipo de Assiduidade',
      route: 'tipos-assiduidade',
      icon: 'bi-file-earmark-bar-graph',
    },
    {
      label: 'Estado de férias',
      route: 'status-ferias',
      icon: 'bi-umbrella-fill',
    },
    {
      label: 'Tipos de Horas Extraordinárias',
      route: 'tipos-horas-extras',
      icon: 'bi-clock-fill',
    },
  ];

  chargesItems: SettingOption[] = [
    {
      label: 'Tipos de Encargos Fiscais',
      route: 'tipos-encargos-fiscais',
      icon: 'bi-file-earmark-text-fill',
    },
    {
      label: 'Taxas e Encargos',
      route: 'taxas-encargos',
      icon: 'bi-currency-dollar',
    },
    {
      label: 'Tabela de IRT',
      route: 'tabela-irt',
      icon: 'bi-file-earmark-text-fill',
    },
  ];

  // Itens das tabelas de apoio
  tabelasApoioItems: SettingOption[] = [
    {
      label: 'Tipo de Estrutura Organica',
      route: 'tipos-estrutura-organica',
      icon: 'bi-layers-half',
    },
    {
      label: 'Tipos de Colaboradores',
      route: 'tipos-colaboradores',
      icon: 'bi-people-fill',
    },
    {
      label: 'Tipos de Renovação de Contrato',
      route: 'tipos-renovacao',
      icon: 'bi-arrow-repeat',
    },
    {
      label: 'Tipos de Contrato',
      route: 'tipos-contratos',
      icon: 'bi-file-earmark-text-fill',
    },
    {
      label: 'Tipos de Documentos',
      route: 'tipos-documentos',
      icon: 'bi-clipboard2-data',
    },
    {
      label: 'Tipos de Status',
      route: 'tipos-status',
      icon: 'bi-check2-circle',
    },
    {
      label: 'Tipos de Dependentes',
      route: 'tipo-dependente',
      icon: 'bi-people-fill',
    },
  ];

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateActiveRoute();
      });
  }

  get currentOptions(): SettingOption[] {
    if (this.selectedCategory === 'estrutura')
      return this.estruturaOrganizacionalItems;
    if (this.selectedCategory === 'apoio') return this.tabelasApoioItems;
    if (this.selectedCategory === 'folha-pagamento')
      return this.payrollItemOptions;
    if (this.selectedCategory === 'assiduidade') return this.attendanceItems;
    if (this.selectedCategory === 'encargos') return this.chargesItems;
    return [];
  }

  /** Alterna a categoria e mantém as opções sempre visíveis */
  toggleCategory(category: string): void {
    this.selectedCategory = category;
    this.showOptions = true; // Garante que as pills ficam visíveis
  }

  /** Chamado quando uma opção é clicada */
  onOptionSelected(route: string): void {
    this.activeOptionRoute = route;
    // Removido o 'this.showOptions = false' para manter os itens visíveis
  }

  private updateActiveRoute(): void {
    const url = this.router.url;
    const segments = url.split('/');
    const lastSegment = segments[segments.length - 1];

    const allOptions = [
      ...this.estruturaOrganizacionalItems,
      ...this.tabelasApoioItems,
      ...this.attendanceItems,
      ...this.chargesItems,
    ];
    const found = allOptions.find((item) => item.route === lastSegment);
    if (found) {
      this.activeOptionRoute = found.route;
      if (!this.selectedCategory) {
        this.selectedCategory = this.estruturaOrganizacionalItems.includes(
          found,
        )
          ? 'estrutura'
          : 'apoio';
      }
      // Sempre exibe as opções ao carregar/atualizar a rota ativa
      this.showOptions = true;
    }
  }
}
