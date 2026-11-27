import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import {
  TeamMember, TeamStats, TeamAbsence, DirectoryContact, OrgNode, DepartmentSummary
} from '../models/team.model';

@Injectable({ providedIn: 'root' })
export class TeamService {

  constructor() { }

  // ============ MINHA EQUIPA ============
  getTeamStats(): Observable<TeamStats> {
    const data: TeamStats = {
      totalMembers: 8,
      online: 5,
      onVacation: 1,
      onLeave: 1,
      busy: 1,
      avgPerformance: 4.3
    };
    return of(data).pipe(delay(300));
  }

  getTeamMembers(): Observable<TeamMember[]> {
    const data: TeamMember[] = [
      { id: 1, fullName: 'Eng.ª Maria Silva', initials: 'MS', photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg', position: 'Diretora de TI', department: 'Tecnologia de Informação', email: 'maria.silva@jecuz.com', phone: '+244 923 111 222', extension: '2101', location: 'Luanda — Sede', status: 'online', isManager: true, joinedAt: new Date('2015-04-10'), skills: ['Liderança', 'Estratégia', 'Transformação Digital'] },
      { id: 2, fullName: 'Pedro Costa', initials: 'PC', photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg', position: 'Tech Lead Backend', department: 'Tecnologia de Informação', email: 'pedro.costa@jecuz.com', phone: '+244 923 222 333', extension: '2110', location: 'Luanda — Sede', status: 'online', isManager: false, isDirect: true, joinedAt: new Date('2018-09-15'), skills: ['Node.js', 'Arquitetura', 'Kubernetes'] },
      { id: 3, fullName: 'Ana Rodrigues', initials: 'AR', photoUrl: 'https://randomuser.me/api/portraits/women/68.jpg', position: 'Desenvolvedora Sénior', department: 'Tecnologia de Informação', email: 'ana.rodrigues@jecuz.com', phone: '+244 923 333 444', extension: '2111', location: 'Luanda — Sede', status: 'busy', isManager: false, isDirect: true, joinedAt: new Date('2020-02-01'), skills: ['Angular', 'TypeScript', 'Testing'] },
      { id: 4, fullName: 'João Ferreira', initials: 'JF', photoUrl: 'https://randomuser.me/api/portraits/men/45.jpg', position: 'Analista de Sistemas Sénior', department: 'Tecnologia de Informação', email: 'joao.ferreira@jecuz.com', phone: '+244 923 456 789', extension: '2112', location: 'Luanda — Sede', status: 'online', isManager: false, isDirect: true, joinedAt: new Date('2019-03-01'), skills: ['Angular', 'SQL', 'Arquitetura'] },
      { id: 5, fullName: 'Carlos Mendes', initials: 'CM', photoUrl: 'https://randomuser.me/api/portraits/men/45.jpg', position: 'DevOps Engineer', department: 'Tecnologia de Informação', email: 'carlos.mendes@jecuz.com', phone: '+244 923 444 555', extension: '2113', location: 'Luanda — Sede', status: 'online', isManager: false, isDirect: true, joinedAt: new Date('2021-08-10'), skills: ['Docker', 'CI/CD', 'AWS'] },
      { id: 6, fullName: 'Sofia Nunes', initials: 'SN', photoUrl: 'https://randomuser.me/api/portraits/women/32.jpg', position: 'Data Analyst', department: 'Tecnologia de Informação', email: 'sofia.nunes@jecuz.com', phone: '+244 923 555 666', extension: '2114', location: 'Luanda — Sede', status: 'vacation', isManager: false, isDirect: true, joinedAt: new Date('2022-01-20'), skills: ['Python', 'SQL', 'Power BI'] },
      { id: 7, fullName: 'Rui Almeida', initials: 'RA', photoUrl: 'https://randomuser.me/api/portraits/men/55.jpg', position: 'Desenvolvedor Júnior', department: 'Tecnologia de Informação', email: 'rui.almeida@jecuz.com', phone: '+244 923 666 777', extension: '2115', location: 'Luanda — Sede', status: 'leave', isManager: false, isDirect: true, joinedAt: new Date('2024-02-15'), skills: ['JavaScript', 'React'] },
      { id: 8, fullName: 'Beatriz Santos', initials: 'BS', photoUrl: 'https://randomuser.me/api/portraits/women/25.jpg', position: 'QA Engineer', department: 'Tecnologia de Informação', email: 'beatriz.santos@jecuz.com', phone: '+244 923 777 888', extension: '2116', location: 'Luanda — Sede', status: 'online', isManager: false, isDirect: true, joinedAt: new Date('2023-05-02'), skills: ['Cypress', 'Playwright', 'Testing'] }
    ];
    return of(data).pipe(delay(300));
  }

  getTeamAbsences(): Observable<TeamAbsence[]> {
    const data: TeamAbsence[] = [
      { memberName: 'Sofia Nunes', initials: 'SN', type: 'vacation', startDate: new Date('2026-09-20'), endDate: new Date('2026-10-05'), days: 12 },
      { memberName: 'Rui Almeida', initials: 'RA', type: 'leave', startDate: new Date('2026-09-28'), endDate: new Date('2026-10-02'), days: 5 },
      { memberName: 'Carlos Mendes', initials: 'CM', type: 'training', startDate: new Date('2026-10-10'), endDate: new Date('2026-10-12'), days: 3 }
    ];
    return of(data).pipe(delay(300));
  }

  // ============ DIRETÓRIO ============
  getDirectory(): Observable<DirectoryContact[]> {
    const data: DirectoryContact[] = [
      { id: 1, fullName: 'Eng.ª Maria Silva', initials: 'MS', photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg', position: 'Diretora de TI', department: 'Tecnologia de Informação', email: 'maria.silva@jecuz.com', phone: '+244 923 111 222', extension: '2101', location: 'Luanda', status: 'online', skills: ['Liderança', 'Estratégia'] },
      { id: 2, fullName: 'Pedro Costa', initials: 'PC', photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg', position: 'Tech Lead Backend', department: 'Tecnologia de Informação', email: 'pedro.costa@jecuz.com', phone: '+244 923 222 333', extension: '2110', location: 'Luanda', status: 'online', skills: ['Node.js', 'Kubernetes'] },
      { id: 3, fullName: 'Ana Rodrigues', initials: 'AR', photoUrl: 'https://randomuser.me/api/portraits/women/68.jpg', position: 'Desenvolvedora Sénior', department: 'Tecnologia de Informação', email: 'ana.rodrigues@jecuz.com', phone: '+244 923 333 444', extension: '2111', location: 'Luanda', status: 'busy', skills: ['Angular', 'TypeScript'] },
      { id: 4, fullName: 'João Ferreira', initials: 'JF', photoUrl: 'https://randomuser.me/api/portraits/men/45.jpg', position: 'Analista de Sistemas Sénior', department: 'Tecnologia de Informação', email: 'joao.ferreira@jecuz.com', phone: '+244 923 456 789', extension: '2112', location: 'Luanda', status: 'online', skills: ['Angular', 'SQL'] },
      { id: 5, fullName: 'Carlos Mendes', initials: 'CM', photoUrl: 'https://randomuser.me/api/portraits/men/45.jpg', position: 'DevOps Engineer', department: 'Tecnologia de Informação', email: 'carlos.mendes@jecuz.com', phone: '+244 923 444 555', extension: '2113', location: 'Luanda', status: 'online', skills: ['Docker', 'AWS'] },
      { id: 6, fullName: 'Sofia Nunes', initials: 'SN', photoUrl: 'https://randomuser.me/api/portraits/women/32.jpg', position: 'Data Analyst', department: 'Tecnologia de Informação', email: 'sofia.nunes@jecuz.com', phone: '+244 923 555 666', extension: '2114', location: 'Luanda', status: 'vacation', skills: ['Python', 'Power BI'] },
      { id: 7, fullName: 'Rui Almeida', initials: 'RA', photoUrl: 'https://randomuser.me/api/portraits/men/55.jpg', position: 'Desenvolvedor Júnior', department: 'Tecnologia de Informação', email: 'rui.almeida@jecuz.com', phone: '+244 923 666 777', extension: '2115', location: 'Luanda', status: 'leave', skills: ['JavaScript'] },
      { id: 8, fullName: 'Beatriz Santos', initials: 'BS', photoUrl: 'https://randomuser.me/api/portraits/women/25.jpg', position: 'QA Engineer', department: 'Tecnologia de Informação', email: 'beatriz.santos@jecuz.com', phone: '+244 923 777 888', extension: '2116', location: 'Luanda', status: 'online', skills: ['Cypress', 'Testing'] },
      { id: 9, fullName: 'Eng.º António Neves', initials: 'AN', photoUrl: 'https://randomuser.me/api/portraits/men/60.jpg', position: 'Diretor Financeiro', department: 'Financeiro', email: 'antonio.neves@jecuz.com', phone: '+244 923 100 100', extension: '2201', location: 'Luanda', status: 'online', skills: ['Contabilidade', 'Auditoria'] },
      { id: 10, fullName: 'Ana Costa', initials: 'AC', photoUrl: 'https://randomuser.me/api/portraits/women/12.jpg', position: 'Gestora de RH', department: 'Recursos Humanos', email: 'ana.costa@jecuz.com', phone: '+244 923 200 200', extension: '2301', location: 'Luanda', status: 'online', skills: ['Recrutamento', 'Formação'] },
      { id: 11, fullName: 'Joana Pereira', initials: 'JP', photoUrl: 'https://randomuser.me/api/portraits/women/18.jpg', position: 'Especialista de RH', department: 'Recursos Humanos', email: 'joana.pereira@jecuz.com', phone: '+244 923 201 201', extension: '2302', location: 'Luanda', status: 'busy', skills: ['Benefícios', 'RH'] },
      { id: 12, fullName: 'Miguel Rocha', initials: 'MR', photoUrl: 'https://randomuser.me/api/portraits/men/28.jpg', position: 'Gestor Comercial', department: 'Comercial', email: 'miguel.rocha@jecuz.com', phone: '+244 923 300 300', extension: '2401', location: 'Luanda', status: 'online', skills: ['Vendas', 'Negociação'] },
      { id: 13, fullName: 'Rita Ferreira', initials: 'RF', photoUrl: 'https://randomuser.me/api/portraits/women/35.jpg', position: 'Gestora de Projetos', department: 'Operações', email: 'rita.ferreira@jecuz.com', phone: '+244 923 400 400', extension: '2501', location: 'Luanda', status: 'online', skills: ['PMP', 'Agile'] },
      { id: 14, fullName: 'Tiago Marques', initials: 'TM', photoUrl: 'https://randomuser.me/api/portraits/men/72.jpg', position: 'Gestor de Facilities', department: 'Instalações', email: 'tiago.marques@jecuz.com', phone: '+244 923 500 500', extension: '2601', location: 'Luanda', status: 'online', skills: ['Facilities', 'Compras'] },
      { id: 15, fullName: 'Luísa Cardoso', initials: 'LC', photoUrl: 'https://randomuser.me/api/portraits/women/52.jpg', position: 'Diretora Jurídica', department: 'Jurídico', email: 'luisa.cardoso@jecuz.com', phone: '+244 923 600 600', extension: '2701', location: 'Luanda', status: 'online', skills: ['Contratos', 'Compliance'] }
    ];
    return of(data).pipe(delay(300));
  }

  getDepartments(): string[] {
    return ['Tecnologia de Informação', 'Financeiro', 'Recursos Humanos', 'Comercial', 'Operações', 'Instalações', 'Jurídico'];
  }

  // ============ ORGANOGRAMA ============
  getOrganogram(): Observable<OrgNode> {
    const data: OrgNode = {
      id: 1,
      name: 'Eng.º Jorge Cardoso',
      initials: 'JC',
      position: 'CEO',
      department: 'Direção Geral',
      photoUrl: 'https://randomuser.me/api/portraits/men/30.jpg',
      level: 0,
      memberCount: 85,
      expanded: true,
      children: [
        {
          id: 2,
          name: 'Eng.ª Maria Silva',
          initials: 'MS',
          position: 'Diretora de TI',
          department: 'Tecnologia de Informação',
          photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
          level: 1,
          parentId: 1,
          memberCount: 12,
          expanded: true,
          children: [
            { id: 5, name: 'Pedro Costa', initials: 'PC', position: 'Tech Lead Backend', department: 'TI', photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg', level: 2, parentId: 2, children: [], memberCount: 0 },
            { id: 6, name: 'João Ferreira', initials: 'JF', position: 'Analista Sénior', department: 'TI', photoUrl: 'https://randomuser.me/api/portraits/men/45.jpg', level: 2, parentId: 2, children: [], memberCount: 0 },
            { id: 7, name: 'Ana Rodrigues', initials: 'AR', position: 'Desenvolvedora Sênior', department: 'TI', photoUrl: 'https://randomuser.me/api/portraits/women/68.jpg', level: 2, parentId: 2, children: [], memberCount: 0 },
            { id: 8, name: 'Carlos Mendes', initials: 'CM', position: 'DevOps Engineer', department: 'TI', photoUrl: 'https://randomuser.me/api/portraits/men/45.jpg', level: 2, parentId: 2, children: [], memberCount: 0 }
          ]
        },
        {
          id: 3,
          name: 'Eng.º António Neves',
          initials: 'AN',
          position: 'Diretor Financeiro',
          department: 'Financeiro',
          photoUrl: 'https://randomuser.me/api/portraits/men/60.jpg',
          level: 1,
          parentId: 1,
          memberCount: 8,
          expanded: false,
          children: [
            { id: 9,  name: 'Sandra Lopes', initials: 'SL', position: 'Contabilista Sénior', department: 'Financeiro', level: 2, parentId: 3, children: [], memberCount: 0 },
            { id: 10, name: 'Rui Sousa', initials: 'RS', position: 'Analista Financeiro', department: 'Financeiro', level: 2, parentId: 3, children: [], memberCount: 0 }
          ]
        },
        {
          id: 4,
          name: 'Dra. Ana Costa',
          initials: 'AC',
          position: 'Diretora de RH',
          department: 'Recursos Humanos',
          photoUrl: 'https://randomuser.me/api/portraits/women/12.jpg',
          level: 1,
          parentId: 1,
          memberCount: 6,
          expanded: true,
          children: [
            { id: 11, name: 'Joana Pereira', initials: 'JP', position: 'Especialista RH', department: 'RH', photoUrl: 'https://randomuser.me/api/portraits/women/18.jpg', level: 2, parentId: 4, children: [], memberCount: 0 },
            { id: 12, name: 'Paulo Neves', initials: 'PN', position: 'Técnico de RH', department: 'RH', level: 2, parentId: 4, children: [], memberCount: 0 }
          ]
        },
        {
          id: 20,
          name: 'Dr. Miguel Rocha',
          initials: 'MR',
          position: 'Diretor Comercial',
          department: 'Comercial',
          photoUrl: 'https://randomuser.me/api/portraits/men/28.jpg',
          level: 1,
          parentId: 1,
          memberCount: 15,
          expanded: false,
          children: []
        },
        {
          id: 21,
          name: 'Dra. Rita Ferreira',
          initials: 'RF',
          position: 'Diretora de Operações',
          department: 'Operações',
          photoUrl: 'https://randomuser.me/api/portraits/women/35.jpg',
          level: 1,
          parentId: 1,
          memberCount: 22,
          expanded: false,
          children: []
        },
        {
          id: 22,
          name: 'Dr.ª Luísa Cardoso',
          initials: 'LC',
          position: 'Diretora Jurídica',
          department: 'Jurídico',
          photoUrl: 'https://randomuser.me/api/portraits/women/52.jpg',
          level: 1,
          parentId: 1,
          memberCount: 4,
          expanded: false,
          children: []
        }
      ]
    };
    return of(data).pipe(delay(400));
  }

  getDepartmentsSummary(): Observable<DepartmentSummary[]> {
    const data: DepartmentSummary[] = [
      { name: 'Tecnologia de Informação', headcount: 12, manager: 'Eng.ª Maria Silva',     color: '#0b3ba3', icon: 'fa-laptop-code' },
      { name: 'Financeiro',                headcount: 8,  manager: 'Eng.º António Neves',  color: '#16a34a', icon: 'fa-money-bill-wave' },
      { name: 'Recursos Humanos',          headcount: 6,  manager: 'Dra. Ana Costa',       color: '#db2777', icon: 'fa-user-tie' },
      { name: 'Comercial',                 headcount: 15, manager: 'Dr. Miguel Rocha',     color: '#ea580c', icon: 'fa-chart-line' },
      { name: 'Operações',                 headcount: 22, manager: 'Dra. Rita Ferreira',   color: '#7c3aed', icon: 'fa-cogs' },
      { name: 'Instalações',               headcount: 5,  manager: 'Tiago Marques',        color: '#0891b2', icon: 'fa-building' },
      { name: 'Jurídico',                  headcount: 4,  manager: 'Dr.ª Luísa Cardoso',   color: '#dc2626', icon: 'fa-gavel' }
    ];
    return of(data).pipe(delay(300));
  }

  toggleFavorite(contactId: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Favorito atualizado.' }).pipe(delay(200));
  }
}