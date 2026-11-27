import { Component, OnInit } from '@angular/core';

import {
  ReactiveFormsModule,
  Validators,
  NonNullableFormBuilder,
  FormGroup,
} from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { DependentTypeService } from '@core/services/dependent-type.service';

@Component({
  selector: 'app-create-dependent-type',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './create-dependent-type.html',
})
export class CreateDependentType implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  isEditMode = false;
  id: string | number | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private service: DependentTypeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.isEditMode = true;
      this.loadData();
    }
  }

  private initForm(): void {
    this.form = this.fb.group({
      id: [null],
      code: ['', [Validators.required]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      createdAt: [new Date().toISOString()],
      updatedAt: [new Date().toISOString()],
      companyId: [1, [Validators.required]],
    });
  }

  private loadData(): void {
    // Busca os dados para edição
    this.service.getAll().subscribe((list) => {
      const item = list.find((i) => i.id == this.id);
      if (item) this.form.patchValue(item);
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.service.save(this.form.value).subscribe({
      next: () => this.router.navigate(['/hcm/configuracoes/tipo-dependente']),
      error: () => (this.isSubmitting = false),
    });
  }

  isInvalid(control: string): boolean {
    const c = this.form.get(control);
    return !!(c && c.invalid && (c.dirty || c.touched));
  }
}
