import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiUtilsService {
  /**
   * Extrai o array de conteúdo da resposta da API
   * Estrutura esperada: { success: true, data: { content: [...] } }
   */
  extractData<T = any>(response: any): T[] {
    if (!response) return [];
    if (Array.isArray(response)) return response;

    // Estrutura principal da API
    if (response?.data?.content && Array.isArray(response.data.content)) {
      return response.data.content;
    }

    // Fallbacks para outras estruturas comuns
    if (response?.content && Array.isArray(response.content)) {
      return response.content;
    }

    if (response?.data && Array.isArray(response.data)) {
      return response.data;
    }

    console.warn('Estrutura de resposta não reconhecida:', response);
    return [];
  }

  /**
   * Extrai metadados da resposta da API (paginação, etc.)
   */
  extractMetadata(response: any): any {
    if (!response) return null;
    if (response?.data) {
      return {
        totalElements: response.data.totalElements,
        totalPages: response.data.totalPages,
        currentPage: response.data.number,
        pageSize: response.data.size,
        first: response.data.first,
        last: response.data.last,
        empty: response.data.empty,
      };
    }
    return null;
  }

  /**
   * Verifica se a resposta da API foi bem sucedida
   */
  isSuccess(response: any): boolean {
    return response?.success === true;
  }

  /**
   * Extrai mensagens de erro da resposta
   */
  extractErrors(response: any): string[] {
    if (!response) return [];

    const errors: string[] = [];

    if (response.messages && Array.isArray(response.messages)) {
      response.messages.forEach((msg: any) => {
        if (msg.type !== 'SUCCESS' && msg.text) {
          errors.push(msg.text);
        }
      });
    }

    if (response.validationErrors && Array.isArray(response.validationErrors)) {
      response.validationErrors.forEach((err: any) => {
        if (err.message) {
          errors.push(err.message);
        }
      });
    }

    return errors;
  }
}
