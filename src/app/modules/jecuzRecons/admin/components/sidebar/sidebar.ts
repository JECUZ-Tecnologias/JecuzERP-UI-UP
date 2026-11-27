import { NgStyle } from '@angular/common';
import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

interface NavLink {
  path: string;
  label: string;
  icon: string;
  children?: NavLink[];
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterModule, MatIconModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss'],
})
export class Sidebar implements OnInit {
  // Implementa OnInit para rodar a lógica na inicialização

  // permite que o pai controle/observe o estado recolhido
  @Input() collapsed: boolean = false;
  @Output() collapsedChange = new EventEmitter<boolean>();

  public mainLinks: NavLink[] = [
    // admin, operador e visualizador podem ver o dashboard
    { path: '/recons/dashboard', label: 'Dashboard', icon: 'dashboard' },
    // admin e operador podem ver transações, visualizador não
    { path: '/recons/transacoes', label: 'Transações', icon: 'sync' },
    // admin e visualizador podem ver relatórios, operador não
    { path: '/recons/relatorios', label: 'Relatórios', icon: 'insights' },
    // { path: '/recons/cards', label: 'Cartões', icon: 'credit_card', permissions: [] },
    {
      path: '/recons/match',
      label: 'Matching',
      icon: 'compare_arrows',
      // children: [
      //   { path: '/recons/match/perfect', label: 'Perfect Match', icon: '', },
      //   { path: '/recons/match/split', label: 'Split Match', icon: '', },
      //   { path: '/recons/match/merge', label: 'Merge Match', icon: '', },
      //   { path: '/recons/match/partial', label: 'Partial Match', icon: '', },
      //   { path: '/recons/match/bank-fee', label: 'Bank Fee Match', icon: '', }
      // ]
    },

    {
      path: '/recons/reconciliacoes',
      label: 'Reconciliações',
      icon: 'check_circle',
    },
    //Anti-Money Laundering
    { path: '/recons/aml', label: 'AML', icon: 'security' },
    {
      path: '/recons/bank-accounts',
      label: 'Contas Bancárias',
      icon: 'account_balance',
    },
  ];

  public bottomLinks: NavLink[] = [
    { path: '/recons/configuracoes', label: 'Configurações', icon: 'settings' }, // Apenas admin configura
    {
      path: '/recons/dashboard',
      label: 'User',
      icon: 'account_circle', // Todos podem ver o próprio perfil
    },
  ];

  // controla quais menus com filhos estão expandidos
  expandedMenus: { [key: string]: boolean } = {};

  ngOnInit() {
    // this.filterLinksByPermission();
  }

  toggle() {
    this.collapsed = !this.collapsed;
    this.collapsedChange.emit(this.collapsed);
  }

  toggleMenu(label: string) {
    this.expandedMenus[label] = !this.expandedMenus[label];
  }

  //   private filterLinksByPermission() {
  //     const userProfile = localStorage.getItem('user_perfil');

  //     if (!userProfile) {
  //       this.mainLinks = [];
  //       this.bottomLinks = [];
  //       return;
  //     }

  //     // Função auxiliar para filtrar recursivamente (para submenus)
  //     // const filter = (links: NavLink[]): NavLink[] => {
  //     //   return links.filter(link => {
  //     //     // Verifica se o perfil do usuário está incluído nas permissões do link
  //     //     if (link.permissions.includes(userProfile)) {
  //     //       // Se for um link pai e tiver filhos, filtra os filhos também
  //     //       if (link.children) {
  //     //         link.children = filter(link.children);
  //     //         // Mantém o pai visível se ele ou qualquer um de seus filhos filtrados forem visíveis
  //     //         return link.children.length > 0 || link.path !== undefined;
  //     //       }
  //     //       return true; // O link principal é permitido
  //     //     }
  //     //     return false; // O link principal não é permitido
  //     //   });
  //     // };

  //     // Aplica o filtro diretamente nas propriedades públicas
  //   //   this.mainLinks = filter(this.mainLinks);
  //   //   this.bottomLinks = filter(this.bottomLinks);
  //   // }

  // }
}
