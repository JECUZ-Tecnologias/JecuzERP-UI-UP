import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

interface Collaborator {
  id: number;
  companyId: number;
  collaboratorUser: string;
  user: string;
}

@Component({
  selector: 'app-creating-user',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './creating-user.html',
  styleUrl: './creating-user.scss',
})
export class CreatingUser {
  public userForm: FormGroup;

  public createdUsers: Collaborator[] = [
    {
      id: 1,
      companyId: 101,
      collaboratorUser: 'joao.silva',
      user: 'joao.silva@example.com',
    },
    {
      id: 2,
      companyId: 102,
      collaboratorUser: 'maria.santos',
      user: 'maria.santos@example.com',
    },
  ];

  constructor(private fb: NonNullableFormBuilder) {
    this.userForm = this.fb.group({
      companyId: ['Jecuz', [Validators.required]],
      collaboratorUser: ['', [Validators.required]],
      user: ['', [Validators.required, Validators.email]],
    });
  }

  public onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const formValues = this.userForm.getRawValue();

    const newId =
      this.createdUsers.length > 0
        ? Math.max(...this.createdUsers.map((u) => u.id)) + 1
        : 1;

    const newCollaborator: Collaborator = {
      id: newId,
      companyId: Number(formValues.companyId),
      collaboratorUser: formValues.collaboratorUser,
      user: formValues.user,
    };

    this.createdUsers.push(newCollaborator);
    this.userForm.reset({ companyId: 1, collaboratorUser: '', user: '' });
  }

  public onDeleteUser(item: Collaborator): void {
    this.createdUsers = this.createdUsers.filter((u) => u.id !== item.id);
  }
}
