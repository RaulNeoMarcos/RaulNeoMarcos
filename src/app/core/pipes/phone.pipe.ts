import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phone',
  standalone: true
})
export class PhonePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';

    // Remove tudo que não é dígito
    let phone = value.toString().replace(/\D/g, '');

    // Formata conforme o tamanho
    if (phone.length === 10) {
      // Formato (XX) XXXX-XXXX
      return phone.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else if (phone.length === 11) {
      // Formato (XX) XXXXX-XXXX (com 9 dígitos)
      return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (phone.length === 8) {
      // Formato XXXX-XXXX
      return phone.replace(/(\d{4})(\d{4})/, '$1-$2');
    } else {
      // Retorna o valor original se não conseguir formatar
      return value;
    }
  }
}