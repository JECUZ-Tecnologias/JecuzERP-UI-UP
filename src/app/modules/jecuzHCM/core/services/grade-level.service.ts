import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { GradeLevel } from '../models';
import { GRADES } from '../shared/static-data/data/grandes.data'; 
import { LEVELS } from '../shared/static-data/data/levels.data'; 

@Injectable({
  providedIn: 'root'
})
export class GradeLevelService {

  // Combina todos os pares possíveis de Grau + Nível
  getGradeLevels(): Observable<GradeLevel[]> {
    const gradeLevels: GradeLevel[] = [];

    GRADES.forEach(grade => {
      LEVELS.forEach(level => {
        gradeLevels.push({
          id: Number(`${grade.id}${level.id}`), // gera id único
          gradeId: grade.id,
          levelId: level.id,
          description: `${grade.description} - ${level.description}`
        });
      });
    });

    return of(gradeLevels);
  }

}
