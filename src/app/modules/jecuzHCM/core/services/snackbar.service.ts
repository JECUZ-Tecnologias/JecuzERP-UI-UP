import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class SnackbarService {
  constructor(private snackBar: MatSnackBar) {}

  show(message: string, action: string = 'Fechar', config?: MatSnackBarConfig) {
    this.snackBar.open(message, action, {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      ...config,
    });
  }

  success(message: string) {
    this.show(message, 'Fechar', { panelClass: ['snackbar-success'] });
  }

  error(message: string) {
    this.show(message, 'Fechar', {
      panelClass: ['snackbar-error'],
      duration: 5000,
    });
  }

  // No seu SnackbarService
  public info(message: string): void {
    // Implemente conforme sua biblioteca de snackbar (ex: MatSnackBar, etc)
    // Exemplo:
    this.snackBar.open(message, 'OK', { duration: 3000 });
  }
}
