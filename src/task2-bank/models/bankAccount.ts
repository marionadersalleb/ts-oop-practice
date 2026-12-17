import { formatMoney } from '../../shared/money';
import {
  AccountFrozenError,
  InsufficientFundsError,
  InvalidAmountError,
  InvalidPinError,
} from '../errors';

export class BankAccount {
  private static nextNumber = 1001;

  readonly accountNumber = `EG-${BankAccount.nextNumber++}`;
  protected balance: number;
  #pin: string;                         // real JS private: hidden even at runtime
  private transactions: string[] = [];
  private frozen = false;

  constructor(
    public owner: string,
    initialBalance: number,
    pin: string,
  ) {
    if (initialBalance < 0) throw new InvalidAmountError(initialBalance);
    this.balance = initialBalance;
    this.#pin = pin;
    this.log(`opened with ${formatMoney(initialBalance)} EGP`);
  }

  // Read-only view of the balance: outside code can READ it, never write it.
  get currentBalance(): number {
    return this.balance;
  }

  get history(): readonly string[] {
    return [...this.transactions];      // a copy: the real list stays private
  }

  get isFrozen(): boolean {
    return this.frozen;
  }

  // Overridden by subclasses to describe themselves (polymorphism).
  describe(): string {
    return `Account, ${formatMoney(this.balance)} EGP`;
  }

  verifyPin(pin: string): boolean {
    return pin === this.#pin;
  }

  freeze(): void {
    this.frozen = true;
    this.log('frozen');
  }

  deposit(amount: number): void {
    this.ensureValidAmount(amount);
    this.ensureNotFrozen();
    this.balance += amount;
    this.log(`deposit ${formatMoney(amount)} EGP`);
  }

  withdraw(amount: number, pin: string): void {
    this.withdrawWithin(amount, pin, this.balance);
  }

  // Used by Bank.transfer() to undo a withdrawal when the deposit side fails.
  rollbackWithdrawal(amount: number): void {
    this.balance += amount;
    this.log(`rollback ${formatMoney(amount)} EGP`);
  }

  // Shared withdraw logic. Subclasses only decide how much money is available,
  // so validation is written once (no duplication).
  protected withdrawWithin(amount: number, pin: string, available: number): void {
    this.ensureValidAmount(amount);
    this.ensureNotFrozen();
    if (!this.verifyPin(pin)) throw new InvalidPinError(this.accountNumber);
    if (amount > available) throw new InsufficientFundsError(amount, available);
    this.balance -= amount;
    this.log(`withdraw ${formatMoney(amount)} EGP`);
  }

  protected log(message: string): void {
    this.transactions.push(`${this.accountNumber}: ${message}`);
  }

  private ensureValidAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) throw new InvalidAmountError(amount);
  }

  private ensureNotFrozen(): void {
    if (this.frozen) throw new AccountFrozenError(this.accountNumber);
  }
}
