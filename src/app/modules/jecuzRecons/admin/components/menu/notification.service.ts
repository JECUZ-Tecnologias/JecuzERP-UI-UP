// notification.service.ts (ATUALIZADO)
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, timer } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Alerta {
  id?: string;           // UUID para identificar
  titulo: string;
  descricao: string;
  tempo: string;
  tipo?: 'info' | 'sucesso' | 'aviso' | 'erro' | 'transacao' | 'match';
  duracao?: number;      // Duração em ms (null = permanente)
  dados?: any;          // Dados adicionais
  timestamp?: Date;     // Quando foi criada
}

export interface EstatisticasNotificacoes {
  total: number;
  naoLidas: number;
  porTipo: {
    transacao: number;
    match: number;
    aviso: number;
    erro: number;
    sucesso: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private mostrarNotificacoesSubject = new BehaviorSubject<boolean>(false);
  mostrarNotificacoes$ = this.mostrarNotificacoesSubject.asObservable();

  private alertasSubject = new BehaviorSubject<Alerta[]>([
    {
      id: this.gerarId(),
      titulo: 'Reconciliação bancária de Agosto vence em 2 dias',
      descricao: 'Banco Atlântico',
      tempo: '30min atrás',
      tipo: 'aviso',
      timestamp: new Date(Date.now() - 30 * 60 * 1000) // 30 minutos atrás
    },
    {
      id: this.gerarId(),
      titulo: 'Falha na importação do extrato do cartão corporativo',
      descricao: 'Erro na linha 32 do arquivo .csv',
      tempo: '1h atrás',
      tipo: 'erro',
      timestamp: new Date(Date.now() - 60 * 60 * 1000) // 1 hora atrás
    },
    {
      id: this.gerarId(),
      titulo: 'Discrepância de 15.230 AOA na conta principal',
      descricao: 'Verificar manualmente as transações pendentes',
      tempo: '2h atrás',
      tipo: 'aviso',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 horas atrás
    }
  ]);

  alertas$ = this.alertasSubject.asObservable();

  // Observable para estatísticas
  estatisticas$: Observable<EstatisticasNotificacoes> = this.alertas$.pipe(
    map(alertas => this.calcularEstatisticas(alertas))
  );

  private gerarId(): string {
    return 'notif_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Métodos para controlar visibilidade
  toggleNotificacoes() {
    this.mostrarNotificacoesSubject.next(!this.mostrarNotificacoesSubject.value);
  }

  abrirNotificacoes() {
    this.mostrarNotificacoesSubject.next(true);
  }

  fecharNotificacoes() {
    this.mostrarNotificacoesSubject.next(false);
  }

  // Métodos para gerenciar alertas
  getAlertas(): Alerta[] {
    return this.alertasSubject.value;
  }

  removerAlerta(index: number): void;
  removerAlerta(id: string): void;
  removerAlerta(param: number | string): void {
    const alertasAtuais = this.alertasSubject.value;
    
    if (typeof param === 'number') {
      // Remover por índice
      alertasAtuais.splice(param, 1);
    } else {
      // Remover por ID
      const index = alertasAtuais.findIndex(a => a.id === param);
      if (index !== -1) {
        alertasAtuais.splice(index, 1);
      }
    }
    
    this.alertasSubject.next([...alertasAtuais]);
  }

  limparTodas() {
    this.alertasSubject.next([]);
  }

  // Adicionar alerta com opções avançadas
  adicionarAlerta(alerta: Omit<Alerta, 'id' | 'timestamp'> & { id?: string }): string {
    const alertaCompleto: Alerta = {
      id: alerta.id || this.gerarId(),
      ...alerta,
      timestamp: new Date()
    };

    const alertasAtuais = this.alertasSubject.value;
    const novosAlertas = [alertaCompleto, ...alertasAtuais];
    this.alertasSubject.next(novosAlertas);

    // Se tiver duração, remover automaticamente
    if (alertaCompleto.duracao && alertaCompleto.duracao > 0) {
      timer(alertaCompleto.duracao).subscribe(() => {
        this.removerAlerta(alertaCompleto.id!);
      });
    }

    return alertaCompleto.id!;
  }

  // Métodos específicos para transações
  notificarTransacaoConciliada(transactionId: string, valor: number, tipo: string = 'manual') {
    const id = this.adicionarAlerta({
      titulo: `Transação reconciliada ${tipo === 'manual' ? 'manualmente' : 'automaticamente'}`,
      descricao: `Transação #${transactionId} no valor de ${valor.toFixed(2)} AOA`,
      tempo: 'Agora mesmo',
      tipo: 'transacao',
      duracao: 10000, // 10 segundos
      dados: {
        transactionId,
        valor,
        tipo,
        acao: 'ver_transacao'
      }
    });

    return id;
  }

  notificarBatchMatchConcluido(
    quantidade: number, 
    sucessos: number, 
    erros: number,
    duracaoMs?: number
  ) {
    const id = this.adicionarAlerta({
      titulo: 'Reconciliação automática concluída',
      descricao: `${quantidade} transações processadas: ${sucessos} reconciliadas, ${erros} com divergências`,
      tempo: 'Agora mesmo',
      tipo: 'match',
      duracao: 8000, // 8 segundos
      dados: {
        quantidade,
        sucessos,
        erros,
        duracaoMs,
        acao: 'ver_relatorio'
      }
    });

    return id;
  }

  notificarErroMatch(mensagem: string, detalhes?: any) {
    return this.adicionarAlerta({
      titulo: 'Erro na reconciliação automática',
      descricao: mensagem,
      tempo: 'Agora mesmo',
      tipo: 'erro',
      duracao: 15000, // 15 segundos para erros
      dados: detalhes
    });
  }

  notificarDiscrepanciaDetectada(
    transactionIds: string[],
    valorDiscrepancia: number,
    motivo: string
  ) {
    return this.adicionarAlerta({
      titulo: 'Discrepância detectada',
      descricao: `${transactionIds.length} transações com diferença de ${valorDiscrepancia.toFixed(2)} AOA: ${motivo}`,
      tempo: 'Agora mesmo',
      tipo: 'aviso',
      dados: {
        transactionIds,
        valorDiscrepancia,
        motivo,
        acao: 'revisar_discrepancias'
      }
    });
  }

  // Métodos para atualizar tempo relativo
  atualizarTemposRelativos() {
    const alertasAtuais = this.alertasSubject.value;
    const atualizados = alertasAtuais.map(alerta => ({
      ...alerta,
      tempo: this.calcularTempoRelativo(alerta.timestamp || new Date())
    }));
    this.alertasSubject.next(atualizados);
  }

  private calcularTempoRelativo(data: Date): string {
    const agora = new Date();
    const diffMs = agora.getTime() - data.getTime();
    const diffSegundos = Math.floor(diffMs / 1000);
    const diffMinutos = Math.floor(diffSegundos / 60);
    const diffHoras = Math.floor(diffMinutos / 60);
    const diffDias = Math.floor(diffHoras / 24);

    if (diffDias > 0) {
      return diffDias === 1 ? 'Ontem' : `${diffDias} dias atrás`;
    } else if (diffHoras > 0) {
      return `${diffHoras}h atrás`;
    } else if (diffMinutos > 0) {
      return `${diffMinutos}min atrás`;
    } else {
      return 'Agora mesmo';
    }
  }

  private calcularEstatisticas(alertas: Alerta[]): EstatisticasNotificacoes {
    const agora = new Date();
    const cincoMinutosAtras = new Date(agora.getTime() - 5 * 60 * 1000);
    
    const naoLidas = alertas.filter(a => 
      a.timestamp && a.timestamp > cincoMinutosAtras
    ).length;

    const porTipo = {
      transacao: alertas.filter(a => a.tipo === 'transacao').length,
      match: alertas.filter(a => a.tipo === 'match').length,
      aviso: alertas.filter(a => a.tipo === 'aviso').length,
      erro: alertas.filter(a => a.tipo === 'erro').length,
      sucesso: alertas.filter(a => a.tipo === 'sucesso').length
    };

    return {
      total: alertas.length,
      naoLidas,
      porTipo
    };
  }

  // Método para executar ação da notificação
  executarAcao(notificacaoId: string) {
    const notificacao = this.alertasSubject.value.find(a => a.id === notificacaoId);
    if (!notificacao || !notificacao.dados?.acao) return;

    switch (notificacao.dados.acao) {
      case 'ver_transacao':
        // Navegar para a transação específica
        console.log('Navegar para transação:', notificacao.dados.transactionId);
        // this.router.navigate(['/transacoes', notificacao.dados.transactionId]);
        break;
      
      case 'ver_relatorio':
        // Navegar para relatório de match
        console.log('Navegar para relatório de match');
        // this.router.navigate(['/match/relatorio']);
        break;
      
      case 'revisar_discrepancias':
        // Navegar para tela de discrepâncias
        console.log('Navegar para revisão de discrepâncias');
        // this.router.navigate(['/discrepancias']);
        break;
    }

    // Remover notificação após ação
    this.removerAlerta(notificacaoId);
  }
}