import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { DocumentItem, Declaration, Certificate, DocumentsSummary } from '../models/document.model';

@Injectable({ providedIn: 'root' })
export class DocumentService {

  constructor() { }

  // ============ RESUMO ============
  getSummary(): Observable<DocumentsSummary> {
    const data: DocumentsSummary = {
      totalDocuments: 18,
      newDocuments: 3,
      pendingSignature: 2,
      expiringSoon: 1,
      availableDeclarations: 5,
      validCertificates: 6
    };
    return of(data).pipe(delay(300));
  }

  // ============ MEUS DOCUMENTOS ============
  getMyDocuments(): Observable<DocumentItem[]> {
    const data: DocumentItem[] = [
      { id: 1, name: 'Contrato de Trabalho', description: 'Contrato sem termo assinado na admissão', category: 'contract', status: 'available', format: 'pdf', size: 485000, uploadedAt: new Date('2019-03-01'), issuedAt: new Date('2019-03-01'), uploadedBy: 'RH', version: '1.0', signed: true, requiresSignature: true },
      { id: 2, name: 'Adenda ao Contrato — Promoção 2023', description: 'Adenda referente à promoção a Analista Sénior', category: 'contract', status: 'available', format: 'pdf', size: 220000, uploadedAt: new Date('2023-01-15'), issuedAt: new Date('2023-01-15'), uploadedBy: 'RH', version: '1.0', signed: true, requiresSignature: true },
      { id: 3, name: 'Bilhete de Identidade', description: 'Cópia digitalizada do BI', category: 'personal', status: 'available', format: 'pdf', size: 850000, uploadedAt: new Date('2024-06-15'), expiresAt: new Date('2028-06-15'), uploadedBy: 'João Ferreira', version: '2.0' },
      { id: 4, name: 'Passaporte', description: 'Cópia digitalizada do passaporte', category: 'personal', status: 'available', format: 'pdf', size: 760000, uploadedAt: new Date('2024-08-01'), expiresAt: new Date('2030-09-01'), uploadedBy: 'João Ferreira', version: '1.0' },
      { id: 5, name: 'NIF', description: 'Número de Identificação Fiscal', category: 'personal', status: 'available', format: 'pdf', size: 195000, uploadedAt: new Date('2019-03-01'), uploadedBy: 'RH', version: '1.0' },
      { id: 6, name: 'Recibo de Vencimento — Setembro 2026', description: 'Recibo do mês de setembro', category: 'payslip', status: 'available', format: 'pdf', size: 145000, uploadedAt: new Date('2026-09-25'), issuedAt: new Date('2026-09-25'), uploadedBy: 'Financeiro', version: '1.0', isNew: true },
      { id: 7, name: 'Certificado de Formação — Angular Avançado', description: 'Certificado de conclusão da formação Angular Avançado', category: 'certificate', status: 'available', format: 'pdf', size: 320000, uploadedAt: new Date('2026-09-20'), issuedAt: new Date('2026-09-18'), uploadedBy: 'Jecuz Academy', version: '1.0', isNew: true },
      { id: 8, name: 'Política de Segurança da Informação', description: 'Política corporativa de segurança', category: 'policy', status: 'available', format: 'pdf', size: 1250000, uploadedAt: new Date('2026-09-01'), issuedAt: new Date('2026-09-01'), uploadedBy: 'Compliance', version: '3.0', isNew: true, requiresSignature: true, signed: false },
      { id: 9, name: 'Regulamento Interno 2026', description: 'Regulamento interno da empresa', category: 'regulation', status: 'available', format: 'pdf', size: 2100000, uploadedAt: new Date('2026-01-15'), issuedAt: new Date('2026-01-15'), uploadedBy: 'RH', version: '2.1', requiresSignature: true, signed: false },
      { id: 10, name: 'Declaração de Rendimentos 2025', description: 'Declaração anual para efeitos de IRS', category: 'declaration', status: 'available', format: 'pdf', size: 185000, uploadedAt: new Date('2026-03-15'), issuedAt: new Date('2026-03-15'), uploadedBy: 'RH', version: '1.0' },
      { id: 11, name: 'Certificado Médico — 2026', description: 'Certificado de aptidão médica anual', category: 'certificate', status: 'available', format: 'pdf', size: 240000, uploadedAt: new Date('2026-02-10'), issuedAt: new Date('2026-02-10'), expiresAt: new Date('2027-02-10'), uploadedBy: 'Clínica Ocupacional', version: '1.0' },
      { id: 12, name: 'Recibo de Vencimento — Agosto 2026', description: 'Recibo do mês de agosto', category: 'payslip', status: 'available', format: 'pdf', size: 145000, uploadedAt: new Date('2026-08-25'), issuedAt: new Date('2026-08-25'), uploadedBy: 'Financeiro', version: '1.0' },
      { id: 13, name: 'Declaração de Vínculo Laboral', description: 'Declaração emitida em julho', category: 'declaration', status: 'available', format: 'pdf', size: 165000, uploadedAt: new Date('2026-07-05'), issuedAt: new Date('2026-07-05'), uploadedBy: 'RH', version: '1.0' },
      { id: 14, name: 'Certificado de Formação — Liderança', description: 'Certificado de conclusão', category: 'certificate', status: 'available', format: 'pdf', size: 290000, uploadedAt: new Date('2026-07-15'), issuedAt: new Date('2026-07-15'), uploadedBy: 'Jecuz Academy', version: '1.0' },
      { id: 15, name: 'Atestado Médico — Consulta', description: 'Atestado de consulta médica', category: 'personal', status: 'archived', format: 'pdf', size: 105000, uploadedAt: new Date('2026-05-15'), issuedAt: new Date('2026-05-15'), uploadedBy: 'João Ferreira', version: '1.0' }
    ];
    return of(data).pipe(delay(300));
  }

