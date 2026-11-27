import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../menu/notification.service';

type Transaction = {
  id: string;
  transaction_date: Date | string;
  amount: number;
  currency?: string;
  internal_reference?: string;
  external_reference?: string;
  description: string;
  raw_payload?: string;

  status: 'conciliado' | 'pendente' | 'discrepância';
  source: 'internal' | 'bank';
};

@Component({
  selector: 'app-transacoes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transacoes.html',
  styleUrls: ['./transacoes.scss']
})
export class Transacoes {

  internalTransactions: Transaction[] = [];
  bankTransactions: Transaction[] = [];

  selectedInternal: Transaction[] = [];
  selectedBank: Transaction[] = [];

  filterStatus: 'todos' | 'conciliado' | 'pendente' | 'discrepância' = 'todos';
  searchQuery = '';

  internalBalance = 0;
  bankBalance = 0;

  showRejectReason = false;
  rejectReason = '';

  constructor(private notificationService: NotificationService) {
    this.loadDummyData();
    this.calculateBalances();
  }

  loadDummyData() {
    this.internalTransactions = [
      { id: 'I-001', transaction_date: '01/11/2025', description: 'Pagamento fornecedor X', internal_reference:'Ref-INT_001', amount:500, status:'pendente', source:'internal'},
      { id: 'I-002', transaction_date: '03/11/2025', description: 'Recebimento cliente Y', internal_reference:'Ref-INT_002', amount:1200, status:'conciliado', source:'internal'},
      { id: 'I-003', transaction_date: '05/11/2025', description: 'Salário funcionários', internal_reference:'Ref-INT_105', amount:2000, status:'discrepância', source:'internal'}
    ];

    this.bankTransactions = [
      { id: 'B-101', transaction_date: '01/11/2025', description: 'Pagamento fornecedor X', external_reference:'Ref-BAN_001', currency:'AOA', amount:500, status:'pendente', source:'bank'},
      { id: 'B-102', transaction_date: '03/11/2025', description: 'Recebimento cliente Y', external_reference:'Ref-BAN_002', currency:'AOA', amount:1200, status:'conciliado', source:'bank'},
      { id: 'B-103', transaction_date: '04/11/2025', description: 'Taxa bancária', external_reference:'Ref-BAN_003', currency:'AOA', amount:50, status:'discrepância', source:'bank'}
    ];
  }

  get filteredInternal() {
    return this.internalTransactions.filter(tx => this.applyFilter(tx));
  }

  get filteredBank() {
    return this.bankTransactions.filter(tx => this.applyFilter(tx));
  }

  applyFilter(tx: Transaction) {
    const matchesStatus = this.filterStatus === 'todos' || tx.status === this.filterStatus;
    const matchesQuery = !this.searchQuery || Object.values(tx).some(v =>
      String(v).toLowerCase().includes(this.searchQuery.toLowerCase())
    );
    return matchesStatus && matchesQuery;
  }

  toggleInternal(tx: Transaction) {
    if (tx.status !== 'pendente') return;
    this.toggleSelection(tx, this.selectedInternal);
  }

  toggleBank(tx: Transaction) {
    if (tx.status !== 'pendente') return;
    this.toggleSelection(tx, this.selectedBank);
  }

  toggleSelection(tx: Transaction, array: Transaction[]) {
    const index = array.findIndex(t => t.id === tx.id);
    if (index >= 0) array.splice(index, 1);
    else array.push(tx);
  }

  reconcileSelected() {
    if (
      this.selectedInternal.length === 0 ||
      this.selectedBank.length === 0 ||
      this.selectedInternal.some(tx => tx.status !== 'pendente') ||
      this.selectedBank.some(tx => tx.status !== 'pendente')
    ) {
      alert('Só é possível conciliar transações pendentes.');
      return;
    }

    const valorTotal = this.selectedInternal.reduce((sum, tx) => sum + tx.amount, 0);

    this.selectedInternal.forEach(i => i.status = 'conciliado');
    this.selectedBank.forEach(b => b.status = 'conciliado');

    this.selectedInternal.forEach(tx => {
      this.notificationService.notificarTransacaoConciliada(
        tx.id,
        tx.amount,
        'manual'
      );
    });

    this.notificationService.adicionarAlerta({
      titulo: 'Reconciliação manual',
      descricao: `${this.selectedInternal.length} transações reconciliadas (${valorTotal.toFixed(2)} AOA)`,
      tempo: 'Agora mesmo',
      tipo: 'sucesso',
      duracao: 8000
    });

    this.clearSelections();
    this.calculateBalances();
  }

  rejectSelected(reason: string) {
    if (
      this.selectedInternal.length === 0 ||
      this.selectedBank.length === 0 ||
      this.selectedInternal.some(tx => tx.status !== 'pendente') ||
      this.selectedBank.some(tx => tx.status !== 'pendente')
    ) {
      alert('Só é possível rejeitar transações pendentes.');
      return;
    }

    const valorTotal = this.selectedInternal.reduce((sum, tx) => sum + tx.amount, 0);

    this.selectedInternal.forEach(i => i.status = 'discrepância');
    this.selectedBank.forEach(b => b.status = 'discrepância');

    this.notificationService.notificarDiscrepanciaDetectada(
      [...this.selectedInternal.map(t => t.id), ...this.selectedBank.map(t => t.id)],
      valorTotal,
      reason
    );

    this.clearSelections();
    this.calculateBalances();
  }

  confirmReject() {
    if (!this.rejectReason.trim()) {
      alert('Informe o motivo da rejeição.');
      return;
    }
    this.rejectSelected(this.rejectReason);
    this.rejectReason = '';
    this.showRejectReason = false;
  }

  cancelReject() {
    this.rejectReason = '';
    this.showRejectReason = false;
  }

  calculateBalances() {
    this.internalBalance = this.internalTransactions.reduce((sum, tx) => sum + tx.amount, 0);
    this.bankBalance =6850;
  }

  clearSelections() {
    this.selectedInternal = [];
    this.selectedBank = [];
  }
}
