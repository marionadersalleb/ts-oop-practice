// Shared by Task 2 and Task 3, so the number format lives in ONE place.

// formatMoney(10000)        -> "10,000"
// formatMoney(85.5)         -> "85.5"
// formatMoney(27000, 2)     -> "27,000.00"
export function formatMoney(amount: number, fixedDecimals?: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: fixedDecimals ?? 0,
    maximumFractionDigits: fixedDecimals ?? 2,
  });
}
