import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Icone { d: string }
interface Solucao extends Icone { titulo: string; texto: string }
interface Plano { nome: string; para: string; itens: string[]; cta: string; destaque?: boolean }

@Component({
  selector: 'app-landing-page',
  imports: [RouterLink],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {
  private readonly doc = inject(DOCUMENT);

  readonly menuAberto = signal(false);
  readonly enviado = signal(false);

  readonly menu = [
    { id: 'modulos', rotulo: 'Módulos' },
    { id: 'solucoes', rotulo: 'Soluções' },
    { id: 'integracoes', rotulo: 'Integrações' },
    { id: 'seguranca', rotulo: 'Segurança' },
    { id: 'planos', rotulo: 'Planos' },
  ];

  readonly logos = ['Bancos', 'Excel', 'Email', 'Nuvem', 'Contabilidade'];
  readonly apps = ['HCM', 'XLS', '@', 'Kz'];
  readonly avatares = [
    { sigla: 'AD', cor: '#1668d9' },
    { sigla: 'JM', cor: '#0b5a8a' },
    { sigla: 'LC', cor: '#4aa3ff' },
  ];
  readonly flutuantes = [
    { topo: 14, atraso: 0, titulo: 'Jecuz HCM', texto: 'Salários de março processados' },
    { topo: 110, atraso: -2, titulo: 'Jecuz Recons', texto: '96% dos movimentos conciliados' },
  ];
  readonly pontos = [1, 2, 3, 4];

  readonly fluxos = [
    { titulo: 'Automação de processos', texto: 'Salários, encargos e conciliações executados de forma automática e auditável.' },
    { titulo: 'Integração total', texto: 'Pessoas, finanças e operações partilham os mesmos dados, sem duplicação.' },
    { titulo: 'Eficiência', texto: 'Menos folhas de cálculo e mais tempo para decisões que importam.' },
  ];
  readonly notificacoes = [
    { titulo: 'Processamento de março', texto: 'Concluído e enviado ao banco' },
    { titulo: 'Extrato reconciliado', texto: '96% dos movimentos conciliados' },
    { titulo: 'Pedido de férias', texto: 'Aprovado pelo gestor' },
  ];

  readonly solucoes: Solucao[] = [
    { titulo: 'Gestão de pessoas', texto: 'Ciclo de vida completo do colaborador.', d: 'M5.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M15 9a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0' },
    { titulo: 'Folha salarial', texto: 'Cálculo automático e recibos.', d: 'M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0' },
    { titulo: 'Reconciliação', texto: 'Extratos e registos sempre alinhados.', d: 'M4 8h13l-3-3M20 16H7l3 3' },
    { titulo: 'Auditoria', texto: 'Histórico de quem fez o quê.', d: 'M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6zM9 12l2 2 4-4' },
    { titulo: 'Assiduidade', texto: 'Presenças, férias e ausências.', d: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3 2' },
    { titulo: 'Autosserviço', texto: 'Cada pessoa gere o que é seu.', d: 'M7 3h10a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M7.5 17c.8-2 2.4-3 4.5-3s3.7 1 4.5 3' },
    { titulo: 'Recrutamento', texto: 'Vagas e candidaturas num só lugar.', d: 'M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 7V5h6v2' },
    { titulo: 'Relatórios', texto: 'Indicadores prontos para decidir.', d: 'M3 20h18M6 16v-5M11 16V6M16 16v-8M21 16V4' },
  ];

  readonly integracoes = [
    { t: 'XLS' }, { t: '@' }, { t: 'Kz' }, { t: 'J', grande: true }, { t: 'API' }, { t: 'PDF' }, { t: 'CSV' },
  ];

  readonly seguranca = [
    { titulo: 'Acesso por perfil', texto: 'Cada pessoa vê só o que lhe compete' },
    { titulo: 'Registo de auditoria', texto: 'Todas as alterações rastreáveis' },
    { titulo: 'Cópias de segurança', texto: 'Dados protegidos e recuperáveis' },
    { titulo: 'Ligação segura', texto: 'Acesso pelo navegador, em qualquer lugar' },
  ];

  readonly planos: Plano[] = [
    { nome: 'Essencial', para: 'Para equipas em crescimento', itens: ['Jecuz HCM', 'Portal do Colaborador', 'Suporte por email'], cta: 'Pedir proposta' },
    { nome: 'Profissional', para: 'O mais escolhido', itens: ['HCM e Recons', 'Portal do Colaborador', 'Relatórios avançados', 'Suporte prioritário'], cta: 'Experimente grátis', destaque: true },
    { nome: 'Empresarial', para: 'Para operações complexas', itens: ['Todos os módulos', 'Integrações à medida', 'Gestor de conta dedicado'], cta: 'Falar connosco' },
  ];

  readonly interesses = ['Jecuz HCM', 'Jecuz Recons', 'Portal do Colaborador', 'Site', 'Todos os módulos'];

  alternarMenu(): void {
    this.menuAberto.update((v) => !v);
  }

  irPara(evento: Event, id: string): void {
    evento.preventDefault();
    this.menuAberto.set(false);
    const reduzir = this.doc.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.doc.getElementById(id)?.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'start' });
  }

  enviar(evento: Event): void {
    evento.preventDefault();
    // Ligar aqui o serviço que envia o pedido (HttpClient) quando existir API.
    this.enviado.set(true);
    (evento.target as HTMLFormElement).reset();
  }
}