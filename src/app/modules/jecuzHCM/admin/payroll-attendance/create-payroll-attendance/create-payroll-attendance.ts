import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PayrollAttendanceService } from '@core/services/payroll-attendance.service';
import { PayrollAttendanceTypeService } from '@core/services/payroll-attendance-type.service';
import { PayrollAttendanceTypeModel } from '@core/models/payroll-attendance-type.model';

@Component({
  selector: 'app-create-payroll-attendance',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-payroll-attendance.html',
})
export class CreatePayrollAttendance implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isLoading: boolean = true;
  attendanceTypes: PayrollAttendanceTypeModel[] = [];

  constructor(
    private fb: FormBuilder,
    private service: PayrollAttendanceService,
    private typeService: PayrollAttendanceTypeService,
    private router: Router,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadAttendanceTypes();
  }

  loadAttendanceTypes(): void {
    this.isLoading = true;
    this.typeService.getAll().subscribe({
      next: (response: any) => {
        let data: PayrollAttendanceTypeModel[] = [];
        if (Array.isArray(response)) data = response;
        else if (response?.data) data = response.data;
        else if (response?.content) data = response.content;

        this.attendanceTypes = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar tipos de processamento:', err);
        this.isLoading = false;
      },
    });
  }

  private initForm() {
    this.form = this.fb.group({
      attendanceTypeId: [null, Validators.required],
      referenceDate: [
        new Date().toISOString().split('T')[0],
        Validators.required,
      ],
      timeIn: ['08:00'],
      timeOut: ['17:00'],
      observation: [''],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.isSubmitting = true;
    const rawValue = this.form.value;

    const formatToLocalTime = (timeStr: string) => {
      return `${timeStr}:00`;
    };

    const payload = {
      attendanceTypeId: Number(rawValue.attendanceTypeId),
      referenceDate: new Date(rawValue.referenceDate).toISOString(),
      clockIn: formatToLocalTime(rawValue.timeIn),
      clockOut: formatToLocalTime(rawValue.timeOut),
      observation: rawValue.observation,
      companyId: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.service.create(payload as any).subscribe({
      next: () => this.router.navigate(['/hcm/assiduidade']),
      error: () => (this.isSubmitting = false),
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
