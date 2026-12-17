import { formatMoney } from '../../shared/money';
import { WithdrawalLimitError } from '../errors';
import { BankAccount } from './bankAccount';

export class SavingsAccount extends BankAccount {
  static readonly MAX_WITHDRAWALS_PER_MONTH = 3;

  private withdrawalsThisMonth = 0;

  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    private readonly interestRate: number,   // 0.12 = 12% per year
  ) {
    super(owner, initialBalance, pin);        // must come first
  }

  override describe(): string {
    return `Savings, ${formatMoney(this.balance)} EGP`;
  }

  // Adds one month of interest and returns how much was added.
  addMonthlyInterest(): number {
    const interest = (this.balance * this.interestRate) / 12;
    this.balance += interest;
    this.log(`interest ${formatMoney(interest)} EGP`);
    return interest;
  }

  // Month end: the withdrawal counter starts again.
  startNewMonth(): void {
    this.withdrawalsThisMonth = 0;
  }

  override withdraw(amount: number, pin: string): void {
    if (this.withdrawalsThisMonth >= SavingsAccount.MAX_WITHDRAWALS_PER_MONTH) {
      throw new WithdrawalLimitError(this.accountNumber, SavingsAccount.MAX_WITHDRAWALS_PER_MONTH);
    }
    super.withdraw(amount, pin);              // count it only if it succeeded
    this.withdrawalsThisMonth++;
  }

  override rollbackWithdrawal(amount: number): void {
    super.rollbackWithdrawal(amount);
    this.withdrawalsThisMonth--;              // an undone withdrawal does not count
  }
}
