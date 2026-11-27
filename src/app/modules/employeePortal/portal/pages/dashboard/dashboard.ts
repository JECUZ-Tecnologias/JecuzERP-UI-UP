import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

interface MetricItem {
  icon: string;
  colorClass: string;
  label: string;
  value: string;
  suffix?: string;
  trend: string;
  trendIcon: string;
  trendClass: 'trend-up' | 'trend-warning' | 'trend-down';
}

interface ActivityItem {
  icon: string;
  iconBg: string;
  text: string;
  time: string;
}

interface UpcomingEvent {
  title: string;
  date: string;
  color: string;
}

interface RequestItem {
  icon: string;
  color: string;
  type: string;
  date: string;
  status: string;
  statusClass: string;
  action: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class Dashboard implements AfterViewInit {
  @ViewChild('timeDonut') timeDonutRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('performanceBar') performanceBarRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('attendanceGauge') attendanceGaugeRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('goalsGauge') goalsGaugeRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('profileGauge') profileGaugeRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('trainingGauge') trainingGaugeRef!: ElementRef<HTMLCanvasElement>;

  viewMode: 'list' | 'grid' = 'list'; // Modo de visualização

  metrics: MetricItem[] = [
    { icon: 'bi-clock-history', colorClass: 'icon-blue', label: 'Horas Trabalhadas (Mês)', value: '160', suffix: 'h', trend: '+8% vs Mês Ant.', trendIcon: 'bi-arrow-up-right', trendClass: 'trend-up' },
    { icon: 'bi-file-earmark-text', colorClass: 'icon-cyan', label: 'Pedidos Pendentes', value: '4', suffix: '', trend: 'Aguardando', trendIcon: 'bi-hourglass-split', trendClass: 'trend-warning' },
    { icon: 'bi-umbrella', colorClass: 'icon-green', label: 'Saldo de Férias', value: '12', suffix: ' dias', trend: 'Disponível', trendIcon: 'bi-check-circle', trendClass: 'trend-up' },
    { icon: 'bi-mortarboard', colorClass: 'icon-purple', label: 'Formações Concluídas', value: '8', suffix: '', trend: '2 em andamento', trendIcon: 'bi-arrow-repeat', trendClass: 'trend-warning' },
  ];

  widgets = [
    { icon: 'bi-megaphone', color: 'icon-blue', title: 'Comunicados', desc: '3 novos esta semana' },
    { icon: 'bi-people', color: 'icon-cyan', title: 'Equipa', desc: '8 colegas no departamento' },
    { icon: 'bi-folder2-open', color: 'icon-green', title: 'Documentos', desc: '5 para revisar' },
    { icon: 'bi-headset', color: 'icon-purple', title: 'Atendimento', desc: '1 ticket aberto' },
  ];

  activities: ActivityItem[] = [
    { icon: 'bi-check-circle', iconBg: 'activity-green', text: 'Férias aprovadas para Setembro', time: 'há 2 horas' },
    { icon: 'bi-file-earmark-arrow-up', iconBg: 'activity-blue', text: 'Novo documento disponível', time: 'há 5 horas' },
    { icon: 'bi-chat-dots', iconBg: 'activity-orange', text: 'Resposta ao ticket #4821', time: 'há 8 horas' },
    { icon: 'bi-bell', iconBg: 'activity-red', text: 'Lembrete de formação pendente', time: 'há 1 dia' },
  ];

  upcomingEvents: UpcomingEvent[] = [
    { title: 'Formação Angular Avançado', date: '10 Set 2026', color: 'event-blue' },
    { title: 'Reunião de Equipa', date: '12 Set 2026', color: 'event-green' },
    { title: 'Prazo de Avaliação Trimestral', date: '15 Set 2026', color: 'event-orange' },
  ];

  recentRequests: RequestItem[] = [
    { icon: 'bi-umbrella', color: 'var(--blue-mid)', type: 'Solicitação de Férias', date: '02 Set 2026', status: 'Em Análise', statusClass: 'badge-blue', action: 'Acompanhar' },
    { icon: 'bi-file-earmark-text', color: 'var(--orange)', type: 'Reembolso de Despesas', date: '28 Ago 2026', status: 'Aprovado', statusClass: 'badge-green', action: 'Ver Recibo' },
    { icon: 'bi-book', color: 'var(--purple)', type: 'Inscrição em Formação', date: '25 Ago 2026', status: 'Confirmado', statusClass: 'badge-green', action: 'Acessar Curso' },
    { icon: 'bi-clock-history', color: 'var(--cyan)', type: 'Banco de Horas', date: '22 Ago 2026', status: 'Pendente', statusClass: 'badge-orange', action: 'Detalhes' },
  ];

  ngAfterViewInit(): void {
    this.createTimeDonut();
    this.createPerformanceBar();
    this.createGauges();
  }

  setViewMode(mode: 'list' | 'grid'): void {
    this.viewMode = mode;
  }

  private createTimeDonut(): void {
    new Chart(this.timeDonutRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Trabalho Focado', 'Reuniões', 'Treinamentos', 'Pausas'],
        datasets: [{
          data: [55, 20, 15, 10],
          backgroundColor: ['#1E56A0', '#00BCD4', '#8B5CF6', '#F59E0B'],
          borderWidth: 0,
          hoverOffset: 6,
        }],
      },
      options: {
        cutout: '70%',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#64748B',
              font: { size: 11, family: 'Inter', weight: 500 },
              padding: 15,
              usePointStyle: true,
              pointStyle: 'circle',
            },
          },
        },
      },
    });
  }

  private createPerformanceBar(): void {
    new Chart(this.performanceBarRef.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago'],
        datasets: [
          { label: 'Produtividade', data: [75, 80, 72, 88, 92, 85, 90, 95], backgroundColor: '#1E56A0', borderRadius: 4, barThickness: 8 },
          { label: 'Qualidade', data: [88, 85, 90, 82, 85, 92, 88, 93], backgroundColor: '#00BCD4', borderRadius: 4, barThickness: 8 },
          { label: 'Pontualidade', data: [95, 90, 92, 95, 98, 94, 97, 98], backgroundColor: '#10B981', borderRadius: 4, barThickness: 8 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { font: { size: 11, family: 'Inter', weight: 500 }, usePointStyle: true, padding: 12 },
          },
        },
        scales: {
          y: { beginAtZero: true, max: 100, ticks: { callback: (v: any) => v + '%', font: { size: 10 } }, grid: { color: '#F1F5F9' } },
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
        },
      },
    });
  }

  private createGauges(): void {
    this.createGauge(this.attendanceGaugeRef.nativeElement, 98, '#10B981');
    this.createGauge(this.goalsGaugeRef.nativeElement, 75, '#F59E0B');
    this.createGauge(this.profileGaugeRef.nativeElement, 90, '#1E56A0');
    this.createGauge(this.trainingGaugeRef.nativeElement, 40, '#8B5CF6');
  }

  private createGauge(canvas: HTMLCanvasElement, value: number, color: string): void {
    new Chart(canvas, {
      type: 'doughnut',
      data: {
        datasets: [{ data: [value, 100 - value], backgroundColor: [color, '#F1F5F9'], borderWidth: 0 }],
      },
      options: {
        rotation: -90,
        circumference: 180,
        cutout: '80%',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
      },
    });
  }
}
