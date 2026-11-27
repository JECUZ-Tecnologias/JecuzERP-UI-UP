import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import {
  FormGroup,
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AcademicInstitutionModel } from '@core/models/academic-institution.model';
import { AcademicLevelModel } from '@core/models/academic-level.model';
import { CityModel } from '@core/models/city.model';
import { CountryModel } from '@core/models/country.model';
import { DocumentTypeModel } from '@core/models/document-type.model';
import { MaritalStatusModel } from '@core/models/marital-status.model';
import { AcademicInstitutionService } from '@core/services/academic-institution.service';
import { AcademicLevelService } from '@core/services/academic-level.service';
import { CityService } from '@core/services/city.service';
import { CountryService } from '@core/services/country.service';
import { DocumentTypeService } from '@core/services/document-type.service';
import { MaritalStatusService } from '@core/services/marital-status.service';
import { ApiUtilsService } from '@core/shared/utils/api-utils.service';

@Component({
  selector: 'app-employee-personal-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './employee-personal-form.html',
  styleUrls: ['./employee-personal-form.scss'],
})
export class EmployeePersonalForm implements OnInit {
  @Input({ required: true })
  form!: FormGroup;

  isLoading = true;

  genders = [
    { id: 1, gender: 'Masculino' },
    { id: 2, gender: 'Feminino' },
  ];

  countries: CountryModel[] = [];
  cities: CityModel[] = [];
  academicInstitutions: AcademicInstitutionModel[] = [];
  academicLevels: AcademicLevelModel[] = [];
  maritalStatuses: MaritalStatusModel[] = [];
  documentTypes: DocumentTypeModel[] = [];
  selectedType: DocumentTypeModel | null = null;

  showNewInstitutionInput = false;
  newInstitutionName = '';

  uploadedFile: File | null = null;
  fileError: string | null = null;

  constructor(
    private fb: NonNullableFormBuilder,
    private academicInstitutionService: AcademicInstitutionService,
    private countryService: CountryService,
    private cityService: CityService,
    private academicLevelService: AcademicLevelService,
    private maritalStatusService: MaritalStatusService,
    private documentTypeService: DocumentTypeService,
    private apiUtils: ApiUtilsService,
  ) {}

  static buildForm(fb: NonNullableFormBuilder): FormGroup {
    return fb.group({
      firstName: fb.control('', Validators.required),
      lastName: fb.control('', Validators.required),
      email: fb.control('', [Validators.required, Validators.email]),
      phone: fb.control('', Validators.required),
      fullName: fb.control('', Validators.required),
      nif: fb.control('', Validators.required),
      birthDate: fb.control('', Validators.required),
      gender: fb.control('', Validators.required),
      maritalStatusId: fb.control('', Validators.required),
      otherCitizenshipId: fb.control('', Validators.required),
      placeOfBirthId: fb.control('', Validators.required),
      addressId: fb.control(''),
      fatherName: fb.control('', Validators.required),
      motherName: fb.control('', Validators.required),
      dependent_children: fb.control<number | null>(0),
      academicInstitutionId: fb.control('', Validators.required),
      countryOrigin_id: fb.control('', Validators.required),
      academicLevelId: fb.control('', Validators.required),
      cityFormationId: fb.control('1'),

      document_type: fb.control('', Validators.required),
      documentNumber: fb.control(''),
      documentIssuance: fb.control(''),
      documentIssueDate: fb.control(''),
      documentExpireDate: fb.control(''),
      documentPlaceIssuance: fb.control(''),
      documentSignature: null,
      documentFormat: fb.control(''),
      documentSize: fb.control(''),
      documentData: fb.control(''),
      document_file_blob: fb.control<File | null>(null),
    });
  }

  ngOnInit(): void {
    this.loadAcademicInstitutions();
    this.loadAcademicLevels();
    this.loadCountries();
    this.loadMaritalStatus();
    this.loadDocumentTypes();
    this.loadCities();

    const currentType = this.form.get('document_type')?.value;
    if (currentType) {
      this.handleDocumentTypeChange(currentType);
    }

    this.form.get('maritalStatusId')?.valueChanges.subscribe((status) => {
      const spouseControl = this.form.get('spouseLegalName');
      if (!status) return;
      const requiresSpouse = Number(status) === 1 || Number(status) === 2;
      if (requiresSpouse) {
        spouseControl?.setValidators([Validators.required]);
      } else {
        spouseControl?.clearValidators();
        spouseControl?.setValue('');
      }
      spouseControl?.updateValueAndValidity();
    });

    this.form
      .get('firstName')
      ?.valueChanges.subscribe(() => this.updateFullName());
    this.form
      .get('lastName')
      ?.valueChanges.subscribe(() => this.updateFullName());

    this.form.get('document_type')?.valueChanges.subscribe((typeId) => {
      this.handleDocumentTypeChange(typeId);
    });
  }
  selectDocumentType(type: DocumentTypeModel): void {
    const control = this.form.get('document_type');

    if (control?.value === type.id) {
      control?.setValue(null);
    } else {
      control?.setValue(type.id);
      this.selectedType = type;
    }
    control?.markAsTouched();
  }

