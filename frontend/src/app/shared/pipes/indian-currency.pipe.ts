import { Pipe, PipeTransform } from '@angular/core';
import { CurrencyService } from '../../core/services/currency.service';

@Pipe({
  name: 'indianCurrency'
})
export class IndianCurrencyPipe implements PipeTransform {
  
  constructor(private currencyService: CurrencyService) {}
  
  transform(
    value: number | null | undefined, 
    format: 'short' | 'detailed' | 'rent' = 'short',
    showSymbol: boolean = true
  ): string {
    if (value === null || value === undefined) {
      return showSymbol ? '₹0' : '0';
    }
    
    switch (format) {
      case 'detailed':
        return this.currencyService.formatDetailed(value, showSymbol);
      case 'rent':
        return this.currencyService.formatRent(value);
      case 'short':
      default:
        return this.currencyService.formatAmount(value, showSymbol);
    }
  }
}