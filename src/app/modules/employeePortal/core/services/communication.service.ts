import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import {
  Announcement, NewsArticle, CompanyEvent, ClassifiedAd, CommunicationSummary
} from '../models/communication.model';

@Injectable({ providedIn: 'root' })
export class CommunicationService {

  private announcements$ = new BehaviorSubject<Announcement[]>([]);

  constructor() {
    this.announcements$.next([
      { id: 1, title: 'Manutenção programada dos sistemas', content: 'Informamos que no próximo sábado, entre as 22h00 e as 23h30, os sistemas estarão indisponíveis para manutenção programada. Pedimos desculpa pelos transtornos.', category: 'it', priority: 'high', publishedAt: new Date('2026-09-28T18:45:00'), author: 'TI — Suporte', authorRole: 'Departamento de TI', isRead: false, isPinned: true },
      { id: 2, title: 'Atualização de dados pessoais obrigatória', content: 'Todos os colaboradores devem atualizar os seus dados pessoais e contactos até 31/10/2026. Aceda ao Portal do Colaborador → Perfil → Editar.', category: 'hr', priority: 'urgent', publishedAt: new Date('2026-09-27T10:15:00'), expiresAt: new Date('2026-10-31'), author: 'RH — Ana Costa', authorRole: 'Recursos Humanos', isRead: false, isPinned: true },
      { id: 3, title: 'Novo plano de benefícios 2027', content: 'O novo plano de benefícios entra em vigor a 01/01/2027. Consulte a proposta completa no portal.', category: 'hr', priority: 'normal', publishedAt: new Date('2026-09-25T14:30:00'), author: 'RH — Ana Costa', authorRole: 'Recursos Humanos', isRead: false, attachments: ['plano-beneficios-2027.pdf'] },
      { id: 4, title: 'Lembrete: entrega de relatórios mensais', content: 'Recordamos que os relatórios mensais de atividade devem ser submetidos até ao dia 5 de cada mês.', category: 'general', priority: 'normal', publishedAt: new Date('2026-09-22T09:00:00'), author: 'Direção', authorRole: 'Direção Geral', isRead: true },
      { id: 5, title: 'Novo sistema de gestão documental', content: 'A partir de outubro, entra em funcionamento o novo sistema de gestão documental. Formação obrigatória em breve.', category: 'it', priority: 'high', publishedAt: new Date('2026-09-20T11:00:00'), author: 'TI — Suporte', authorRole: 'Departamento de TI', isRead: false },
      { id: 6, title: 'Fecho de contas trimestral', content: 'O departamento financeiro informa que o fecho de contas do 3º trimestre ocorre a 30/09. Todos os documentos devem ser entregues até 28/09.', category: 'finance', priority: 'normal', publishedAt: new Date('2026-09-15T16:20:00'), author: 'Financeiro', authorRole: 'Departamento Financeiro', isRead: true },
      { id: 7, title: 'Formação de segurança da informação', content: 'Formação obrigatória sobre segurança da informação nos dias 15 e 16 de outubro. Inscrições abertas.', category: 'it', priority: 'high', publishedAt: new Date('2026-09-12T08:00:00'), author: 'Compliance', authorRole: 'Compliance', isRead: true },
      { id: 8, title: 'Alteração de horário de expediente', content: 'Durante o mês de outubro, o horário de expediente da receção será das 08h00 às 17h00.', category: 'general', priority: 'low', publishedAt: new Date('2026-09-10T12:00:00'), author: 'Facilities', authorRole: 'Instalações', isRead: true }
    ]);
  }

  // ============ RESUMO ============
  getSummary(): Observable<CommunicationSummary> {
    const data: CommunicationSummary = {
      unreadAnnouncements: 4,
      unreadNews: 3,
      upcomingEvents: 5,
      activeAds: 8,
      totalPublished: 32
    };
    return of(data).pipe(delay(300));
  }

  // ============ COMUNICADOS ============
  getAnnouncements(): Observable<Announcement[]> { return this.announcements$.asObservable(); }

  markAnnouncementAsRead(id: number): void {
    const list = this.announcements$.value.map(a => a.id === id ? { ...a, isRead: true } : a);
    this.announcements$.next(list);
  }

