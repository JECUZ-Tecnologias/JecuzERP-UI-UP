export function extractContent<T>(response: any): T[] {
  if (!response) return [];

  // Se já é um array, retorna diretamente
  if (Array.isArray(response)) return response;

  // Se tem a propriedade 'content', extrai
  if (response && typeof response === 'object' && 'content' in response) {
    const content = response.content;
    return Array.isArray(content) ? content : [];
  }

  // Se tem a propriedade 'data', extrai (para outros formatos)
  if (response && typeof response === 'object' && 'data' in response) {
    const data = response.data;
    return Array.isArray(data) ? data : [];
  }

  console.warn('Formato de resposta não reconhecido:', response);
  return [];
}
