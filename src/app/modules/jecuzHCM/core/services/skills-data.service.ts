import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class SkillsDataService {
  private categories: string[] = [
    'Idiomas',
    'Habilidades interpessoais',
    'Técnicas',
    'Certificações'
  ];

  private skillsMap: Record<string, string[]> = {
    'Idiomas': ['Francês', 'Espanhol', 'Inglês', 'Alemão', 'Português'],
    'Habilidades interpessoais': [
      'Comunicação', 'Trabalho em equipe', 'Solução de problemas',
      'Gerenciamento de tempo', 'Pensamento crítico', 'Liderança'
    ],
    'Técnicas': ['Angular', 'TypeScript', 'SQL', 'Docker'],
    'Certificações': ['PMP', 'Scrum Master', 'AWS Certified']
  };

  private levelsMap: Record<string, string[]> = {
    'Idiomas': ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    'Habilidades interpessoais': ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Expert'],
    'Técnicas': ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Expert'],
    'Certificações': ['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Expert']
  };

  getCategories(): string[] {
    return this.categories;
  }

  getSkillsByCategory(category: string): string[] {
    return this.skillsMap[category] || [];
  }

  getLevelsByCategory(category: string): string[] {
    return this.levelsMap[category] || [];
  }
}
