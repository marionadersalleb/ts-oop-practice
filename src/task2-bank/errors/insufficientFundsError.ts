import { formatMoney } from '../../shared/money';

export class InsufficientFundsError extends Error {
  constructor(
    readonly needed: number,
    readonly available: number,
  ) {
    super(`needed ${formatMoney(needed)}, available ${formatMoney(available)}`);
    this.name = 'InsufficientFundsError';
  }
}
