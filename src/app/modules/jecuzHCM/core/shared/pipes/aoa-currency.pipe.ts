import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'aoaCurrency',
  standalone: true // importante para standalone components
})
export class AoaCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined) return '';
    return `AOA ${value.toLocaleString('pt-AO', { minimumFractionDigits: 2 })}`;
  }
}
