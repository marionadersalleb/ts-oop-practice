import { formatMoney } from '../shared/money';
import {
  AccountFrozenError,
  AccountNotFoundError,
  InsufficientFundsError,
  InvalidAmountError,
  InvalidPinError,
  WithdrawalLimitError,
} from './errors';
import { Bank } from './models/bank';
import type { BankAccount } from './models/bankAccount';
import { CurrentAccount } from './models/currentAccount';
import { SavingsAccount } from './models/savingsAccount';

// One instanceof branch per error type. Specific errors first, plain Error last,
// because every custom error is ALSO an Error.
function report(error: unknown): void {
  if (error instanceof InsufficientFundsError) {
    console.log(`InsufficientFunds: ${error.message}`);
  } else if (error instanceof InvalidAmountError) {
    console.log(`InvalidAmount: ${error.message}`);
  } else if (error instanceof InvalidPinError) {
    console.log(`InvalidPin: ${error.message}`);
  } else if (error instanceof WithdrawalLimitError) {
    console.log(`WithdrawalLimit: ${error.message}`);
  } else if (error instanceof AccountFrozenError) {
    console.log(`AccountFrozen: ${error.message}`);
  } else if (error instanceof AccountNotFoundError) {
    console.log(`AccountNotFound: ${error.message}`);
  } else if (error instanceof Error) {
    console.log(`Error: ${error.message}`);
  } else {
    console.log(`Unknown error: ${String(error)}`);
  }
}

function attempt(action: () => void): void {
  try {
    action();
  } catch (error) {
    report(error);
  }
}

const SARA_PIN = '1234';
const OMAR_PIN = '5678';

const bank = new Bank();
const sara = new SavingsAccount('Sara', 10_000, SARA_PIN, 0.12);
const omar = new CurrentAccount('Omar', 2_000, OMAR_PIN, 5_000);

function open(account: BankAccount): void {
  bank.openAccount(account);
  console.log(`Opened ${account.accountNumber} for ${account.owner} (${account.describe()})`);
}

open(sara);
open(omar);

attempt(() => {
  bank.transfer(sara.accountNumber, omar.accountNumber, 1_500, SARA_PIN);
  console.log(`Transfer 1,500 EGP ${sara.accountNumber} -> ${omar.accountNumber}: done`);
});

attempt(() => {
  omar.withdraw(6_000, OMAR_PIN);
  console.log(`Omar withdrew 6,000 EGP -> balance ${formatMoney(omar.currentBalance)} EGP`);
});

attempt(() => omar.withdraw(4_000, OMAR_PIN));   // only 2,500 left incl. overdraft

const interest = sara.addMonthlyInterest();
console.log(`Sara monthly interest added: ${formatMoney(interest)} EGP`);

// ---- every other error type gets its own branch
console.log('\n--- More checks ---');
attempt(() => sara.deposit(0));                                   // InvalidAmount
attempt(() => omar.withdraw(100, '0000'));                        // InvalidPin
attempt(() => bank.transfer('EG-9999', sara.accountNumber, 50, SARA_PIN)); // NotFound

// Savings: 1 withdrawal used by the transfer -> 2 more allowed, the 3rd fails
function saraWithdraws(amount: number): void {
  attempt(() => {
    sara.withdraw(amount, SARA_PIN);
    console.log(`Sara withdrew ${formatMoney(amount)} EGP`);
  });
}
saraWithdraws(100);
saraWithdraws(100);
saraWithdraws(100);                                               // WithdrawalLimit
sara.startNewMonth();
console.log('New month: Sara can withdraw again');

// ---- Bonus: atomic transfer
console.log('\n--- Bonus: atomic transfer ---');
bank.freeze(omar.accountNumber);
const before = sara.currentBalance;
attempt(() => bank.transfer(sara.accountNumber, omar.accountNumber, 1_000, SARA_PIN));
console.log(
  `Sara balance before ${formatMoney(before)} EGP, after ${formatMoney(sara.currentBalance)} EGP (rolled back)`,
);

console.log(`\nTotal deposits in the bank: ${formatMoney(bank.getTotalDeposits())} EGP`);
console.log('Sara history:');
sara.history.forEach((line) => console.log(`  ${line}`));