  private handleDocumentTypeChange(typeId: number | null): void {
    const fields = [
      'documentNumber',
      'documentIssuance',
      'documentIssueDate',
      'documentExpireDate',
    ];

    if (typeId) {
      fields.forEach((field) =>
        this.form.get(field)?.setValidators([Validators.required]),
      );
      this.selectedType =
        this.documentTypes.find((t) => t.id === typeId) || null;
    } else {
      fields.forEach((field) => {
        const control = this.form.get(field);
        control?.clearValidators();
        control?.setValue(
          field === 'documentIssueDate'
            ? new Date().toISOString().substring(0, 10)
            : '',
        );
      });
      this.form.get('documentPlaceIssuance')?.setValue('');
      this.form.get('documentSignature')?.setValue('');
      this.form.get('documentFormat')?.setValue('');
      this.form.get('documentSize')?.setValue('');
      this.form.get('documentData')?.setValue('');
      this.form.get('document_file_blob')?.setValue(null);
      this.uploadedFile = null;
      this.fileError = null;
      this.selectedType = null;
    }
    fields.forEach((field) => this.form.get(field)?.updateValueAndValidity());
  }

  async onFileSelected(input: HTMLInputElement): Promise<void> {
    this.fileError = null;
    if (!input.files?.length) return;

    const file = input.files[0];
    const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg'];

    if (!allowedTypes.includes(file.type)) {
      this.fileError =
        'Apenas ficheiros PDF ou imagens (JPG, PNG) são aceites.';
      input.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.fileError = 'O tamanho máximo permitido é de 5MB.';
      input.value = '';
      return;
    }

    this.uploadedFile = file;

    try {
      const base64Data = await this.convertFileToBase64(file);
      this.form.patchValue({
        document_file_blob: file,
        documentFormat: file.type,
        documentSize: `${(file.size / 1024).toFixed(2)} KB`,
        documentData: base64Data,
      });
    } catch (err) {
      console.error('Erro no processamento do arquivo:', err);
      this.fileError = 'Não foi possível ler o arquivo.';
    }
  }

  private convertFileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        // A lógica de split(',')[1] é a correta.
        // Ela remove o prefixo 'data:mime/type;base64,' e mantém apenas o binário puro.
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  }

  removeFile(input: HTMLInputElement): void {
    this.uploadedFile = null;
    this.fileError = null;
    this.form.patchValue({
      document_file_blob: null,
      documentFormat: '',
      documentSize: '',
      documentData: '',
    });
    input.value = '';
  }

  loadDocumentTypes(): void {
    this.isLoading = true;
    this.documentTypeService.getAll().subscribe({
      next: (response: any) => {
        this.documentTypes = this.apiUtils.extractData(response);
        this.isLoading = false;

        const initialType = this.form.get('document_type')?.value;
        if (initialType) {
          this.selectedType =
            this.documentTypes.find((t) => t.id === initialType) || null;
        }
      },
      error: (error) => {
        console.error('Erro ao carregar tipos de documento:', error);
        this.documentTypes = [];
        this.isLoading = false;
      },
    });
  }

  loadAcademicLevels(): void {
    this.isLoading = true;
    this.academicLevelService.getAll().subscribe({
      next: (response: any) => {
        this.academicLevels = this.apiUtils.extractData(response);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar níveis académicos:', error);
        this.academicLevels = [];
        this.isLoading = false;
      },
    });
  }

  loadMaritalStatus(): void {
    this.isLoading = true;
    this.maritalStatusService.getAll().subscribe({
      next: (response: any) => {
        this.maritalStatuses = this.apiUtils.extractData(response);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar estados civis:', error);
        this.maritalStatuses = [];
        this.isLoading = false;
      },
    });
  }

  loadAcademicInstitutions(): void {
    this.isLoading = true;
    this.academicInstitutionService.getAll().subscribe({
      next: (response: any) => {
        this.academicInstitutions = this.apiUtils.extractData(response);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar instituições académicas:', error);
        this.academicInstitutions = [];
        this.isLoading = false;
      },
    });
  }

  loadCountries(): void {
    this.isLoading = true;
    this.countryService.getAll().subscribe({
      next: (data: any) => {
        this.countries = Array.isArray(data)
          ? data
          : data.content || data.data || [];
        this.isLoading = false;
      },
      error: () => (this.isLoading = false),
    });
  }

  loadCities(): void {
    this.isLoading = true;
    this.cityService.getAll().subscribe({
      next: (data: any) => {
        this.cities = Array.isArray(data)
          ? data
          : data.content || data.data || [];
        this.isLoading = false;
      },
      error: () => (this.isLoading = false),
    });
  }

  private updateFullName(): void {
    const first = this.form.get('firstName')?.value || '';
    const last = this.form.get('lastName')?.value || '';
    this.form.patchValue(
      { fullName: `${first} ${last}`.trim() },
      { emitEvent: false },
    );
  }

  isInvalid(name: string): boolean {
    const c = this.form.get(name);
    return !!(c && c.invalid && (c.dirty || c.touched));
  }

  get showSpouseField(): boolean {
    const status = Number(this.form.get('marital_status_id')?.value);
    return status === 1 || status === 2;
  }
}
