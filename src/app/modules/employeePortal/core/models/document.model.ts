export type DocumentCategory = 'personal' | 'contract' | 'declaration' | 'certificate' | 'policy' | 'regulation' | 'payslip' | 'tax' | 'other';
export type DocumentStatus = 'available' | 'pending' | 'expired' | 'archived';
export type DocumentFormat = 'pdf' | 'jpg' | 'png' | 'docx';
export type DeclarationStatus = 'available' | 'requested' | 'issued' | 'expired';
export type CertificateStatus = 'valid' | 'expiring' | 'expired';
export type CertificateCategory = 'training' | 'professional' | 'academic' | 'language' | 'compliance';

export interface DocumentItem {
  id: number;
  name: string;
  description: string;
  category: DocumentCategory;
  status: DocumentStatus;
  format: DocumentFormat;
  size: number;
  uploadedAt: Date;
  issuedAt?: Date;
  expiresAt?: Date;
  uploadedBy: string;
  version: string;
  isNew?: boolean;
  requiresSignature?: boolean;
  signed?: boolean;
}

export interface Declaration {
  id: number;
  type: string;
  title: string;
  description: string;
  purpose: string;
  status: DeclarationStatus;
  requestedAt?: Date;
  issuedAt?: Date;
  validUntil?: Date;
  reference?: string;
  isDownloadable: boolean;
  estimatedDays: number;
}

export interface Certificate {
  id: number;
  type: string;
  title: string;
  issuer: string;
  issuedAt: Date;
  expiresAt?: Date;
  credentialId?: string;
  hours?: number;
  score?: number;
  category: CertificateCategory;
  status: CertificateStatus;
  imageUrl?: string;
}

export interface DocumentsSummary {
  totalDocuments: number;
  newDocuments: number;
  pendingSignature: number;
  expiringSoon: number;
  availableDeclarations: number;
  validCertificates: number;
}