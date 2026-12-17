import { AccountNotFoundError } from '../errors';
import type { BankAccount } from './bankAccount';

export class Bank {
  private accounts: BankAccount[] = [];

  // Typed with the BASE class: Savings and Current both fit.
  openAccount(account: BankAccount): void {
    this.accounts.push(account);
  }

  freeze(accountNumber: string): void {
    this.find(accountNumber).freeze();
  }

  // Bonus: atomic. If the deposit fails, the withdrawal is rolled back,
  // so money is never lost half-way.
  transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
    const from = this.find(fromNo);
    const to = this.find(toNo);

    from.withdraw(amount, pin);
    try {
      to.deposit(amount);
    } catch (error) {
      from.rollbackWithdrawal(amount);
      throw error;                 // still report WHY the transfer failed
    }
  }

  // Sum of all balances (an overdrawn account counts as negative).
  getTotalDeposits(): number {
    return this.accounts.reduce((total, account) => total + account.currentBalance, 0);
  }

  private find(accountNumber: string): BankAccount {
    const account = this.accounts.find((a) => a.accountNumber === accountNumber);
    if (!account) throw new AccountNotFoundError(accountNumber);
    return account;
  }
}
