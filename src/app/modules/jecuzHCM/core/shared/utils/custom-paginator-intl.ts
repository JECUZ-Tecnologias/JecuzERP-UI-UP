import { MatPaginatorIntl } from '@angular/material/paginator';

export function buildPtPaginatorIntl(): MatPaginatorIntl {
  const intl = new MatPaginatorIntl();

  intl.itemsPerPageLabel = 'Itens por página:';
  intl.nextPageLabel = 'Próxima';
  intl.previousPageLabel = 'Anterior';
  intl.firstPageLabel = 'Primeira';
  intl.lastPageLabel = 'Última';

  intl.getRangeLabel = (page: number, pageSize: number, length: number): string => {
    if (length === 0 || pageSize === 0) {
      return `0 de ${length}`;
    }
    const start = page * pageSize;
    const end = Math.min(start + pageSize, length);
    return `${start + 1} – ${end} de ${length}`;
  };

  return intl;
}
