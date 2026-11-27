import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { DocumentTypeService } from '@core/services/document-type.service';

@Component({
  selector: 'app-create-document-type',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-document-type.html',
  styleUrls: ['./create-document-type.scss'],
})
export class CreateDocumentType implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;

  // Estado para controlo do modo de Edição vs Criação
  isEditMode = false;
  documentTypeId: string | number | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private docTypeService: DocumentTypeService,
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
      name: this.fb.control('', [Validators.required, Validators.minLength(2)]),
      description: this.fb.control('', [
        Validators.required,
        Validators.minLength(2),
      ]),
      createdAt: this.fb.control(new Date().toISOString()),
      updatedAt: this.fb.control(new Date().toISOString()),
      isDeleted: this.fb.control(false),
      companyId: this.fb.control('1', [Validators.required]),
      deletedAt: this.fb.control(null),
      uuid: this.fb.control('3fa85f64-5717-4562-b3fc-2c963f66afa6', [
        Validators.required,
      ]),
    });
  }

  // Verifica se existe um ID presente na rota ativa e popula o formulário
  private checkEditMode(): void {
    this.documentTypeId = this.route.snapshot.paramMap.get('id');

    if (this.documentTypeId) {
      this.isEditMode = true;
      this.isSubmitting = true; // Feedback de carregamento inicial

      this.docTypeService.getById(this.documentTypeId).subscribe({
        next: (typeData) => {
          if (typeData) {
            this.form.patchValue(typeData);
          }
          this.isSubmitting = false;
        },
        error: (err) => {
          console.error('Erro ao obter tipo de documento:', err);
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

    // Desvia a operação com base no estado do formulário (Edit vs Create)
    if (this.isEditMode && this.documentTypeId) {
      this.docTypeService
        .update(this.documentTypeId, this.form.value)
        .subscribe({
          next: () => this.handleSuccess(),
          error: (err) => this.handleError(err),
        });
    } else {
      this.docTypeService.create(this.form.value).subscribe({
        next: () => this.handleSuccess(),
        error: (err) => this.handleError(err),
      });
    }
  }

  private handleSuccess(): void {
    this.isSubmitting = false;
    this.router.navigate(['/hcm/configuracoes/tipos-documentos']); // Redireciona para a lista de tipos de documento após sucesso
  }

  private handleError(err: any): void {
    console.error('Erro ao salvar tipo de documento:', err);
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
