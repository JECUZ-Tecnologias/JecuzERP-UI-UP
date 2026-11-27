import { Component, OnDestroy, OnInit } from '@angular/core';

import { MatIconModule } from '@angular/material/icon';
import { Alerta, NotificationService } from '../menu/notification.service';
import { DashboardService } from '../services/dashboard.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
  standalone: true,
  imports: [MatIconModule],
})
export class DashboardRecons implements OnInit {
  mostrarNotificacoes = false;
  alertas: Alerta[] = [];
  private subscription = new Subscription();

  resumos = [
    { titulo: 'Transações Pendentes', valor: '142', icon: 'hourglass_empty' },
    {
      titulo: 'Valor em Aberto',
      valor: '75 420 AOA',
      icon: 'account_balance_wallet',
    },
    { titulo: 'Taxa Automática', valor: '92%', icon: 'trending_up' },
    { titulo: 'Atraso Médio', valor: '2.5 dias', icon: 'schedule' },
  ];

  status = [
    { tipo: 'Bancária', percentual: 65 },
    { tipo: 'Caixa', percentual: 70 },
    { tipo: 'Interna', percentual: 90 },
  ];

  graficoResumo = [
    { label: 'Conciliadas', value: 250, backgroundColor: '#348937ff' },
    { label: 'Discrepâncias', value: 24, backgroundColor: '#ff3e30ff' },
    { label: 'Pendentes', value: 142, color: '#fb7c56ff' },
  ];

  // Calcular taxa de conciliação
  calcularTaxaConciliacao(): string {
    const conciliadas =
      this.graficoResumo.find((g) => g.label === 'Conciliadas')?.value || 0;
    const total = this.graficoResumo.reduce((sum, g) => sum + g.value, 0);

    if (total === 0) return '0.0';

    const taxa = (conciliadas / total) * 100;
    return taxa.toFixed(1);
  }

  // Obter status da taxa (bom, regular, ruim)
  getStatusTaxa(): string {
    const taxa = parseFloat(this.calcularTaxaConciliacao());

    if (taxa >= 90) return 'Excelente desempenho';
    if (taxa >= 70) return 'Bom desempenho';
    if (taxa >= 50) return 'Desempenho regular';
    return 'Necessita atenção';
  }

  // Calcular total processado
  getTotalProcessado(): number {
    return this.graficoResumo.reduce((sum, g) => sum + g.value, 0);
  }

  // Calcular eficiência (conciliadas vs pendentes)
  getEficiencia(): string {
    const conciliadas =
      this.graficoResumo.find((g) => g.label === 'Conciliadas')?.value || 0;
    const pendentes =
      this.graficoResumo.find((g) => g.label === 'Pendentes')?.value || 0;

    if (pendentes === 0) return '100%';

    const eficiencia = (conciliadas / (conciliadas + pendentes)) * 100;
    return eficiencia.toFixed(0) + '%';
  }

  sideInfo = [
    { titulo: 'Última sincronização', descricao: 'Há 2 horas' },
    {
      titulo: 'Arquivos pendentes',
      descricao: '3 ficheiros aguardando reconciliação',
    },
    { titulo: 'Erros recentes', descricao: 'Nenhum erro encontrado' },
    { titulo: 'Erros recentes', descricao: 'Nenhum erro encontrado' },
    { titulo: 'Erros recentes', descricao: 'Nenhum erro encontrado' },
    { titulo: 'Erros recentes', descricao: 'Nenhum erro encontrado' },
  ];

  constructor(
    private notificationService: NotificationService,
    private dashboardService: DashboardService,
  ) {}

  ngOnInit() {
    this.subscription.add(
      this.notificationService.mostrarNotificacoes$.subscribe(
        (mostrar) => (this.mostrarNotificacoes = mostrar),
      ),
    );

    this.subscription.add(
      this.notificationService.alertas$.subscribe(
        (alertas) => (this.alertas = alertas),
      ),
    );

    // Exemplo de chamada ao serviço do dashboard
    // this.dashboardService.getResumoDashboard().subscribe({
    // next: (dados) => {
    //   // Faça algo com os dados recebidos
    //   console.log('Resumo do Dashboard:', dados);
    // },
    // error: (err) => {
    //   console.error('Erro ao buscar resumo do dashboard:', err);
    // }
    // });
  }

  // ngOnDestroy() {
  //   this.subscription.unsubscribe();
  // }

  get graficoMax() {
    const vals = this.graficoResumo.map((g) => g.value);
    return vals.length ? Math.max(...vals) : 1;
  }

  fecharNotificacoes() {
    this.notificationService.fecharNotificacoes();
  }

  removerAlerta(index: number) {
    this.notificationService.removerAlerta(index);
  }

  verificarAlerta(alerta: Alerta) {
    alert('Verificar notificação  ');
  }

  limparTodas() {
    this.notificationService.limparTodas();
  }
}
