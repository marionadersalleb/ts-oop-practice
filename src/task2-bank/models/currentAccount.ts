import { formatMoney } from '../../shared/money';
import { BankAccount } from './bankAccount';

export class CurrentAccount extends BankAccount {
  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    private readonly overdraftLimit = 5000,
  ) {
    super(owner, initialBalance, pin);
  }

  override describe(): string {
    return `Current, ${formatMoney(this.balance)} EGP, overdraft ${formatMoney(this.overdraftLimit)}`;
  }

  // The balance may go negative, down to -overdraftLimit.
  override withdraw(amount: number, pin: string): void {
    this.withdrawWithin(amount, pin, this.balance + this.overdraftLimit);
  }
}
