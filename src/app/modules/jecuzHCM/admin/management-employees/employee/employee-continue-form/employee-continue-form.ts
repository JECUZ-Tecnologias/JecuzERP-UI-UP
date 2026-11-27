import { Component, Input, OnInit } from '@angular/core';

import { CityService } from '@core/services/city.service';

import {
  FormGroup,
  ReactiveFormsModule,
  FormArray,
  NonNullableFormBuilder,
  Validators,
} from '@angular/forms';

import { CityModel } from '@core/models/city.model';

@Component({
  selector: 'app-employee-continue-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './employee-continue-form.html',
  styleUrls: ['./employee-continue-form.scss'],
})
export class EmployeeContinueForm implements OnInit {
  @Input({ required: true })
  form!: FormGroup;

  constructor(
    private fb: NonNullableFormBuilder,
    private cityService: CityService,
  ) {}

  cities: CityModel[] = [];
  isLoadingCities = true;

  /** Getter para o FormArray de experiências */
  get experienceArray(): FormArray {
    return this.form.get('professional_experience') as FormArray;
  }

  static createExperienceGroup(
    fb: NonNullableFormBuilder,
    data: any = {},
  ): FormGroup {
    return fb.group({
      id: fb.control<number | null>(data.id || null),
      companyName: fb.control(data.companyName || '', [Validators.required]),
      roleDescription: fb.control(data.roleDescription || '', [
        Validators.required,
      ]),
      startDate: fb.control<string>(
        data.startDate ? data.startDate.split('T')[0] : '',
        [Validators.required],
      ),
      endDate: fb.control<string>(
        data.endDate ? data.endDate.split('T')[0] : '',
      ),

      cityId: fb.control<number | null>(data.cityId || null, [
        Validators.required,
      ]),
    });
  }

  // Atualize o método addExperience para usar a função acima
  addExperience(): void {
    this.experienceArray.push(
      EmployeeContinueForm.createExperienceGroup(this.fb),
    );
  }

  ngOnInit(): void {
    this.loadCities();
  }

  loadCities(): void {
    this.isLoadingCities = true;
    this.cityService.getAll().subscribe({
      next: (data: any) => {
        this.cities = Array.isArray(data)
          ? data
          : data.content || data.data || [];
        this.isLoadingCities = false;
      },
      error: () => (this.isLoadingCities = false),
    });
  }

  /** Remove um bloco de experiência */
  removeExperience(index: number): void {
    this.experienceArray.removeAt(index);
  }

  /** Método estático para construir o FormGroup inicial */
  static buildForm(fb: NonNullableFormBuilder): FormGroup {
    return fb.group({
      professional_experience: fb.array<FormGroup>([]),
    });
  }
}
