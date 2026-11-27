import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EmployeeBranchAssignmentApi } from '../api/employee-branch-assignment.api'; 
import { EmployeeBranchAssignmentModel } from '../models/employee-branch-assignment.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeBranchAssignmentService {

  constructor(private assignmentApi: EmployeeBranchAssignmentApi) {}

  getAll(params?: any): Observable<EmployeeBranchAssignmentModel[]> {
    return this.assignmentApi.getAll(params);
  }

  getById(id: number | string): Observable<EmployeeBranchAssignmentModel> {
    return this.assignmentApi.getById(id); 
  }

  create(assignment: Partial<EmployeeBranchAssignmentModel>): Observable<EmployeeBranchAssignmentModel> {
    return this.assignmentApi.create(assignment); 
  }

  update(id: number | string, assignment: Partial<EmployeeBranchAssignmentModel>): Observable<EmployeeBranchAssignmentModel> {
    return this.assignmentApi.update(id, assignment);
  }

  delete(id: number | string): Observable<void> {
    return this.assignmentApi.delete(id);
  }
}