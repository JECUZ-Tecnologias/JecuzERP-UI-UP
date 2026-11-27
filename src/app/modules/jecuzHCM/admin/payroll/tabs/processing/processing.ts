import { Component, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { DecimalPipe } from '@angular/common';

import { PayrollProcessingService } from '@core/services/payroll-processing.service';
import { EmployeeService } from '@core/services/employee.service';
import { PayrollCalculationService } from '@core/services/payroll-calculation.service';

import {
  PayrollProcessing,
  Deduction,
} from '@core/models/payroll-processing.model';

@Component({
  selector: 'app-processing',
  standalone: true,
  templateUrl: './processing.html',
  styleUrls: ['./processing.scss'],
  imports: [ReactiveFormsModule, DecimalPipe],
})
export class Processing implements OnInit {
  processamentos: PayrollProcessing[] = [];
  colaboradoresDisponiveis: string[] = [];
  resultadoColaboradores: PayrollProcessing[] = [];
  loading = false;
  form!: FormGroup;

  constructor(
    private service: PayrollProcessingService,
    private employeeService: EmployeeService,
    private calcService: PayrollCalculationService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.loadData();
    this.initForm();
    this.loadEmployees();
    this.loadMockCalculos();
  }

  initForm() {
    this.form = this.fb.group({
      colaborador: ['', Validators.required],
      base: [0, Validators.required],
      subsidios: [0],
      deducoesFacultativas: [[]],
    });
  }

  loadData() {
    this.loading = true;
    this.service.list().subscribe({
      next: (data) => {
        this.processamentos = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  loadEmployees() {
    this.employeeService.getAll().subscribe({
      next: (employees) =>
        (this.colaboradoresDisponiveis = employees.map((e) =>
          e.personId.toString(),
        )),
      error: (err) => console.error(err),
    });
  }

  // Mock de cálculos reais para simulação
  loadMockCalculos() {
    this.calcService
      .calcular('Moisés Bumba', 150000, 20000, [
        { tipo: 'Plano de Saúde', valor: 5000 },
        { tipo: 'Empréstimo', valor: 10000 },
      ])
      .subscribe((res) => this.resultadoColaboradores.push(res));

    this.calcService
      .calcular('Ana Silva', 100000, 15000, [{ tipo: 'Seguro', valor: 3000 }])
      .subscribe((res) => this.resultadoColaboradores.push(res));

    this.calcService
      .calcular('João Pedro', 200000, 25000, [
        { tipo: 'Plano de Saúde', valor: 4000 },
        { tipo: 'Sindicato', valor: 2000 },
      ])
      .subscribe((res) => this.resultadoColaboradores.push(res));
  }

  onSubmit() {
    if (this.form.valid) {
      const novo: PayrollProcessing = {
        ...this.form.value,
        id: undefined,
        bruto: 0,
        inssTrabalhador: 0,
        inssEmpresa: 0,
        irt: 0,
        liquido: 0,
        totalInss: 0,
        totalEncargos: 0,
        totalPagoEmpresa: 0,
      };
      this.service.create(novo).subscribe({
        next: (created) => {
          this.processamentos.push(created);
          this.form.reset({ base: 0, subsidios: 0, deducoesFacultativas: [] });
        },
        error: (err) => console.error(err),
      });
    }
  }
}
