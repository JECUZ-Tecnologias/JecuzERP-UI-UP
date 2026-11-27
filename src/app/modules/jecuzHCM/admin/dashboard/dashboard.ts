import { Component, OnInit, signal } from '@angular/core';

import { KpiCard } from './components/kpi-card/kpi-card';
import { EmployeesTable } from './components/employees-table/employees-table';
import { SummaryWidget } from './components/summary-widget/summary-widget';

@Component({
  selector: 'app-dashboard',
  imports: [KpiCard, EmployeesTable, SummaryWidget],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class Dashboard implements OnInit {
  kpis = signal([
    { id: 1, icon: 'group', title: 'Total Colaboradores', value: '1,234' },
    { id: 2, icon: 'event', title: 'Pedidos de Férias', value: '56' },
    { id: 3, icon: 'schedule', title: 'Presenças Hoje', value: '243' },
    { id: 4, icon: 'schedule', title: 'Ausentes Hoje', value: '243' },
  ]);

  constructor() {}
  ngOnInit(): void {}
}
