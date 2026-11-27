import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-evaluationsgoals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './goals.html',
  styleUrls: ['./goals.scss']
})
export class EvaluationsGoals {
  title = 'Metas';
}
