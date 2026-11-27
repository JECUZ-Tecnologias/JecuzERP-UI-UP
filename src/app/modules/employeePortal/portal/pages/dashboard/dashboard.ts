import {
  Component,
  AfterViewInit,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  ChangeDetectorRef,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Chart, ChartEvent, registerables, ScriptableContext } from 'chart.js';

Chart.register(...registerables);

interface Marker {
  x: number;
  y: number;
  bottom: number;
}

interface PortalLink {
  label: string;
  route: string;
  group: string;
}

type SalaryKey = 'gross' | 'net' | 'ded';
type AttendanceKey = 'worked' | 'absent';
type CommTab = 'announcements' | 'news' | 'events' | 'ads';

// Paleta da empresa: azul + azul bebé / água
const COLORS = {
  blue: '#0f4a7b', // azul principal
  azure: '#1f7ab8', // azul médio
  aqua: '#22b8cf', // água
  sky: '#8fd3f4', // azul bebé
  skySoft: '#e3f3fb', // azul bebé muito claro
  track: '#e3eef7', // fundo das barras/medidor
};

// Índice de pesquisa com TODAS as rotas do sidebar do portal
const group = (name: string, items: [string, string][]): PortalLink[] =>
  items.map(([label, path]) => ({ label, route: '/portal/' + path, group: name }));

