import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { QualificationEntry } from '@core/models';

@Component({
  selector: 'app-qualification-entry-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './qualification-entry-modal.html',
  styleUrls: ['./qualification-entry-modal.scss'],
})
export class QualificationEntryModal implements OnChanges {
  @Input() public activeTab: 'experience' | 'education' | 'training' =
    'experience';
  @Input() public entryToEdit?: QualificationEntry;

  @Output() public save = new EventEmitter<QualificationEntry>();
  @Output() public close = new EventEmitter<void>();

  public form!: FormGroup;
  private selectedFile: File | null = null;

  constructor(private fb: FormBuilder) {
    this.initForm();
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes['entryToEdit'] && this.entryToEdit) {
      this.activeTab =
        (this.entryToEdit.type as 'experience' | 'education' | 'training') ||
        'experience';
      this.updateFormValidators(this.activeTab);
      this.form.patchValue(this.entryToEdit);
    }
  }

  private initForm(): void {
    this.form = this.fb.group({
      title: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: [''],
      url: [''],
      duration: [''],
      description: [''],
    });
  }

  public selectTab(tab: 'experience' | 'education' | 'training'): void {
    // Se estiver em modo de edição, bloqueia a troca de aba para evitar corrupção de dados
    if (this.entryToEdit) return;

    this.activeTab = tab;
    this.form.reset();
    this.selectedFile = null;
    this.updateFormValidators(tab);
  }

  /**
   * Adapta as regras de validação do formulário em tempo de execução com base na aba ativa
   */
  private updateFormValidators(
    tab: 'experience' | 'education' | 'training',
  ): void {
    const endDateControl = this.form.get('endDate');
    const urlControl = this.form.get('url');

    if (tab === 'training') {
      // Treinamentos usam apenas data de conclusão (mapeada em startDate)
      endDateControl?.clearValidators();
      urlControl?.setValidators([Validators.pattern('https?://.+')]); // Validação de URL opcional, mas formal
    } else {
      // Experiência e Educação exigem lógica padrão
      endDateControl?.setValidators([]);
      urlControl?.clearValidators();
    }

    endDateControl?.updateValueAndValidity();
    urlControl?.updateValueAndValidity();
  }

  public onFileChange(event: Event): void {
    const element = event.target as HTMLInputElement;
    if (element.files && element.files.length > 0) {
      this.selectedFile = element.files[0];
    }
  }

  public onSaveAndClose(): void {
    if (this.form.invalid) return;

    this.emitPayload();
    this.onClose();
  }

  public onSaveAndNew(): void {
    if (this.form.invalid) return;

    this.emitPayload();

    const currentTab = this.activeTab;
    this.form.reset();
    this.selectedFile = null;
    this.updateFormValidators(currentTab);
  }

  private emitPayload(): void {
    const rawValues = this.form.value;

    // Constrói o objeto de saída injetando metadados e o ficheiro anexado
    const payload: QualificationEntry = {
      ...rawValues,
      type: this.activeTab,
      id: this.entryToEdit?.id, // Preserva o ID se for edição
      fileAttachment: this.selectedFile, // Enviado para processamento no serviço/efeito posterior
    };

    this.save.emit(payload);
  }

  public onClose(): void {
    this.form.reset();
    this.selectedFile = null;
    this.close.emit();
  }
}