  getDocumentsByCategory(cat: string): Observable<DocumentItem[]> {
    return of([]).pipe(delay(100));
  }

  downloadDocument(id: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Download iniciado.' }).pipe(delay(400));
  }

  signDocument(id: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Documento assinado digitalmente.' }).pipe(delay(600));
  }

  // ============ DECLARAÇÕES ============
  getDeclarations(): Observable<Declaration[]> {
    const data: Declaration[] = [
      { id: 1, type: 'employment', title: 'Declaração de Vínculo Laboral', description: 'Comprova o vínculo laboral com a empresa', purpose: 'Para apresentação a bancos, entidades públicas ou privadas', status: 'available', isDownloadable: true, estimatedDays: 2 },
      { id: 2, type: 'income', title: 'Declaração de Rendimentos', description: 'Declaração anual de rendimentos auferidos', purpose: 'Para efeitos de IRS e comprovação de rendimentos', status: 'available', isDownloadable: true, estimatedDays: 3 },
      { id: 3, type: 'salary', title: 'Declaração de Remuneração', description: 'Comprova a remuneração atual e categoria', purpose: 'Para pedidos de crédito habitação ou automóvel', status: 'available', isDownloadable: true, estimatedDays: 2 },
      { id: 4, type: 'social-security', title: 'Declaração para Segurança Social', description: 'Comprova descontos para a Segurança Social', purpose: 'Para comprovação de contribuições', status: 'available', isDownloadable: true, estimatedDays: 3 },
      { id: 5, type: 'no-debt', title: 'Declaração de Não Dívida', description: 'Comprova inexistência de dívidas à empresa', purpose: 'Para candidaturas a novos empregos ou créditos', status: 'available', isDownloadable: true, estimatedDays: 1 },
      { id: 6, type: 'employment', title: 'Declaração de Vínculo Laboral', description: 'Emitida a 05/07/2026', purpose: 'Apresentação bancária', status: 'issued', requestedAt: new Date('2026-07-01'), issuedAt: new Date('2026-07-05'), validUntil: new Date('2026-10-05'), reference: 'DEC-2026-00124', isDownloadable: true, estimatedDays: 2 },
      { id: 7, type: 'income', title: 'Declaração de Rendimentos 2025', description: 'Emitida a 15/03/2026', purpose: 'Entrega de IRS', status: 'issued', requestedAt: new Date('2026-03-10'), issuedAt: new Date('2026-03-15'), validUntil: new Date('2027-03-15'), reference: 'DEC-2026-00089', isDownloadable: true, estimatedDays: 3 },
      { id: 8, type: 'income', title: 'Declaração de Rendimentos 2024', description: 'Emitida a 12/03/2025', purpose: 'Entrega de IRS', status: 'expired', requestedAt: new Date('2025-03-08'), issuedAt: new Date('2025-03-12'), validUntil: new Date('2026-03-12'), reference: 'DEC-2025-00075', isDownloadable: true, estimatedDays: 3 },
      { id: 9, type: 'salary', title: 'Declaração de Remuneração', description: 'Solicitada a 25/09/2026 — em processamento', purpose: 'Crédito habitação', status: 'requested', requestedAt: new Date('2026-09-25'), isDownloadable: false, estimatedDays: 2 }
    ];
    return of(data).pipe(delay(300));
  }

