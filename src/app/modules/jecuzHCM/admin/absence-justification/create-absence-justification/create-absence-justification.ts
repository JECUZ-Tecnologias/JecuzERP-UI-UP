import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AbsenceJustificationService } from '@core/services/absence-justification.service';
import { PayrollAttendanceService } from '@core/services/payroll-attendance.service';
import { DocumentService } from '@core/services/document.service';
import { StatusService } from '@core/services/status.service';

@Component({
  selector: 'app-create-absence-justification',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-absence-justification.html',
  styleUrls: ['./create-absence-justification.scss'],
})
export class CreateAbsenceJustification implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  recordId: string | number | null = null;

  attendancesList: any[] = [];
  documentsList: any[] = [];
  statusList: any[] = [];
  isLoadingData = false;

  constructor(
    private fb: NonNullableFormBuilder,
    private service: AbsenceJustificationService,
    private payrollAttendanceService: PayrollAttendanceService,
    private documentService: DocumentService,
    private statusService: StatusService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.loadDropdowns();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      payrollAttendanceId: [null, [Validators.required]],
      documentId: [null, [Validators.required]],
      motive: ['', [Validators.required]],
      stateId: [null, [Validators.required]],
      submitedBy: [9007199254740991, [Validators.required]],
      validatedBy: [9007199254740991, [Validators.required]],
      approvedBy: [9007199254740991, [Validators.required]],
      companyId: ['1', [Validators.required]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private loadDropdowns(): void {
    this.isLoadingData = true;

    forkJoin({
      attendancesRes: this.payrollAttendanceService.getAll(),
      documentsRes: this.documentService.getAll(),
      statusRes: this.statusService.getAll(),
    }).subscribe({
      next: ({ attendancesRes, documentsRes, statusRes }) => {
        this.attendancesList = Array.isArray(attendancesRes)
          ? attendancesRes
          : (attendancesRes as any)?.data ||
            (attendancesRes as any)?.content ||
            [];

        this.documentsList = Array.isArray(documentsRes)
          ? documentsRes
          : (documentsRes as any)?.data || (documentsRes as any)?.content || [];

        this.statusList = Array.isArray(statusRes)
          ? statusRes
          : (statusRes as any)?.data || (statusRes as any)?.content || [];

        this.isLoadingData = false;
        this.checkEditMode();
      },
      error: (err) => {
        console.error('Erro ao carregar dados auxiliares:', err);
        this.isLoadingData = false;
        this.checkEditMode();
      },
    });
  }

  private checkEditMode(): void {
    this.recordId = this.route.snapshot.paramMap.get('id');

    if (this.recordId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.service.getById(this.recordId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter registo:', err);
          this.errorMessage =
            'Não foi possível carregar os dados do registo para edição.';
          this.isSubmitting = false;
        },
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    if (this.isEditMode && this.recordId) {
      this.service.update(this.recordId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.service.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/justificacoes-ausencia']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar:', err);
    this.errorMessage =
      err.error?.message ||
      'Ocorreu um erro ao processar a operação. Tente novamente.';
    this.isSubmitting = false;
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
