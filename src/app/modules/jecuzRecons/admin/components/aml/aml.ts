import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AmlService, AmlTransaction } from '../services/aml.service';

interface Transacao {
  id: number;
  canonicalId: number;
  data: Date;
  descricao: string;
  valor: number;
  moeda: string;
  direcao: string;
  riskScore: number;
  flags: string;
  status: 'suspeita' | 'negada' | 'analise' | 'aprovada' | 'pendente';
  companyId: number;
  companyName: string;
  motivo: string;
  ultimaAtualizacao: Date;
}

@Component({
  selector: 'app-aml',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './aml.html',
  styleUrls: ['./aml.scss'],
})
export class Aml implements OnInit {
  transacoes: Transacao[] = [];
  transacoesFiltradas: Transacao[] = [];
  carregando = false;
  erro: string | null = null;
  modoVisualizacao: 'all' | 'company' = 'all';
  companyIdFiltro: number | null = null;

  filtroStatus = 'todos';
  filtroBusca = '';

  estatisticas = {
    suspeitas: 0,
    negadas: 0,
    analise: 0,
    aprovadas: 0,
    pendentes: 0,
    valorTotal: 0,
    total: 0,
  };

  constructor(
    private amlService: AmlService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const companyId = params['companyId'];
      if (companyId) {
        this.companyIdFiltro = Number(companyId);
        this.modoVisualizacao = 'company';
        this.carregarTransacoesPorEmpresa(this.companyIdFiltro);
      } else {
        this.modoVisualizacao = 'all';
        this.carregarTodasTransacoes();
      }
    });
  }

  /**
   * GET All - Carregar todas as transações
   */
  carregarTodasTransacoes(): void {
    this.carregando = true;
    this.erro = null;

    this.amlService.getAllTransactions().subscribe({
      next: (data) => {
        this.transacoes = data.map((item) => this.mapToTransacao(item));
        this.aplicarFiltros();
        this.calcularEstatisticas();
        this.carregando = false;
      },
      error: (err) => {
        console.error('Erro ao carregar transações:', err);
        this.erro = 'Falha ao carregar transações. Tente novamente.';
        this.carregando = false;
      },
    });
  }

  /**
   * GET by Company - Carregar transações por empresa
   */
  carregarTransacoesPorEmpresa(companyId: number): void {
    if (!companyId) return;

    this.carregando = true;
    this.erro = null;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { companyId: companyId },
      queryParamsHandling: 'merge',
    });

    this.amlService.getTransactionsByCompany(companyId).subscribe({
      next: (data) => {
        this.transacoes = data.map((item) => this.mapToTransacao(item));
        this.aplicarFiltros();
        this.calcularEstatisticas();
        this.carregando = false;
      },
      error: (err) => {
        console.error(
          `Erro ao carregar transações da empresa ${companyId}:`,
          err,
        );
        this.erro = 'Falha ao carregar transações da empresa. Tente novamente.';
        this.carregando = false;
      },
    });
  }

  /**
   * Mapear resposta da API para interface Transacao
   */
  private mapToTransacao(item: AmlTransaction): Transacao {
    const status = this.mapStatus(item.status);

    return {
      id: item.id,
      canonicalId: item.canonicalTransactionId,
      data: new Date(item.transactionDate),
      descricao: item.transactionDescription,
      valor: Math.abs(item.transactionAmount),
      moeda: item.transactionCurrency,
      direcao: item.transactionDirection,
      riskScore: item.riskScore * 100,
      flags: item.flags,
      status: status,
      companyId: item.companyId,
      companyName: item.companyName,
      motivo: this.gerarMotivo(item.flags, status, item.riskScore),
      ultimaAtualizacao: new Date(item.updatedAt || item.createdAt),
    };
  }

  /**
   * Gerar motivo baseado nos flags e status
   */
  private gerarMotivo(
    flags: string,
    status: string,
    riskScore: number,
  ): string {
    if (flags && flags !== 'NON') {
      switch (flags) {
        case 'LARGE_AMOUNT':
          return 'Valor acima do limite estabelecido';
        case 'ROUND_AMOUNT':
          return 'Valor suspeito (múltiplo de 1000/5000)';
        case 'VELOCITY_CHECK':
          return 'Múltiplas transações em curto período';
        case 'UNUSUAL_HOURS':
          return 'Transação em horário não comercial';
        case 'RECONCILIATION_ANOMALY':
          return 'Diferença na reconciliação';
        case 'UNMATCHED_TRANSACTION':
          return 'Transação não reconciliada';
        case 'PEP_CONNECTION':
          return 'Possível conexão com PEP';
        default:
          return flags.replace('_', ' ').toLowerCase();
      }
    }

    if (status === 'negada') return 'Falta de documentação comprovatória';
    if (status === 'suspeita') return 'Aguardando verificação de documentos';
    if (status === 'analise') return 'Em análise pelo compliance';
    if (status === 'aprovada') return 'Documentação validada';

    return 'Aguardando classificação';
  }

  /**
   * Mapear status da API para status da UI
   */
  private mapStatus(apiStatus: string): Transacao['status'] {
    if (!apiStatus) return 'pendente';

    switch (apiStatus.toLowerCase()) {
      case 'analise':
      case 'analysis':
      case 'in_progress':
      case 'under_review':
        return 'analise';
      case 'suspeita':
      case 'suspicious':
        return 'suspeita';
      case 'negada':
      case 'denied':
      case 'rejected':
      case 'escalated':
        return 'negada';
      case 'aprovada':
      case 'approved':
      case 'resolved':
      case 'false_positive':
        return 'aprovada';
      case 'pendente':
      case 'pending':
      case 'open':
        return 'pendente';
      default:
        return 'pendente';
    }
  }

  /**
   * Aplicar filtros na lista de transações
   */
  aplicarFiltros(): void {
    let resultado = [...this.transacoes];

    if (this.filtroStatus !== 'todos') {
      resultado = resultado.filter((t) => t.status === this.filtroStatus);
    }

    if (this.filtroBusca.trim()) {
      const busca = this.filtroBusca.toLowerCase();
      resultado = resultado.filter(
        (t) =>
          t.id.toString().includes(busca) ||
          t.companyName.toLowerCase().includes(busca) ||
          t.motivo.toLowerCase().includes(busca) ||
          t.flags.toLowerCase().includes(busca),
      );
    }

    this.transacoesFiltradas = resultado;
    this.calcularEstatisticas();
  }

  /**
   * Calcular estatísticas
   */
  calcularEstatisticas(): void {
    this.estatisticas.total = this.transacoes.length;
    this.estatisticas.suspeitas = this.transacoes.filter(
      (t) => t.status === 'suspeita',
    ).length;
    this.estatisticas.negadas = this.transacoes.filter(
      (t) => t.status === 'negada',
    ).length;
    this.estatisticas.analise = this.transacoes.filter(
      (t) => t.status === 'analise',
    ).length;
    this.estatisticas.aprovadas = this.transacoes.filter(
      (t) => t.status === 'aprovada',
    ).length;
    this.estatisticas.pendentes = this.transacoes.filter(
      (t) => t.status === 'pendente',
    ).length;

    this.estatisticas.valorTotal = this.transacoesFiltradas.reduce(
      (soma, t) => soma + t.valor,
      0,
    );
  }

  /* ===================== AÇÕES ===================== */

  negarTransacao(id: number): void {
    const transacao = this.transacoes.find((t) => t.id === id);
    if (transacao) {
      transacao.status = 'negada';
      transacao.motivo = 'Negado pelo operador';
      this.aplicarFiltros();
      console.log('Transação negada:', id);
    }
  }

  aprovarTransacao(id: number): void {
    const transacao = this.transacoes.find((t) => t.id === id);
    if (transacao) {
      transacao.status = 'aprovada';
      transacao.motivo = 'Aprovado pelo operador';
      this.aplicarFiltros();
      console.log('Transação aprovada:', id);
    }
  }

  suspenderTransacao(id: number): void {
    const transacao = this.transacoes.find((t) => t.id === id);
    if (transacao) {
      transacao.status = 'suspeita';
      transacao.motivo = 'Suspenso para análise adicional';
      this.aplicarFiltros();
      console.log('Transação suspensa:', id);
    }
  }

  enviarParaAnalise(id: number): void {
    const transacao = this.transacoes.find((t) => t.id === id);
    if (transacao) {
      transacao.status = 'analise';
      transacao.motivo = 'Enviado para análise de compliance';
      this.aplicarFiltros();
      console.log('Transação enviada para análise:', id);
    }
  }

  recarregar(): void {
    if (this.modoVisualizacao === 'company' && this.companyIdFiltro) {
      this.carregarTransacoesPorEmpresa(this.companyIdFiltro);
    } else {
      this.carregarTodasTransacoes();
    }
  }

  /* ===================== HELPERS ===================== */

  formatarData(data: Date): string {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }

  formatarDataHora(data: Date): string {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'AOA',
    }).format(valor);
  }

  obterCorStatus(status: string): string {
    switch (status) {
      case 'suspeita':
        return '#ff9800';
      case 'negada':
        return '#f44336';
      case 'analise':
        return '#00a0d7';
      case 'aprovada':
        return '#4caf50';
      case 'pendente':
        return '#9c27b0';
      default:
        return '#757575';
    }
  }

  limparFiltros(): void {
    this.filtroStatus = 'todos';
    this.filtroBusca = '';
    this.aplicarFiltros();
  }

  onEmpresaChange(): void {
    if (this.companyIdFiltro) {
      this.modoVisualizacao = 'company';
      this.carregarTransacoesPorEmpresa(this.companyIdFiltro);
    }
  }

  voltarParaTodas(): void {
    this.modoVisualizacao = 'all';
    this.companyIdFiltro = null;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { companyId: null },
      queryParamsHandling: 'merge',
    });
    this.carregarTodasTransacoes();
  }
}