  markAllAnnouncementsAsRead(): void {
    const list = this.announcements$.value.map(a => ({ ...a, isRead: true }));
    this.announcements$.next(list);
  }

  // ============ NOTÍCIAS ============
  getNews(): Observable<NewsArticle[]> {
    const data: NewsArticle[] = [
      {
        id: 1, title: 'Jecuz celebra 10 anos de atividade em Angola',
        excerpt: 'Uma década de crescimento, inovação e compromisso com o mercado angolano.',
        content: 'A Jecuz Tecnologias celebra este mês 10 anos de atividade em Angola. Desde a sua fundação em 2016, a empresa cresceu de 5 para mais de 120 colaboradores, expandindo a sua atuação para múltiplos setores: banca, telecomunicações, energia e serviços públicos...',
        category: 'company', imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
        publishedAt: new Date('2026-09-25T10:00:00'), author: 'Comunicação', authorRole: 'Marketing',
        readTime: 5, views: 342, likes: 87, tags: ['aniversário', 'empresa', 'celebração']
      },
      {
        id: 2, title: 'Equipa de TI vence prémio de inovação',
        excerpt: 'Projeto de automação de processos bancários distinguido em concurso nacional.',
        content: 'A equipa de Tecnologia de Informação da Jecuz venceu o prémio "Inovação Digital Angola 2026" com o projeto de automação inteligente de processos bancários...',
        category: 'achievement', imageUrl: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&q=80',
        publishedAt: new Date('2026-09-20T15:30:00'), author: 'Comunicação', authorRole: 'Marketing',
        readTime: 4, views: 528, likes: 142, tags: ['prémio', 'TI', 'inovação']
      },
      {
        id: 3, title: 'Novo escritório em Benguela abre portas',
        excerpt: 'Expansão geográfica reforça a presença nacional e proximidade aos clientes.',
        content: 'A Jecuz inaugurou o seu novo escritório em Benguela, o terceiro do país. O espaço acolhe 20 colaboradores e pretende reforçar o apoio às operações no sul do país...',
        category: 'company', imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        publishedAt: new Date('2026-09-15T11:00:00'), author: 'Comunicação', authorRole: 'Marketing',
        readTime: 3, views: 285, likes: 76, tags: ['expansão', 'escritório']
      },
      {
        id: 4, title: 'Programa de voluntariado corporativo arranca',
        excerpt: 'Colaboradores dedicam tempo a projetos sociais em comunidades locais.',
        content: 'O programa de voluntariado corporativo da Jecuz arranca este mês com 3 projetos em Luanda. Colaboradores podem inscrever-se em iniciativas de educação, saúde e ambiente...',
        category: 'culture', imageUrl: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80',
        publishedAt: new Date('2026-09-10T09:00:00'), author: 'RH', authorRole: 'Recursos Humanos',
        readTime: 4, views: 196, likes: 64, tags: ['voluntariado', 'social']
      },
      {
        id: 5, title: 'Confraternização de fim de ano marcada',
        excerpt: 'Evento de celebração decorrerá a 15 de dezembro em Luanda.',
        content: 'A confraternização de fim de ano da Jecuz está marcada para 15 de dezembro, no Hotel Presidente, a partir das 19h00. Contamos com a presença de todos os colaboradores e respetivas famílias...',
        category: 'social', imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
        publishedAt: new Date('2026-09-05T14:00:00'), author: 'RH', authorRole: 'Recursos Humanos',
        readTime: 2, views: 412, likes: 118, tags: ['evento', 'celebração']
      },
      {
        id: 6, title: 'Nova parceria estratégica com Microsoft',
        excerpt: 'Acordo reforça competências em cloud e inteligência artificial.',
        content: 'A Jecuz firmou uma nova parceria estratégica com a Microsoft para reforçar competências em cloud e soluções de IA, permitindo certificações gratuitas para todos os colaboradores...',
        category: 'company', imageUrl: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=800&q=80',
        publishedAt: new Date('2026-09-01T08:30:00'), author: 'Comunicação', authorRole: 'Marketing',
        readTime: 5, views: 623, likes: 187, tags: ['parceria', 'Microsoft', 'cloud']
      }
    ];
    return of(data).pipe(delay(300));
  }

