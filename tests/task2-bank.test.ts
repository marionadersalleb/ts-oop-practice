import { describe, expect, it } from 'vitest';
import {
  AccountFrozenError,
  InsufficientFundsError,
  InvalidAmountError,
  InvalidPinError,
  WithdrawalLimitError,
} from '../src/task2-bank/errors';
import { Bank } from '../src/task2-bank/models/bank';
import { CurrentAccount } from '../src/task2-bank/models/currentAccount';
import { SavingsAccount } from '../src/task2-bank/models/savingsAccount';

const PIN = '1111';

describe('BankAccount basics', () => {
  it('deposit and withdraw reject amounts <= 0', () => {
    const acc = new SavingsAccount('A', 1_000, PIN, 0.1);
    expect(() => acc.deposit(0)).toThrow(InvalidAmountError);
    expect(() => acc.withdraw(-5, PIN)).toThrow(InvalidAmountError);
  });

  it('withdraw checks the PIN and the balance', () => {
    const acc = new SavingsAccount('A', 1_000, PIN, 0.1);
    expect(() => acc.withdraw(100, '0000')).toThrow(InvalidPinError);
    expect(() => acc.withdraw(5_000, PIN)).toThrow(InsufficientFundsError);
    acc.withdraw(400, PIN);
    expect(acc.currentBalance).toBe(600);
  });

  it('account numbers are unique and start with EG-', () => {
    const a = new CurrentAccount('A', 0, PIN);
    const b = new CurrentAccount('B', 0, PIN);
    expect(a.accountNumber).toMatch(/^EG-\d+$/);
    expect(a.accountNumber).not.toBe(b.accountNumber);
  });
});

describe('SavingsAccount', () => {
  it('adds monthly interest = balance * rate / 12', () => {
    const acc = new SavingsAccount('Sara', 8_500, PIN, 0.12);
    expect(acc.addMonthlyInterest()).toBeCloseTo(85);
    expect(acc.currentBalance).toBeCloseTo(8_585);
  });

  it('allows at most 3 withdrawals per month', () => {
    const acc = new SavingsAccount('Sara', 1_000, PIN, 0.1);
    acc.withdraw(10, PIN);
    acc.withdraw(10, PIN);
    acc.withdraw(10, PIN);
    expect(() => acc.withdraw(10, PIN)).toThrow(WithdrawalLimitError);
    acc.startNewMonth();
    expect(() => acc.withdraw(10, PIN)).not.toThrow();
  });
});

describe('CurrentAccount', () => {
  it('can go negative down to -overdraftLimit, not further', () => {
    const acc = new CurrentAccount('Omar', 3_500, PIN, 5_000);
    acc.withdraw(6_000, PIN);
    expect(acc.currentBalance).toBe(-2_500);
    const error = (() => {
      try { acc.withdraw(4_000, PIN); } catch (e) { return e; }
      return undefined;
    })();
    expect(error).toBeInstanceOf(InsufficientFundsError);
    expect(error).toMatchObject({ needed: 4_000, available: 2_500 });
  });
});

describe('Bank', () => {
  it('transfer moves money between accounts', () => {
    const bank = new Bank();
    const from = new SavingsAccount('Sara', 10_000, PIN, 0.12);
    const to = new CurrentAccount('Omar', 2_000, PIN);
    bank.openAccount(from);
    bank.openAccount(to);
    bank.transfer(from.accountNumber, to.accountNumber, 1_500, PIN);
    expect(from.currentBalance).toBe(8_500);
    expect(to.currentBalance).toBe(3_500);
    expect(bank.getTotalDeposits()).toBe(12_000);
  });

  it('transfer is atomic: a failed deposit rolls back the withdrawal (bonus)', () => {
    const bank = new Bank();
    const from = new SavingsAccount('Sara', 10_000, PIN, 0.12);
    const to = new CurrentAccount('Omar', 2_000, PIN);
    bank.openAccount(from);
    bank.openAccount(to);
    bank.freeze(to.accountNumber);

    expect(() => bank.transfer(from.accountNumber, to.accountNumber, 1_000, PIN))
      .toThrow(AccountFrozenError);
    expect(from.currentBalance).toBe(10_000);
    // the rolled-back withdrawal does not use one of the 3 monthly withdrawals
    from.withdraw(1, PIN);
    from.withdraw(1, PIN);
    expect(() => from.withdraw(1, PIN)).not.toThrow();
  });
});