  requestDeclaration(type: string, purpose: string): Observable<{ success: boolean; message: string; reference?: string }> {
    const ref = 'DEC-2026-' + String(Math.floor(Math.random() * 90000) + 10000);
    return of({ success: true, message: 'Declaração solicitada!', reference: ref }).pipe(delay(700));
  }

  // ============ CERTIFICADOS ============
  getCertificates(): Observable<Certificate[]> {
    const data: Certificate[] = [
      { id: 1, type: 'training', title: 'Angular Avançado', issuer: 'Jecuz Academy', issuedAt: new Date('2026-09-18'), expiresAt: new Date('2029-09-18'), credentialId: 'ANG-2026-00124', hours: 40, score: 92, category: 'training', status: 'valid', imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80' },
      { id: 2, type: 'training', title: 'Liderança de Equipas', issuer: 'Jecuz Academy', issuedAt: new Date('2026-07-15'), expiresAt: new Date('2029-07-15'), credentialId: 'LID-2026-00098', hours: 30, score: 85, category: 'training', status: 'valid', imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
      { id: 3, type: 'compliance', title: 'Segurança da Informação', issuer: 'Jecuz Academy', issuedAt: new Date('2026-09-15'), expiresAt: new Date('2027-09-15'), credentialId: 'SEG-2026-00234', hours: 20, score: 88, category: 'compliance', status: 'valid', imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80' },
      { id: 4, type: 'training', title: 'SQL para Análise de Dados', issuer: 'Data Academy', issuedAt: new Date('2026-05-20'), expiresAt: new Date('2029-05-20'), credentialId: 'SQL-2026-00076', hours: 25, score: 95, category: 'training', status: 'valid', imageUrl: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80' },
      { id: 5, type: 'language', title: 'Inglês Técnico — Nível B1', issuer: 'Cambridge Institute', issuedAt: new Date('2024-11-30'), expiresAt: new Date('2027-11-30'), credentialId: 'ENG-B1-2024-045', category: 'language', status: 'valid', imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80' },
      { id: 6, type: 'professional', title: 'Scrum Master Certificado', issuer: 'Agile Institute', issuedAt: new Date('2025-06-10'), expiresAt: new Date('2027-06-10'), credentialId: 'SM-2025-0124', category: 'professional', status: 'valid', imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
      { id: 7, type: 'training', title: 'Comunicação Assertiva', issuer: 'SoftSkills Co', issuedAt: new Date('2026-03-01'), expiresAt: new Date('2027-02-15'), credentialId: 'COM-2026-00045', hours: 15, score: 90, category: 'training', status: 'expiring', imageUrl: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=800&q=80' },
      { id: 8, type: 'compliance', title: 'GDPR — Proteção de Dados', issuer: 'Compliance Academy', issuedAt: new Date('2023-10-01'), expiresAt: new Date('2025-10-01'), credentialId: 'GDPR-2023-00112', hours: 12, score: 84, category: 'compliance', status: 'expired', imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80' },
      { id: 9, type: 'professional', title: 'Certificado de Aptidão Médica', issuer: 'Clínica Ocupacional', issuedAt: new Date('2026-02-10'), expiresAt: new Date('2027-02-10'), credentialId: 'MED-2026-00124', category: 'professional', status: 'valid', imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80' }
    ];
    return of(data).pipe(delay(300));
  }

  downloadCertificate(id: number): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Download do certificado iniciado.' }).pipe(delay(400));
  }
}