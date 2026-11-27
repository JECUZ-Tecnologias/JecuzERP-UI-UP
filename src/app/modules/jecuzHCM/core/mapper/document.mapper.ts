import { CreateDocumentDto } from '@core/dto/document/create-document.dto';
import { UpdateDocumentDto } from '@core/dto/document/update-document.dto';
import { MapperUtil } from '@core/shared/utils/mapper.util';

export class DocumentMapper {
  static toCreateDto(form: any): CreateDocumentDto {
    const rawData = form.documentData || '';
    const cleanBase64 = rawData.includes(',') ? rawData.split(',')[1] : rawData;

    // FUNÇÃO AUXILIAR - RETORNA SEMPRE STRING OU NULL (SE PERMITIDO)
    const toIsoDate = (value: any): string | null => {
      if (!value) return null;
      const date = new Date(value);
      if (isNaN(date.getTime())) return null;
      return date.toISOString();
    };

    // FUNÇÃO AUXILIAR PARA STRING
    const toString = (value: any): string => {
      if (value === null || value === undefined) return '';
      return String(value);
    };

    console.log('🔍 Mapeando documento:', {
      documentTypeId: MapperUtil.toNumber(form.document_type),
      documentNumber: MapperUtil.toString(form.documentNumber),
      documentIssueDate: toIsoDate(form.documentIssueDate),
      documentExpireDate: toIsoDate(form.documentExpireDate),
      hasDocumentData: !!cleanBase64,
    });

    return {
      companyId: 1,
      documentTypeId: MapperUtil.toNumber(form.document_type),
      documentNumber: toString(form.documentNumber),
      documentIssuance: toString(form.documentIssuance),
      documentIssueDate: toIsoDate(form.documentIssueDate),
      documentExpireDate: toIsoDate(form.documentExpireDate),
      documentSignature: toString(form.documentSignature),
      documentPlaceIssuance: toString(form.documentPlaceIssuance),
      documentFormat: toString(form.documentFormat),
      documentSize: toString(form.documentSize),
      documentData: cleanBase64 || '',
      uuid: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isDeleted: false,
    };
  }

  static toUpdateDto(form: any): UpdateDocumentDto {
    const rawData = form.documentData || '';
    const cleanBase64 = rawData.includes(',') ? rawData.split(',')[1] : rawData;

    const toIsoDate = (value: any): string | null => {
      if (!value) return null;
      const date = new Date(value);
      if (isNaN(date.getTime())) return null;
      return date.toISOString();
    };

    const toString = (value: any): string => {
      if (value === null || value === undefined) return '';
      return String(value);
    };

    return {
      documentTypeId: MapperUtil.toNumber(form.document_type),
      documentNumber: toString(form.documentNumber),
      documentIssuance: toString(form.documentIssuance),
      documentIssueDate: toIsoDate(form.documentIssueDate),
      documentExpireDate: toIsoDate(form.documentExpireDate),
      documentPlaceIssuance: toString(form.documentPlaceIssuance),
      documentData: cleanBase64 || undefined,
      updatedAt: new Date().toISOString(),
    };
  }
}
