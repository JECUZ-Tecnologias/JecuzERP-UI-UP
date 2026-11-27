import { Component, EventEmitter, Output, Input, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SkillsDataService } from '@core/services/skills-data.service';

export interface SkillEntry {
  category: string;
  skill: string;
  level: string;
}

@Component({
  selector: 'app-skills-entry-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './skills-entry-modal.html',
  styleUrls: ['./skills-entry-modal.scss'],
})
export class SkillsEntryModal implements OnInit {
  @Input() entryToEdit?: SkillEntry;
  @Output() save = new EventEmitter<SkillEntry>();
  @Output() close = new EventEmitter<void>();

  public form: FormGroup<{
    category: FormControl<string | null>;
    skill: FormControl<string | null>;
    level: FormControl<string | null>;
  }>;

  public categories: string[] = [];
  public skills: string[] = [];
  public levels: string[] = [];

  constructor(
    private fb: FormBuilder,
    private skillsService: SkillsDataService,
  ) {
    this.form = this.fb.group({
      category: this.fb.control<string | null>(null, Validators.required),
      skill: this.fb.control<string | null>(null, Validators.required),
      level: this.fb.control<string | null>(null, Validators.required),
    });
  }

  public ngOnInit(): void {
    this.categories = this.skillsService.getCategories();

    // Escuta ativa às mudanças de categoria
    this.form.get('category')?.valueChanges.subscribe((cat) => {
      if (cat) {
        this.skills = this.skillsService.getSkillsByCategory(cat);
        this.levels = this.skillsService.getLevelsByCategory(cat);
      } else {
        this.skills = [];
        this.levels = [];
      }
    });

    // Mapeamento caso venha dado para edição
    if (this.entryToEdit) {
      this.form.patchValue(this.entryToEdit);
    }
  }

  public selectCategory(cat: string): void {
    this.form.patchValue({ category: cat, skill: null, level: null });
  }

  public selectSkill(skill: string): void {
    this.form.patchValue({ skill, level: null });
  }

  public selectLevel(level: string): void {
    this.form.patchValue({ level });
  }

  public onSaveAndClose(): void {
    if (this.form.valid) {
      this.save.emit(this.form.value as SkillEntry);
      this.form.reset();
      this.onClose();
    }
  }

  public onSaveAndNew(): void {
    if (this.form.valid) {
      this.save.emit(this.form.value as SkillEntry);

      const currentCategory = this.form.value.category;
      this.form.reset();

      if (currentCategory) {
        // Reatribui a categoria antiga para poupar cliques ao utilizador
        this.form.patchValue({ category: currentCategory });
      }
    }
  }

  public onClose(): void {
    this.form.reset();
    this.close.emit();
  }
}
