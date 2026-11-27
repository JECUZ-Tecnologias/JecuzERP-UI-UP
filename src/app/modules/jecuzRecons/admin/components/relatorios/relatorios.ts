import { Component, OnInit } from '@angular/core';
import { RelatoriosService } from '../services/relatorios.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-relatorios',
  imports: [ReactiveFormsModule],
  templateUrl: './relatorios.html',
  styleUrl: './relatorios.scss',
})
export class Relatorios implements OnInit {
  filtroForm: FormGroup;
  abaAtiva: string = 'discrepancias';

  discrepancias = [
    {
      data: '01/11/2025',
      descricao: 'Depósito não registado',
      valor: 12000,
      dias: 5,
      responsavel: 'João Silva',
      status: 'Aguardando banco',
    },
    {
      data: '30/10/2025',
      descricao: 'Cheque pendente',
      valor: 8500,
      dias: 7,
      responsavel: 'Maria Lopes',
      status: 'Em análise',
    },
  ];

  reconciliacoes = [
    {
      periodo: 'Outubro 2025',
      saldoInicial: 85000,
      saldoFinal: 90450,
      conciliados: 32,
      manuais: 4,
      aprovador: 'Maria Fernandes',
      dataAprov: '2025-11-03',
    },
  ];

  auditorias: any[] = [];
  companyId = 1;

  constructor(
    private fb: FormBuilder,
    private relatoriosService: RelatoriosService,
  ) {
    this.filtroForm = this.fb.group({
      dataInicio: [''],
      dataFim: [''],
      tipoRelatorio: ['discrepancias'],
      formato: ['pdf'],
    });
  }

  ngOnInit() {
    if (this.abaAtiva === 'auditoria') {
      this.carregarAuditorias();
    }
  }

  //GET AUDITORIAS
  carregarAuditorias() {
    this.relatoriosService.getAuditorias(this.companyId).subscribe({
      next: (data) => {
        this.auditorias = data;
      },
      error: (err) => {
        this.auditorias = [];
      },
    });
  }

  mudarAba(aba: string) {
    this.abaAtiva = aba;
    if (aba === 'auditoria') {
      this.carregarAuditorias();
    }
  }

  gerarRelatorio() {
    const form = this.filtroForm.value;
    alert(
      `Gerando relatório de ${form.tipoRelatorio.toUpperCase()} (${form.formato.toUpperCase()})`,
    );
  }

  exportar(formato: string) {
    alert(`Exportar relatório em formato ${formato.toUpperCase()}`);
  }
}
