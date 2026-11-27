// core/shared/utils/mapper.util.ts

export class MapperUtil {
  static toNumber(value: unknown): number | null {
    if (
      value === null ||
      value === undefined ||
      value === '' ||
      value === 'null'
    ) {
      return null;
    }

    const num = Number(value);
    return isNaN(num) ? null : num;
  }

  static toString(value: unknown): string {
    return value?.toString().trim() ?? '';
  }

  static toIsoDate(value: unknown): string | null {
    if (!value) {
      return null;
    }

    // ✅ VALIDA SE A DATA É VÁLIDA
    const date = new Date(value as string);
    if (isNaN(date.getTime())) {
      console.warn('⚠️ Data inválida:', value);
      return null;
    }

    return date.toISOString(); // ✅ RETORNA ISO COM TIMEZONE
  }

  // ✅ MÉTODO PARA APENAS DATA (YYYY-MM-DD) - CASO PRECISE
  static toDateString(value: unknown): string | null {
    if (!value) return null;
    const date = new Date(value as string);
    if (isNaN(date.getTime())) return null;
    return date.toISOString().split('T')[0];
  }
}
