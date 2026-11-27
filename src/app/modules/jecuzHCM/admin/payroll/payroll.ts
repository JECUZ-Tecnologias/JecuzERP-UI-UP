import { Component } from '@angular/core';
import { Receipts } from "./tabs/receipts/receipts";
import { Processing } from "./tabs/processing/processing";
import { Employees } from "./tabs/employees/employees";
import { Reports } from "./tabs/reports/reports";
import { Settings } from "./tabs/settings/settings";

@Component({
  selector: 'app-payroll',
  imports: [Receipts, Processing, Employees, Reports, Settings],
  templateUrl: './payroll.html',
  styleUrl: './payroll.scss',
})
export class Payroll {

}
