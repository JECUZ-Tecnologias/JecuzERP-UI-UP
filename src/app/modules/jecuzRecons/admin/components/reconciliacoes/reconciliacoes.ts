import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { ItemsReconcilied } from '../items-reconcilied/items-reconcilied';

interface ItemReconciliacao {
  id: number;
  codigoExtrato: string;
  codigoBancario: string;
  valorExtrato: number;
  valorBancario: number;
  fie: string;
  feito: boolean;
  tipo: 'perfect match' | 'split' | 'merge' | 'bank fee' | 'partial';
}

interface Reconciliacao {
  referencia: string;
  tipo: string;
  valor: string;
  inicio: Date;
  fim: Date;
  extratoInterno: {
    id: string;
    descricao: string;
    valor: string;
    icon: string;
  };
  extratoBancario: {
    id: string;
    descricao: string;
    valor: string;
    icon: string;
  };
  itens?: ItemReconciliacao[]; // Nova propriedade para os itens
}

@Component({
  selector: 'app-reconciliacoes',
  imports: [ItemsReconcilied],
  templateUrl: './reconciliacoes.html',
  styleUrl: './reconciliacoes.scss',
})
export class Reconciliacoes {
  // Propriedade para controlar o modal
  modalAberto = false;
  reconciliacaoSelecionada: Reconciliacao | null = null;
  itensReconciliacao: ItemReconciliacao[] = [];

  reconciliacoes: Reconciliacao[] = Array.from({ length: 40 }, (_, i) => {
    const valor = (Math.random() * 10000 + 1000).toFixed(1);

    const tiposReconciliacao = [
      'perfect match',
      'split',
      'merge',
      'bank fee',
      'partial',
    ];

    return {
      referencia: `REC-${2025000 + i}`,
      tipo: [
        'Bancária',
        'Cartões',
        'Taxas',
        'Depósitos',
        'Transferências',
        'Pagamentos',
        'Recebimentos',
        'Ajustes',
      ][i % 8],
      valor,
      inicio: new Date(2025, 10, 1 + i),
      fim: new Date(2025, 10, 2 + i),
      extratoInterno: {
        id: `INT-${1000 + i}`,
        descricao: `Movimento interno ${i + 1}`,
        valor,
        icon: 'download',
      },
      extratoBancario: {
        id: `BAN-${2000 + i}`,
        descricao: `Movimento bancário ${i + 1}`,
        valor,
        icon: 'download',
      },
      // Gerar itens de reconciliação para cada reconciliação
      itens: Array.from(
        { length: Math.floor(Math.random() * 5) + 3 },
        (_, itemIndex) => {
          const tipo = tiposReconciliacao[
            Math.floor(Math.random() * tiposReconciliacao.length)
          ] as any;
          let valorExtrato: number;
          let valorBancario: number;
          if (tipo === 'perfect match') {
            const valorBase = Math.random() * 5000 + 100;
            valorExtrato = valorBase;
            valorBancario = valorBase;
          } else {
            valorExtrato = Math.random() * 5000 + 100;
            valorBancario = Math.random() * 5000 + 100;
          }
          return {
            id: itemIndex + 1,
            codigoExtrato: `EXT-${1000 + i}-${itemIndex}`,
            codigoBancario: `BCO-${2000 + i}-${itemIndex}`,
            valorExtrato,
            valorBancario,
            fie: `FIE-${3000 + i}-${itemIndex}`,
            feito: Math.random() > 0.3,
            tipo,
          };
        },
      ),
    };
  });

  // Método para abrir o modal
  abrirModal(reconciliacao: Reconciliacao): void {
    this.reconciliacaoSelecionada = reconciliacao;
    this.itensReconciliacao = reconciliacao.itens || [];
    this.modalAberto = true;
  }

  // Método para fechar o modal
  fecharModal(): void {
    this.modalAberto = false;
    this.reconciliacaoSelecionada = null;
    this.itensReconciliacao = [];
  }

  // Método para obter a classe CSS baseada no tipo de reconciliação
  getTipoClass(tipo: string): string {
    switch (tipo) {
      case 'perfect match':
        return 'tipo-perfect-match';
      case 'split':
        return 'tipo-split';
      case 'merge':
        return 'tipo-merge';
      case 'bank fee':
        return 'tipo-bank-fee';
      case 'partial':
        return 'tipo-partial';
      case 'adjustment':
        return 'tipo-adjustment';
      default:
        return 'tipo-default';
    }
  }

  // Método para obter ícone baseado no tipo
  getTipoIcon(tipo: string): string {
    switch (tipo) {
      case 'perfect match':
        return 'check_circle';
      case 'split':
        return 'call_split';
      case 'merge':
        return 'merge';
      case 'bank fee':
        return 'account_balance';
      case 'partial':
        return 'pie_chart';
      case 'adjustment':
        return 'tune';
      default:
        return 'help';
    }
  }

  exportCSV() {
    const header = [
      'Referência',
      'Tipo',
      'Valor',
      'Início',
      'Fim',
      'Extrato Interno',
      'Extrato Bancário',
    ];
    const rows = this.reconciliacoes.map((r) => [
      r.referencia,
      r.tipo,
      r.valor,
      r.inicio.toLocaleDateString(),
      r.fim.toLocaleDateString(),
      `${r.extratoInterno.id} - ${r.extratoInterno.descricao} (${r.extratoInterno.valor})`,
      `${r.extratoBancario.id} - ${r.extratoBancario.descricao} (${r.extratoBancario.valor})`,
    ]);
    const csvContent = [header, ...rows]
      .map((e) => e.map((v) => `"${v}"`).join(','))
      .join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'reconciliacoes.csv';
    link.click();
  }

  dataInicioFiltro: Date | null = null;
  dataFimFiltro: Date | null = null;

  get filtradas() {
    return this.reconciliacoes.filter((r) => {
      const inicioOk = this.dataInicioFiltro
        ? r.inicio >= this.dataInicioFiltro
        : true;

      const fimOk = this.dataFimFiltro ? r.fim <= this.dataFimFiltro : true;

      return inicioOk && fimOk;
    });
  }
}
