import { formatMoney } from '../../shared/money';

export class InvalidAmountError extends Error {
  constructor(readonly amount: number) {
    super(`amount must be greater than 0, got ${formatMoney(amount)}`);
    this.name = 'InvalidAmountError';
  }
}