const PORTAL_LINKS: PortalLink[] = [
  ...group('Principal', [
    ['Dashboard', 'dashboard'],
    ['Notificações', 'notifications'],
  ]),
  ...group('Meu Perfil', [
    ['Meus Dados', 'profile/personal'],
    ['Dados Profissionais', 'profile/professional'],
    ['Dados Bancários', 'profile/bank'],
    ['Dependentes', 'profile/dependents'],
  ]),
  ...group('Assiduidade', [
    ['Ponto', 'attendance/time'],
    ['Minha Assiduidade', 'attendance/time-history'],
    ['Horários', 'attendance/schedules'],
    ['Faltas', 'attendance/my-faults'],
    ['Ausências', 'attendance/my-absences'],
    ['Banco de Horas', 'attendance/bank-balance'],
  ]),
  ...group('Férias e Licenças', [
    ['Minhas Férias', 'vacation/mine'],
    ['Solicitar Férias', 'vacation/request'],
    ['Saldo de Férias', 'vacation/balance'],
    ['Calendário de Férias', 'vacation/calendar'],
    ['Férias da Equipa', 'vacation/team'],
    ['Licenças', 'vacation/absence'],
  ]),
  ...group('Formação e Desenvolvimento', [
    ['Catálogo de Formações', 'training/catalog'],
    ['Minhas Formações', 'training/mine'],
    ['Formações Em Curso', 'training/in-progress'],
    ['Formações Concluídas', 'training/completed'],
    ['Plano de Desenvolvimento', 'training/development-plan'],
  ]),
  ...group('Carreira', [
    ['Avaliações de Desempenho', 'evaluations'],
    ['Objetivos', 'evaluations/objectives'],
    ['Promoções', 'career/promotions'],
    ['Progressões', 'career/progressions'],
  ]),
  ...group('Remuneração', [
    ['Meu Salário', 'payments/salary'],
    ['Recibos de Vencimento', 'payments/receipts'],
    ['Adiantamentos', 'payments/advances'],
    ['Bonificações', 'payments/bonuses'],
    ['Reembolsos', 'payments/reimbursements'],
    ['Histórico de Pagamentos', 'payments/history'],
  ]),
  ...group('Benefícios', [
    ['Meus Benefícios', 'benefits/mine'],
    ['Benefícios Disponíveis', 'benefits/available'],
    ['Histórico de Benefícios', 'benefits/history'],
  ]),
  ...group('Pedidos', [
    ['Novo Pedido', 'requests/new'],
    ['Meus Pedidos', 'requests/ongoing'],
    ['Pedidos Pendentes', 'requests/pending'],
    ['Histórico de Pedidos', 'requests/history'],
  ]),
  ...group('Documentos', [
    ['Meus Documentos', 'documents/personal'],
    ['Declarações', 'documents/declarations'],
    ['Certificados', 'documents/certificates'],
  ]),
  ...group('Atendimento', [
    ['Central de Ajuda', 'helpdesk'],
    ['Abrir Atendimento', 'helpdesk/new'],
    ['Meus Atendimentos', 'helpdesk/mine'],
    ['Histórico de Atendimentos', 'helpdesk/history'],
  ]),
  ...group('Comunicação', [
    ['Comunicados', 'communication/announcements'],
    ['Notícias', 'communication/news-list'],
    ['Eventos', 'communication/events'],
    ['Anúncios', 'communication/ads'],
  ]),
  ...group('Equipa e Organização', [
    ['Minha Equipa', 'my-team'],
    ['Diretório', 'employee-directory'],
    ['Organograma', 'organogram'],
  ]),
  ...group('Jurídico', [['Processos Disciplinares', 'legal/disciplinary']]),
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class Dashboard implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('salaryLine') salaryLineRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('performanceGauge') performanceGaugeRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('attendanceBar') attendanceBarRef!: ElementRef<HTMLCanvasElement>;

  // TODO: ligar ao utilizador autenticado
  userName = 'Colaborador';

  // =====================================================================
  // Dados Reais do Jecuz ERP (Simulados para o Dashboard)
  // Substituir pelos serviços do portal quando estiverem disponíveis.
  // =====================================================================

  notificationsCount = 3;
  pendingRequests = 4;
  ongoingRequests = 2;
  faultsThisMonth = 1;
  bankHoursMinutes = 12 * 60 + 30; // saldo do banco de horas em minutos
  vacation = { total: 22, taken: 12, next: '15 – 30 Dez' };
  completedTrainings = 8;

  // ---- Relógio / Ponto ----
  now = new Date();
  readonly scheduleLabel = '08:00 – 17:00';
  punches: { type: 'Entrada' | 'Saída'; time: Date }[] = [];

  // ---- Pesquisa global no portal ----
  searchTerm = '';
  searchOpen = false;

  // ---- Atalhos ----
  readonly quickLinks = [
    { label: 'Solicitar Férias', route: '/portal/vacation/request', icon: 'bi-airplane' },
    { label: 'Recibos de Vencimento', route: '/portal/payments/receipts', icon: 'bi-receipt' },
    { label: 'Novo Pedido', route: '/portal/requests/new', icon: 'bi-plus-circle' },
    { label: 'Declarações', route: '/portal/documents/declarations', icon: 'bi-file-earmark-text' },
    { label: 'Abrir Atendimento', route: '/portal/helpdesk/new', icon: 'bi-headset' },
    { label: 'Meus Dados', route: '/portal/profile/personal', icon: 'bi-person-vcard' },
    { label: 'Organograma', route: '/portal/organogram', icon: 'bi-diagram-3' },
    { label: 'Diretório', route: '/portal/employee-directory', icon: 'bi-journal-bookmark' },
  ];

  // ---- Remuneração ----
  readonly salaryLinks = [
    { label: 'Recibos', route: '/portal/payments/receipts' },
    { label: 'Adiantamentos', route: '/portal/payments/advances' },
    { label: 'Bonificações', route: '/portal/payments/bonuses' },
    { label: 'Reembolsos', route: '/portal/payments/reimbursements' },
    { label: 'Histórico', route: '/portal/payments/history' },
  ];

  // ---- Assiduidade ----
  readonly attendanceLinks = [
    { label: 'Faltas', route: '/portal/attendance/my-faults' },
    { label: 'Ausências', route: '/portal/attendance/my-absences' },
    { label: 'Banco de Horas', route: '/portal/attendance/bank-balance' },
    { label: 'Horários', route: '/portal/attendance/schedules' },
  ];

  // ---- Avaliação de desempenho ----
  performanceScore = 74;
  performancePrev = 71;

  // ---- Objetivos ----
  objectives = [
    { name: 'Reduzir o tempo de resposta aos pedidos', value: 72, due: '31 Dez', color: 'blue' },
    { name: 'Concluir o plano de formação anual', value: 55, due: '15 Dez', color: 'aqua' },
    { name: 'Documentar os processos da equipa', value: 38, due: '31 Jan', color: 'azure' },
    { name: 'Melhorar a taxa de satisfação interna', value: 20, due: '28 Fev', color: 'sky' },
  ];

  readonly careerLinks = [
    { label: 'Avaliações', route: '/portal/evaluations' },
    { label: 'Promoções', route: '/portal/career/promotions' },
    { label: 'Progressões', route: '/portal/career/progressions' },
  ];

  // ---- Formações em curso ----
  trainings = [
    { title: 'Segurança no Trabalho', value: 60, color: 'blue' },
    { title: 'Excel Avançado', value: 35, color: 'aqua' },
    { title: 'Liderança de Equipas', value: 80, color: 'azure' },
  ];

  readonly trainingLinks = [
    { label: 'Catálogo', route: '/portal/training/catalog' },
    { label: 'Concluídas', route: '/portal/training/completed' },
    { label: 'Plano de Desenvolvimento', route: '/portal/training/development-plan' },
  ];

  readonly vacationLinks = [
    { label: 'Minhas Férias', route: '/portal/vacation/mine' },
    { label: 'Calendário', route: '/portal/vacation/calendar' },
    { label: 'Equipa', route: '/portal/vacation/team' },
    { label: 'Licenças', route: '/portal/vacation/absence' },
  ];

  // ---- Perfil ----
  profileSections = [
    { label: 'Meus Dados', route: '/portal/profile/personal', done: true },
    { label: 'Dados Profissionais', route: '/portal/profile/professional', done: true },
    { label: 'Dados Bancários', route: '/portal/profile/bank', done: true },
    { label: 'Dependentes', route: '/portal/profile/dependents', done: false },
  ];

  // ---- Benefícios ----
  benefits = [
    { name: 'Seguro de Saúde', status: 'Ativo', icon: 'bi-heart-pulse' },
    { name: 'Subsídio de Transporte', status: 'Ativo', icon: 'bi-bus-front' },
    { name: 'Subsídio de Alimentação', status: 'Ativo', icon: 'bi-cup-hot' },
    { name: 'Plano de Pensões', status: 'Disponível', icon: 'bi-piggy-bank' },
  ];

  // ---- Serviços (pedidos, documentos, atendimento, jurídico) ----
  services = [
    { label: 'Pedidos em curso', count: this.ongoingRequests, route: '/portal/requests/ongoing', icon: 'bi-arrow-repeat' },
    { label: 'Pedidos pendentes', count: this.pendingRequests, route: '/portal/requests/pending', icon: 'bi-hourglass-split' },
    { label: 'Atendimentos abertos', count: 1, route: '/portal/helpdesk/mine', icon: 'bi-headset' },
    { label: 'Documentos disponíveis', count: 3, route: '/portal/documents/personal', icon: 'bi-folder2-open' },
    { label: 'Processos disciplinares', count: 0, route: '/portal/legal/disciplinary', icon: 'bi-shield-check' },
  ];

  // ---- Comunicação ----
  readonly commTabs: { key: CommTab; label: string; route: string }[] = [
    { key: 'announcements', label: 'Comunicados', route: '/portal/communication/announcements' },
    { key: 'news', label: 'Notícias', route: '/portal/communication/news-list' },
    { key: 'events', label: 'Eventos', route: '/portal/communication/events' },
    { key: 'ads', label: 'Anúncios', route: '/portal/communication/ads' },
  ];
  activeCommTab: CommTab = 'announcements';

  private readonly commData: Record<CommTab, { title: string; date: string }[]> = {
    announcements: [
      { title: 'Calendário de feriados de 2027', date: '24 Nov' },
      { title: 'Atualização da política de assiduidade', date: '19 Nov' },
      { title: 'Encerramento do ano fiscal: prazos internos', date: '12 Nov' },
    ],
    news: [
      { title: 'Resultados do 3.º trimestre', date: '22 Nov' },
      { title: 'Nova plataforma de formação disponível', date: '15 Nov' },
      { title: 'Novos colaboradores integram a empresa', date: '08 Nov' },
    ],
    events: [
      { title: 'Formação de segurança no trabalho', date: '02 Dez' },
      { title: 'Reunião geral de fim de ano', date: '12 Dez' },
      { title: 'Confraternização de fim de ano', date: '18 Dez' },
    ],
    ads: [
      { title: 'Equipamento de escritório para doação', date: '20 Nov' },
      { title: 'Boleia partilhada entre colegas', date: '14 Nov' },
    ],
  };

  // ---- Equipa ----
  team = [
    { name: 'Ana Costa', role: 'Designer', status: 'Presente' },
    { name: 'Bruno Mendes', role: 'Desenvolvedor', status: 'Presente' },
    { name: 'Carla Neto', role: 'Marketing', status: 'Férias' },
    { name: 'David Lopes', role: 'Gestão de Projetos', status: 'Ausente' },
  ];

  // =====================================================================
  // Dados dos gráficos
  // =====================================================================
  readonly rangeOptions = [3, 5, 7];
  readonly monthRangeOptions = [3, 6, 11];

  private readonly years = ['2019', '2020', '2021', '2022', '2023', '2024', '2025'];
  private readonly gross = [420, 450, 480, 520, 560, 610, 650];
  private readonly net = [340, 365, 390, 420, 450, 490, 520];

  private readonly months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov'];
  private readonly worked = [21, 20, 22, 21, 20, 22, 23, 21, 22, 21, 19];
  private readonly absent = [1, 2, 0, 1, 3, 0, 1, 2, 0, 1, 1];

  salaryRange = 7;
  attendanceRange = 6;

  // Índices em destaque (mudam ao clicar no gráfico)
  salaryHighlight = 6;
  attendanceHighlight = 10;

  // Legendas clicáveis (mostram/escondem séries). datasetIndex = posição no Chart.js
  salarySeries: { key: SalaryKey; label: string; color: string; visible: boolean; datasetIndex: number }[] = [
    { key: 'gross', label: 'Salário Bruto', color: 'blue', visible: true, datasetIndex: 2 },
    { key: 'net', label: 'Salário Líquido', color: 'aqua', visible: true, datasetIndex: 1 },
    { key: 'ded', label: 'Descontos', color: 'sky', visible: true, datasetIndex: 0 },
  ];

  attendanceSeries: { key: AttendanceKey; label: string; color: string; visible: boolean; datasetIndex: number }[] = [
    { key: 'worked', label: 'Dias trabalhados', color: 'blue', visible: true, datasetIndex: 1 },
    { key: 'absent', label: 'Faltas e ausências', color: 'sky', visible: true, datasetIndex: 0 },
  ];

  // Posições (em px) dos marcadores sobre os gráficos
  salaryMarker: Marker | null = null;
  attendanceMarker: Marker | null = null;

  private salaryChart?: Chart;
  private gaugeChart?: Chart;
  private attendanceChart?: Chart;
  private destroyed = false;
  private timer?: ReturnType<typeof setInterval>;

  constructor(
    private cdr: ChangeDetectorRef,
    private host: ElementRef<HTMLElement>,
  ) {}

  // =====================================================================
  // Ciclo de vida
  // =====================================================================
  ngOnInit(): void {
    this.timer = setInterval(() => {
      this.now = new Date();
      this.cdr.markForCheck();
    }, 1000);
  }

  ngAfterViewInit(): void {
    this.removeShellGutters();
    setTimeout(() => {
      this.createSalaryLineChart();
      this.createPerformanceGauge();
      this.createAttendanceBarChart();
    }, 100);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.timer) clearInterval(this.timer);
    this.salaryChart?.destroy();
    this.gaugeChart?.destroy();
    this.attendanceChart?.destroy();
  }

  // Mede o padding do contentor do layout e anula-o (fundo a 100% da largura e altura)
  @HostListener('window:resize')
  removeShellGutters(): void {
    const host = this.host.nativeElement;
    const sides: [string, string][] = [
      ['top', '--pad-t'],
      ['right', '--pad-r'],
      ['bottom', '--pad-b'],
      ['left', '--pad-l'],
    ];

    for (const [side, prop] of sides) {
      let el = host.parentElement;
      let value = 0;
      while (el && el !== document.body) {
        const v = parseFloat(getComputedStyle(el).getPropertyValue(`padding-${side}`)) || 0;
        if (v > 0) {
          value = v;
          break;
        }
        el = el.parentElement;
      }
      host.style.setProperty(prop, `${value}px`);
    }
  }

  // Fecha a lista de pesquisa ao clicar fora
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.searchOpen) return;
    const wrap = this.host.nativeElement.querySelector('.search-wrap');
    if (wrap && !wrap.contains(event.target as Node)) this.searchOpen = false;
  }

  // =====================================================================
  // Cabeçalho: saudação, relógio e pesquisa
  // =====================================================================
  get greeting(): string {
    const h = this.now.getHours();
    if (h < 12) return 'Bom dia';
    if (h < 19) return 'Boa tarde';
    return 'Boa noite';
  }

  get clockTime(): string {
    return this.now.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  get clockDate(): string {
    const text = this.now.toLocaleDateString('pt-PT', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
  }

  private normalize(value: string): string {
    return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  get searchResults(): PortalLink[] {
    const term = this.normalize(this.searchTerm.trim());
    if (!term) return [];
    return PORTAL_LINKS.filter(
      (l) => this.normalize(l.label).includes(term) || this.normalize(l.group).includes(term),
    ).slice(0, 8);
  }

  onSearch(value: string): void {
    this.searchTerm = value;
    this.searchOpen = true;
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.searchOpen = false;
  }

  // =====================================================================
  // KPIs (todos navegam para a página correspondente)
  // =====================================================================
  get vacationBalance(): number {
    return this.vacation.total - this.vacation.taken;
  }

  get bankHoursLabel(): string {
    const sign = this.bankHoursMinutes >= 0 ? '+' : '-';
    const abs = Math.abs(this.bankHoursMinutes);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return `${sign}${h}h${m ? ' ' + String(m).padStart(2, '0') + 'm' : ''}`;
  }

  get kpis() {
    return [
      {
        label: 'Saldo de Férias',
        value: `${this.vacationBalance} dias`,
        hint: `de ${this.vacation.total} dias`,
        icon: 'bi-umbrella-fill',
        color: 'blue',
        progress: Math.round((this.vacationBalance / this.vacation.total) * 100),
        route: '/portal/vacation/balance',
      },
      {
        label: 'Banco de Horas',
        value: this.bankHoursLabel,
        hint: this.bankHoursMinutes >= 0 ? 'a seu favor' : 'em dívida',
        icon: 'bi-clock-history',
        color: 'aqua',
        progress: Math.min(100, Math.round((Math.abs(this.bankHoursMinutes) / (40 * 60)) * 100)),
        route: '/portal/attendance/bank-balance',
      },
      {
        label: 'Pedidos Pendentes',
        value: String(this.pendingRequests),
        hint: `${this.ongoingRequests} em curso`,
        icon: 'bi-hourglass-split',
        color: 'azure',
        progress: Math.min(100, this.pendingRequests * 20),
        route: '/portal/requests/pending',
      },
      {
        label: 'Formações em Curso',
        value: String(this.trainings.length),
        hint: `${this.completedTrainings} concluídas`,
        icon: 'bi-mortarboard-fill',
        color: 'sky',
        progress: Math.round(this.trainings.reduce((a, t) => a + t.value, 0) / this.trainings.length),
        route: '/portal/training/in-progress',
      },
      {
        label: 'Faltas no Mês',
        value: String(this.faultsThisMonth),
        hint: 'este mês',
        icon: 'bi-calendar-x-fill',
        color: 'deep',
        progress: Math.min(100, this.faultsThisMonth * 25),
        route: '/portal/attendance/my-faults',
      },
      {
        label: 'Notificações',
        value: String(this.notificationsCount),
        hint: 'por ler',
        icon: 'bi-bell-fill',
        color: 'blue',
        progress: Math.min(100, this.notificationsCount * 20),
        route: '/portal/notifications',
      },
    ];
  }

  // =====================================================================
  // Ponto (relógio em tempo real + registo de entrada/saída)
  // =====================================================================
  get clockedIn(): boolean {
    const last = this.punches[this.punches.length - 1];
    return !!last && last.type === 'Entrada';
  }

  get recentPunches() {
    return [...this.punches].reverse().slice(0, 4);
  }

  get workedLabel(): string {
    let total = 0;
    let start: Date | null = null;
    for (const p of this.punches) {
      if (p.type === 'Entrada') {
        start = p.time;
      } else if (start) {
        total += p.time.getTime() - start.getTime();
        start = null;
      }
    }
    if (start) total += this.now.getTime() - start.getTime();
    const minutes = Math.floor(total / 60000);
    return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`;
  }

  // TODO: ligar ao serviço de assiduidade para gravar o registo no servidor
  togglePunch(): void {
    this.punches = [...this.punches, { type: this.clockedIn ? 'Saída' : 'Entrada', time: new Date() }];
  }

  // =====================================================================
  // Avaliação, objetivos, formação, férias, perfil
  // =====================================================================
  get performanceLevel(): string {
    const v = this.performanceScore;
    if (v >= 80) return 'Excelente';
    if (v >= 60) return 'Bom';
    if (v >= 40) return 'Regular';
    return 'Baixo';
  }

  get performanceDelta(): number {
    return this.performanceScore - this.performancePrev;
  }

  get objectivesAverage(): number {
    return Math.round(this.objectives.reduce((a, o) => a + o.value, 0) / this.objectives.length);
  }

  get vacationProgress(): number {
    return Math.round((this.vacation.taken / this.vacation.total) * 100);
  }

  get profileCompletion(): number {
    return Math.round((this.profileSections.filter((s) => s.done).length / this.profileSections.length) * 100);
  }

  // =====================================================================
  // Comunicação (tabs)
  // =====================================================================
  setCommTab(tab: CommTab): void {
    this.activeCommTab = tab;
  }

  get commItems() {
    return this.commData[this.activeCommTab];
  }

  get activeCommRoute(): string {
    return this.commTabs.find((t) => t.key === this.activeCommTab)!.route;
  }

  initials(name: string): string {
    return name
      .split(' ')
      .map((p) => p.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  // =====================================================================
  // Dados derivados dos gráficos
  // =====================================================================
  private salaryData() {
    const start = this.years.length - this.salaryRange;
    const gross = this.gross.slice(start);
    const net = this.net.slice(start);
    return {
      labels: this.years.slice(start),
      gross,
      net,
      ded: gross.map((g, i) => g - net[i]),
    };
  }

  private attendanceData() {
    const start = this.months.length - this.attendanceRange;
    return {
      labels: this.months.slice(start),
      worked: this.worked.slice(start),
      absent: this.absent.slice(start),
    };
  }

  get salaryPeriodLabel(): string {
    const d = this.salaryData();
    return `${d.labels[0]} – ${d.labels[d.labels.length - 1]}`;
  }

  get attendancePeriodLabel(): string {
    const d = this.attendanceData();
    return `${d.labels[0]} – ${d.labels[d.labels.length - 1]} 2026`;
  }

  get salaryTip() {
    const d = this.salaryData();
    const i = Math.min(this.salaryHighlight, d.labels.length - 1);
    return { year: d.labels[i], gross: d.gross[i], net: d.net[i], ded: d.ded[i] };
  }

  salaryValue(key: SalaryKey): number {
    return this.salaryTip[key];
  }

  get attendanceTip() {
    const d = this.attendanceData();
    const i = Math.min(this.attendanceHighlight, d.labels.length - 1);
    const worked = d.worked[i];
    const absent = d.absent[i];
    return {
      month: d.labels[i],
      worked,
      absent,
      rate: Math.round((worked / (worked + absent)) * 100),
    };
  }

  attendanceValue(key: AttendanceKey): number {
    return this.attendanceTip[key];
  }

  // =====================================================================
  // Interações dos gráficos
  // =====================================================================
  setSalaryRange(value: string): void {
    this.salaryRange = Number(value);
    this.salaryHighlight = this.salaryRange - 1;
    const chart = this.salaryChart;
    if (!chart) return;
    const d = this.salaryData();
    chart.data.labels = d.labels;
    chart.data.datasets[0].data = d.ded;
    chart.data.datasets[1].data = d.net;
    chart.data.datasets[2].data = d.gross;
    chart.update();
  }

  setAttendanceRange(value: string): void {
    this.attendanceRange = Number(value);
    this.attendanceHighlight = this.attendanceRange - 1;
    const chart = this.attendanceChart;
    if (!chart) return;
    const d = this.attendanceData();
    chart.data.labels = d.labels;
    chart.data.datasets[0].data = d.absent;
    chart.data.datasets[1].data = d.worked;
    chart.update();
  }

  toggleSalarySeries(index: number): void {
    const s = this.salarySeries[index];
    s.visible = !s.visible;
    this.salaryChart?.setDatasetVisibility(s.datasetIndex, s.visible);
    this.salaryChart?.update();
  }

  toggleAttendanceSeries(index: number): void {
    const s = this.attendanceSeries[index];
    s.visible = !s.visible;
    this.attendanceChart?.setDatasetVisibility(s.datasetIndex, s.visible);
    this.attendanceChart?.update();
  }

  downloadChart(which: 'salary' | 'gauge' | 'attendance'): void {
    const chart = { salary: this.salaryChart, gauge: this.gaugeChart, attendance: this.attendanceChart }[which];
    if (!chart) return;
    const link = document.createElement('a');
    link.href = chart.toBase64Image();
    link.download = `dashboard-${which}.png`;
    link.click();
  }

  // Devolve o índice (ano/mês) clicado no gráfico
  private clickedIndex(chart: Chart, event: ChartEvent): number | null {
    const native = event.native;
    if (!native) return null;
    const points = chart.getElementsAtEventForMode(native, 'index', { intersect: false }, true);
    return points.length ? points[0].index : null;
  }

  // Gradiente vertical que acompanha a área do gráfico
  private gradient(ctx: ScriptableContext<any>, from: string, to: string): CanvasGradient | string {
    const area = ctx.chart.chartArea;
    if (!area) return from;
    const g = ctx.chart.ctx.createLinearGradient(0, area.top, 0, area.bottom);
    g.addColorStop(0, from);
    g.addColorStop(1, to);
    return g;
  }

  // =====================================================================
  // Marcadores (linha tracejada + ponto + caixa flutuante)
  // =====================================================================
  private computeMarker(chart: Chart | undefined, order: number[], index: number): Marker | null {
    if (!chart || !chart.chartArea) return null;
    const dataset = order.find((i) => chart.isDatasetVisible(i));
    if (dataset === undefined) return null;
    const element = chart.getDatasetMeta(dataset).data[index];
    if (!element) return null;
    return { x: element.x, y: element.y, bottom: chart.chartArea.bottom };
  }

  private sameMarker(a: Marker | null, b: Marker | null): boolean {
    if (!a || !b) return a === b;
    return Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) < 0.5 && Math.abs(a.bottom - b.bottom) < 0.5;
  }

  private updateMarkers(): void {
    if (this.destroyed) return;

    const salaryIndex = Math.min(this.salaryHighlight, this.salaryRange - 1);
    const attendanceIndex = Math.min(this.attendanceHighlight, this.attendanceRange - 1);

    const salary = this.computeMarker(this.salaryChart, [2, 1, 0], salaryIndex);
    const attendance = this.computeMarker(this.attendanceChart, [1, 0], attendanceIndex);

    let changed = false;
    if (!this.sameMarker(this.salaryMarker, salary)) {
      this.salaryMarker = salary;
      changed = true;
    }
    if (!this.sameMarker(this.attendanceMarker, attendance)) {
      this.attendanceMarker = attendance;
      changed = true;
    }
    if (changed) this.cdr.detectChanges();
  }

  // =====================================================================
  // Criação dos gráficos
  // =====================================================================

  // 1. Evolução Salarial (linhas)
  private createSalaryLineChart(): void {
    const d = this.salaryData();
    const highlightRadius = (ctx: ScriptableContext<'line'>) => (ctx.dataIndex === this.salaryHighlight ? 6 : 0);

    this.salaryChart = new Chart(this.salaryLineRef.nativeElement, {
      type: 'line',
      data: {
        labels: d.labels,
        datasets: [
          {
            label: 'Descontos',
            data: d.ded,
            borderColor: COLORS.sky, // Azul bebé
            backgroundColor: 'transparent',
            tension: 0.45,
            borderWidth: 3,
            pointRadius: highlightRadius,
            pointHoverRadius: 6,
            pointBackgroundColor: COLORS.sky,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
          },
          {
            label: 'Salário Líquido',
            data: d.net,
            borderColor: COLORS.aqua, // Água
            backgroundColor: 'transparent',
            tension: 0.45,
            borderWidth: 3,
            pointRadius: highlightRadius,
            pointHoverRadius: 6,
            pointBackgroundColor: COLORS.aqua,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
          },
          {
            label: 'Salário Bruto',
            data: d.gross,
            borderColor: COLORS.blue, // Azul principal
            backgroundColor: 'transparent',
            tension: 0.45,
            borderWidth: 3,
            pointRadius: highlightRadius,
            pointHoverRadius: 6,
            pointBackgroundColor: COLORS.blue,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 76 } }, // espaço para a caixa flutuante
        animation: { onComplete: () => this.updateMarkers() },
        onResize: () => this.updateMarkers(),
        onClick: (event, _elements, chart) => {
          const index = this.clickedIndex(chart, event);
          if (index === null) return;
          this.salaryHighlight = index;
          chart.update('none');
          this.updateMarkers();
          this.cdr.detectChanges();
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#ffffff',
            titleColor: '#0f2f52',
            bodyColor: '#5b6f87',
            borderColor: '#d6e6f2',
            borderWidth: 1,
            padding: 10,
            cornerRadius: 12,
            titleFont: { family: 'Inter', size: 12, weight: 600 },
            bodyFont: { family: 'Inter', size: 12 },
            callbacks: {
              label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y}k`,
            },
          },
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: '#5b6f87', font: { family: 'Inter', size: 11 } },
          },
          y: {
            beginAtZero: true,
            grid: { color: '#edf3f9' },
            border: { display: false },
            ticks: {
              color: '#5b6f87',
              callback: (value) => `${value}k`,
              font: { family: 'Inter', size: 11 },
            },
          },
        },
      },
    });
  }

  // 2. Avaliação de Desempenho (semi-círculo)
  private createPerformanceGauge(): void {
    this.gaugeChart = new Chart(this.performanceGaugeRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Pontuação', 'Em falta'],
        datasets: [
          {
            data: [this.performanceScore, 100 - this.performanceScore],
            // Função única no dataset: o índice 1 é a parte "vazia", o índice 0 leva o gradiente
            backgroundColor: (ctx: ScriptableContext<'doughnut'>) => {
              if (ctx.dataIndex === 1) return COLORS.track;
              const area = ctx.chart.chartArea;
              if (!area) return COLORS.blue;
              const g = ctx.chart.ctx.createLinearGradient(area.left, area.bottom, area.right, area.top);
              g.addColorStop(0, COLORS.sky);
              g.addColorStop(1, COLORS.blue);
              return g;
            },
            borderWidth: 0,
            borderRadius: 20,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        circumference: 180,
        rotation: 270,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
      },
    });
  }

  // 3. Assiduidade (barras)
  private createAttendanceBarChart(): void {
    const d = this.attendanceData();

    this.attendanceChart = new Chart(this.attendanceBarRef.nativeElement, {
      type: 'bar',
      data: {
        labels: d.labels,
        datasets: [
          {
            label: 'Faltas e ausências',
            data: d.absent,
            backgroundColor: (ctx) => this.gradient(ctx, COLORS.sky, COLORS.skySoft), // Azul bebé
            borderRadius: 8,
            borderSkipped: false,
            barThickness: 12,
          },
          {
            label: 'Dias trabalhados',
            data: d.worked,
            backgroundColor: (ctx) => this.gradient(ctx, COLORS.blue, COLORS.aqua), // Azul → água
            borderRadius: 8,
            borderSkipped: false,
            barThickness: 12,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: { padding: { top: 76 } }, // espaço para a caixa flutuante
        animation: { onComplete: () => this.updateMarkers() },
        onResize: () => this.updateMarkers(),
        onClick: (event, _elements, chart) => {
          const index = this.clickedIndex(chart, event);
          if (index === null) return;
          this.attendanceHighlight = index;
          chart.update('none');
          this.updateMarkers();
          this.cdr.detectChanges();
        },
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: '#5b6f87', font: { family: 'Inter', size: 11 } },
          },
          y: {
            min: 0,
            max: 25,
            grid: { color: '#edf3f9' },
            border: { display: false },
            ticks: { color: '#5b6f87', stepSize: 5, font: { family: 'Inter', size: 11 } },
          },
        },
      },
    });
  }
}