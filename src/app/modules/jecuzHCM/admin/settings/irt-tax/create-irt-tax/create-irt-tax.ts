import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { IrtTaxService } from '@core/services/irt-tax.service';

@Component({
  selector: 'app-create-irt-tax',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-irt-tax.html',
  styleUrls: ['./create-irt-tax.scss'],
})
export class CreateIrtTax implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  isEditMode = false;
  taxId: string | number | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private irtTaxService: IrtTaxService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.checkEditMode();
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      scale: ['', [Validators.required]],
      beginFrom: [0, [Validators.required, Validators.min(0)]],
      endTo: [0, [Validators.required, Validators.min(0)]],
      fixedInstallment: [0, [Validators.required, Validators.min(0)]],
      percentageRate: [0, [Validators.required, Validators.min(0)]],
      excessOf: [0, [Validators.required, Validators.min(0)]],
      countryId: ['9007199254740991', [Validators.required]],
      effectivenessDate: [new Date().toISOString()],
      endEffectivenessDate: [new Date().toISOString()],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
    });
  }

  private checkEditMode(): void {
    this.taxId = this.route.snapshot.paramMap.get('id');

    if (this.taxId) {
      this.isEditMode = true;
      this.isSubmitting = true;

      this.irtTaxService.getById(this.taxId).subscribe({
        next: (data) => {
          if (data) {
            this.form.patchValue(data);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter taxa de IRT:', err);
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

    if (this.isEditMode && this.taxId) {
      this.irtTaxService.update(this.taxId, this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    } else {
      this.irtTaxService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/tabela-irt']);
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar taxa de IRT:', err);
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
