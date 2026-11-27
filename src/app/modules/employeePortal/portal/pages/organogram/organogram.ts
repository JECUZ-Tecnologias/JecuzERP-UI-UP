import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TeamService } from '../../../core/services/team.service';
import { OrgNode, DepartmentSummary } from '../../../core/models/team.model';

@Component({
  selector: 'app-organogram',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './organogram.html',
  styleUrls: ['./organogram.scss']
})
export class Organogram implements OnInit {
  root: OrgNode | null = null;
  departments: DepartmentSummary[] = [];
  loading = true;
  selected: OrgNode | null = null;
  viewMode: 'tree' | 'departments' = 'tree';

  constructor(private service: TeamService) { }

  ngOnInit(): void {
    this.service.getOrganogram().subscribe(o => { this.root = o; this.loading = false; });
    this.service.getDepartmentsSummary().subscribe(d => this.departments = d);
  }

  setView(v: 'tree' | 'departments'): void { this.viewMode = v; }

  toggleNode(node: OrgNode, ev?: Event): void {
    if (ev) ev.stopPropagation();
    node.expanded = !node.expanded;
  }

  selectNode(node: OrgNode): void {
    this.selected = node;
  }

  closeSelection(): void { this.selected = null; }

  getTotalHeadcount(): number {
    return this.departments.reduce((s, d) => s + d.headcount, 0);
  }

  getLevelLabel(level: number): string {
    const m: any = { 0: 'Direção Geral', 1: 'Direção', 2: 'Coordenação', 3: 'Equipa' };
    return m[level] || 'Nível ' + level;
  }

  formatDate(d?: Date): string {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }
}