  likeArticle(id: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Gosto registado.' }).pipe(delay(200));
  }

  // ============ EVENTOS ============
  getEvents(): Observable<CompanyEvent[]> {
    const data: CompanyEvent[] = [
      { id: 1, title: 'Reunião Geral Trimestral', description: 'Apresentação dos resultados do 3º trimestre e objetivos para o último trimestre do ano.', type: 'meeting', status: 'upcoming', startDate: new Date('2026-10-15T14:00:00'), endDate: new Date('2026-10-15T16:00:00'), location: 'Auditório Principal', organizer: 'Direção Geral', attendeesCount: 85, maxAttendees: 100, isRegistered: true, requiresRegistration: true, imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80' },
      { id: 2, title: 'Formação: Segurança da Informação', description: 'Formação obrigatória sobre boas práticas de segurança digital.', type: 'training', status: 'upcoming', startDate: new Date('2026-10-15T09:00:00'), endDate: new Date('2026-10-16T17:00:00'), location: 'Sala de Formação 2', organizer: 'Compliance', attendeesCount: 42, maxAttendees: 50, isRegistered: false, requiresRegistration: true, imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80' },
      { id: 3, title: 'Workshop: Liderança Ágil', description: 'Workshop prático sobre metodologias ágeis e liderança de equipas.', type: 'workshop', status: 'upcoming', startDate: new Date('2026-10-22T14:00:00'), endDate: new Date('2026-10-22T18:00:00'), location: 'Sala Executiva', organizer: 'RH', attendeesCount: 18, maxAttendees: 20, isRegistered: false, requiresRegistration: true, imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
      { id: 4, title: 'Conferência Anual Jecuz Tech', description: 'Conferência anual da empresa com oradores externos e apresentação de projetos.', type: 'conference', status: 'upcoming', startDate: new Date('2026-11-10T09:00:00'), endDate: new Date('2026-11-10T18:00:00'), location: 'Hotel Presidente', organizer: 'Comunicação', attendeesCount: 120, maxAttendees: 150, isRegistered: false, requiresRegistration: true, imageUrl: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80' },
      { id: 5, title: 'Confraternização de Fim de Ano', description: 'Jantar de confraternização com colaboradores e famílias.', type: 'celebration', status: 'upcoming', startDate: new Date('2026-12-15T19:00:00'), endDate: new Date('2026-12-15T23:00:00'), location: 'Hotel Presidente', organizer: 'RH', attendeesCount: 95, maxAttendees: 150, isRegistered: false, requiresRegistration: true, imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80' },
      { id: 6, title: 'Reunião Geral 2º Trimestre', description: 'Apresentação dos resultados do 2º trimestre.', type: 'meeting', status: 'past', startDate: new Date('2026-07-15T14:00:00'), endDate: new Date('2026-07-15T16:00:00'), location: 'Auditório Principal', organizer: 'Direção Geral', attendeesCount: 92, maxAttendees: 100, isRegistered: true, requiresRegistration: true },
      { id: 7, title: 'Team Building — Praia do Mussulo', description: 'Atividade de team building para toda a empresa.', type: 'other', status: 'past', startDate: new Date('2026-06-20T09:00:00'), endDate: new Date('2026-06-20T18:00:00'), location: 'Praia do Mussulo', organizer: 'RH', attendeesCount: 78, maxAttendees: 100, isRegistered: true, requiresRegistration: true, imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80' }
    ];
    return of(data).pipe(delay(300));
  }

  registerForEvent(id: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Inscrição confirmada!' }).pipe(delay(500));
  }

  unregisterFromEvent(id: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Inscrição cancelada.' }).pipe(delay(400));
  }

  // ============ ANÚNCIOS ============
  getAds(): Observable<ClassifiedAd[]> {
    const data: ClassifiedAd[] = [
      { id: 1, title: 'Arrenda-se apartamento T3 no Talatona', description: 'Apartamento T3 mobilado, 120m², com piscina e ginásio no condomínio. Próximo do Belas Shopping.', category: 'real-estate', price: '350.000 Kz/mês', location: 'Talatona, Luanda', postedBy: 'Ana Rodrigues', postedByInitials: 'AR', postedAt: new Date('2026-09-27T10:00:00'), expiresAt: new Date('2026-10-27'), contactEmail: 'ana.rodrigues@jecuz.com', contactPhone: '+244 923 333 444', imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80', isActive: true },
      { id: 2, title: 'Vende-se Toyota Corolla 2019', description: 'Toyota Corolla 2019, 45.000 km, revisões em dia, único dono. Excelente estado.', category: 'car', price: '8.500.000 Kz', location: 'Luanda', postedBy: 'Pedro Costa', postedByInitials: 'PC', postedAt: new Date('2026-09-26T14:30:00'), expiresAt: new Date('2026-10-26'), contactEmail: 'pedro.costa@jecuz.com', contactPhone: '+244 923 222 333', imageUrl: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80', isActive: true },
      { id: 3, title: 'Aulas de música (piano e guitarra)', description: 'Professor com 15 anos de experiência. Aulas em casa ou online. Primeira aula gratuita.', category: 'service', price: '15.000 Kz/hora', location: 'Luanda', postedBy: 'João Ferreira', postedByInitials: 'JF', postedAt: new Date('2026-09-25T09:15:00'), expiresAt: new Date('2026-11-25'), contactEmail: 'joao.ferreira@jecuz.com', contactPhone: '+244 923 456 789', imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80', isActive: true },
      { id: 4, title: 'Ofereço serviços de contabilidade', description: 'Contabilista certificada. Serviços a particulares e pequenas empresas. Preços competitivos.', category: 'service', location: 'Luanda', postedBy: 'Sandra Lopes', postedByInitials: 'SL', postedAt: new Date('2026-09-24T16:00:00'), expiresAt: new Date('2026-10-24'), contactEmail: 'sandra.lopes@jecuz.com', contactPhone: '+244 923 888 999', isActive: true },
      { id: 5, title: 'Vende-se iPhone 14 Pro 256GB', description: 'iPhone 14 Pro 256GB, cor preto, 1 ano de uso, com caixa e carregador. Sem riscos.', category: 'product', price: '1.100.000 Kz', location: 'Luanda', postedBy: 'Beatriz Santos', postedByInitials: 'BS', postedAt: new Date('2026-09-23T11:45:00'), expiresAt: new Date('2026-10-23'), contactEmail: 'beatriz.santos@jecuz.com', contactPhone: '+244 923 777 888', imageUrl: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=800&q=80', isActive: true },
      { id: 6, title: 'Procura-se quarto para arrendar em Talatona', description: 'Colaborador procura quarto individual em casa partilhada, zona Talatona. Preferência com contrato.', category: 'real-estate', price: '150.000 Kz/mês', location: 'Talatona, Luanda', postedBy: 'Rui Almeida', postedByInitials: 'RA', postedAt: new Date('2026-09-22T20:00:00'), expiresAt: new Date('2026-10-22'), contactEmail: 'rui.almeida@jecuz.com', isActive: true },
      { id: 7, title: 'Mudanças e transporte de mobiliário', description: 'Serviço de mudanças profissionais com equipa experiente. Camião próprio. Orçamento gratuito.', category: 'service', price: 'Orçamento', location: 'Luanda e arredores', postedBy: 'Carlos Mendes', postedByInitials: 'CM', postedAt: new Date('2026-09-20T10:30:00'), expiresAt: new Date('2026-11-20'), contactEmail: 'carlos.mendes@jecuz.com', contactPhone: '+244 923 444 555', isActive: true },
      { id: 8, title: 'Oferece-se explicações de matemática', description: 'Professor do ensino secundário. Aulas para alunos do 7º ao 12º ano.', category: 'service', price: '8.000 Kz/hora', location: 'Luanda', postedBy: 'Sofia Nunes', postedByInitials: 'SN', postedAt: new Date('2026-09-18T15:00:00'), expiresAt: new Date('2026-10-18'), contactEmail: 'sofia.nunes@jecuz.com', isActive: true }
    ];
    return of(data).pipe(delay(300));
  }
}