import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private readonly CURRENCY_SYMBOL = '₹';
  private readonly CURRENCY_CODE = 'INR';
  
  constructor() {}

  formatAmount(amount: number, showSymbol: boolean = true): string {
    if (amount === null || amount === undefined) {
      return showSymbol ? '₹0' : '0';
    }
    
    const formatted = this.formatIndianNumber(amount);
    return showSymbol ? `₹${formatted}` : formatted;
  }

  formatIndianCurrency(amount: number): string {
    return this.formatAmount(amount, true);
  }

  formatIndianNumber(amount: number): string {
    const absAmount = Math.abs(amount);
    
    if (absAmount >= 10000000) { // 1 Crore
      const crores = (amount / 10000000).toFixed(2);
      return `${crores} Cr`;
    } else if (absAmount >= 100000) { // 1 Lakh
      const lakhs = (amount / 100000).toFixed(2);
      return `${lakhs} L`;
    } else if (absAmount >= 1000) { // 1 Thousand
      const thousands = (amount / 1000).toFixed(1);
      return `${thousands}K`;
    } else {
      return amount.toLocaleString('en-IN');
    }
  }

  formatDetailed(amount: number, showSymbol: boolean = true): string {
    if (amount === null || amount === undefined) {
      return showSymbol ? '₹0' : '0';
    }
    
    const formatted = amount.toLocaleString('en-IN');
    return showSymbol ? `₹${formatted}` : formatted;
  }

  formatRent(amount: number): string {
    return `${this.formatAmount(amount)}/month`;
  }

  formatPriceRange(min: number, max: number): string {
    return `${this.formatAmount(min)} - ${this.formatAmount(max)}`;
  }

  parseAmount(formattedAmount: string): number {
    let cleanAmount = formattedAmount.replace(/₹|,|\s/g, '');
    
    if (cleanAmount.includes('Cr')) {
      const value = parseFloat(cleanAmount.replace('Cr', ''));
      return value * 10000000;
    } else if (cleanAmount.includes('L')) {
      const value = parseFloat(cleanAmount.replace('L', ''));
      return value * 100000;
    } else if (cleanAmount.includes('K')) {
      const value = parseFloat(cleanAmount.replace('K', ''));
      return value * 1000;
    }
    
    return parseFloat(cleanAmount) || 0;
  }

  isValidAmount(amount: any): boolean {
    const num = typeof amount === 'string' ? this.parseAmount(amount) : amount;
    return !isNaN(num) && num >= 0;
  }

  getCurrencySymbol(): string {
    return this.CURRENCY_SYMBOL;
  }

  getCurrencyCode(): string {
    return this.CURRENCY_CODE;
  }
}