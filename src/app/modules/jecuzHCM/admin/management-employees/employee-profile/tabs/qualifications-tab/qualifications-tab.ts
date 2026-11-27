import { Component } from '@angular/core';
import { QualificationEntryModal } from './qualification-entry-modal/qualification-entry-modal';
import { QualificationEntry } from '@core/models/qualification-entry.model';
import {
  SkillEntry,
  SkillsEntryModal,
} from './skills-entry-modal/skills-entry-modal';

@Component({
  selector: 'app-qualifications-tab',
  standalone: true,
  templateUrl: './qualifications-tab.html',
  styleUrls: ['./qualifications-tab.scss'],
  imports: [QualificationEntryModal, SkillsEntryModal],
})
export class QualificationsTab {
  public showModal = false;
  public showSkillsModal = false;

  public activeTab: 'experience' | 'education' | 'training' = 'experience';

  public editingEntry?: QualificationEntry;
  public editingIndex?: number;

  public experienceList: QualificationEntry[] = [];
  public educationList: QualificationEntry[] = [];
  public trainingList: QualificationEntry[] = [];

  public skillsList: SkillEntry[] = [];
  public editingSkill?: SkillEntry;
  public editingSkillIndex?: number;

  public openModal(
    tab: 'experience' | 'education' | 'training',
    entry?: QualificationEntry,
    index?: number,
  ): void {
    this.activeTab = tab;
    this.editingEntry = entry;
    this.editingIndex = index;
    this.showModal = true;
  }

  public addEntry(entry: QualificationEntry): void {
    if (this.editingIndex != null) {
      if (entry.type === 'experience')
        this.experienceList[this.editingIndex] = entry;
      if (entry.type === 'education')
        this.educationList[this.editingIndex] = entry;
      if (entry.type === 'training')
        this.trainingList[this.editingIndex] = entry;
    } else {
      if (entry.type === 'experience') this.experienceList.push(entry);
      if (entry.type === 'education') this.educationList.push(entry);
      if (entry.type === 'training') this.trainingList.push(entry);
    }
    this.closeModal();
  }

  public closeModal(): void {
    this.showModal = false;
    this.editingEntry = undefined;
    this.editingIndex = undefined;
  }

  public deleteEntry(list: QualificationEntry[], index: number): void {
    list.splice(index, 1);
  }

  public openSkillsModal(entry?: SkillEntry, index?: number): void {
    this.editingSkill = entry;
    this.editingSkillIndex = index;
    this.showSkillsModal = true;
  }

  public closeSkillsModal(): void {
    this.showSkillsModal = false;
    this.editingSkill = undefined;
    this.editingSkillIndex = undefined;
  }

  public addSkill(entry: SkillEntry): void {
    if (this.editingSkillIndex != null) {
      this.skillsList[this.editingSkillIndex] = entry;
    } else {
      this.skillsList.push(entry);
    }
    this.closeSkillsModal();
  }

  public deleteSkill(index: number): void {
    this.skillsList.splice(index, 1);
  }

  public getCategories(): string[] {
    return [...new Set(this.skillsList.map((s) => s.category))];
  }

  public getLevelPercent(level: string): number {
    const map: Record<string, number> = {
      A1: 20,
      A2: 40,
      B1: 60,
      B2: 80,
      C1: 90,
      C2: 100,
      Beginner: 20,
      Elementary: 40,
      Intermediate: 60,
      Advanced: 80,
      Expert: 100,
    };
    return map[level] || 0;
  }

  public getSkillsByCategory(category: string): SkillEntry[] {
    return this.skillsList.filter((s) => s.category === category);
  }
}
