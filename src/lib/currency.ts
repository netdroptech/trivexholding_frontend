import { useAuth } from '@/context/AuthContext'

// Keep in step with meta-backend/src/lib/currency.ts.
// Each client has one fixed currency, set by an admin. Amounts are not converted.
export const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$', EUR: '€', GBP: '£', NGN: '₦', JPY: '¥', CAD: 'C$', AUD: 'A$',
  CHF: 'CHF ', CNY: 'CN¥', ZAR: 'R', AED: 'AED ', GHS: 'GH₵', KES: 'KSh ', INR: '₹',
}

export const CURRENCY_NAMES: Record<string, string> = {
  USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound', NGN: 'Nigerian Naira', JPY: 'Japanese Yen',
  CAD: 'Canadian Dollar', AUD: 'Australian Dollar', CHF: 'Swiss Franc', CNY: 'Chinese Yuan',
  ZAR: 'South African Rand', AED: 'UAE Dirham', GHS: 'Ghanaian Cedi', KES: 'Kenyan Shilling', INR: 'Indian Rupee',
}

export function currencySymbol(code?: string | null) {
  return CURRENCY_SYMBOLS[code ?? 'USD'] ?? '$'
}

/** The signed-in client's currency. */
export function useCurrency() {
  const code = useAuth().user?.currency ?? 'USD'
  return { code, sym: currencySymbol(code) }
}
