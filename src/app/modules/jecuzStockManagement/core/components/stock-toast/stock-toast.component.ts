import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_SNACK_BAR_DATA, MatSnackBarRef } from '@angular/material/snack-bar';

export interface StockToastData {
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
}

@Component({
  selector: 'app-stock-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-toast.component.html',
  styleUrls: ['./stock-toast.component.scss'],
})
export class StockToastComponent {
  readonly data: StockToastData = inject(MAT_SNACK_BAR_DATA);
  readonly snackBarRef = inject(MatSnackBarRef);

  get iconClass(): string {
    switch (this.data.type) {
      case 'success':
        return 'bi-check-circle-fill';
      case 'warning':
        return 'bi-exclamation-triangle-fill';
      case 'info':
        return 'bi-info-circle-fill';
      case 'error':
      default:
        return 'bi-x-circle-fill';
    }
  }

  dismiss(): void {
    this.snackBarRef.dismiss();
  }
}

