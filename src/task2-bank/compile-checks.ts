// Proof for the SELF-CHECK list: every line below MUST be a compile error.
// "@ts-expect-error" makes tsc FAIL if the error disappears.
// This file is never run; "npx tsc --noEmit" checks it.
import { BankAccount } from './models/bankAccount';

declare const account: BankAccount;

// balance is protected: readable in subclasses, not from outside
// @ts-expect-error - protected
console.log(account.balance);

// the transaction list is private; history is a readonly view
// @ts-expect-error - private
account.transactions.push('fake');
// @ts-expect-error - readonly array has no push
account.history.push('fake');

// accountNumber is readonly
// @ts-expect-error - read-only
account.accountNumber = 'EG-1';

// #pin from outside the class (also a SyntaxError at runtime - that is why
// this file is only type-checked, never executed)
// @ts-expect-error - private identifier
console.log(account.#pin);

// Removing "override" is an error because noImplicitOverride is on
export class MissingOverride extends BankAccount {
  // @ts-expect-error - needs the 'override' modifier
  describe(): string {
    return 'no override keyword';
  }
}

// super(...) must run before "this" is used
export class ThisBeforeSuper extends BankAccount {
  constructor() {
    // @ts-expect-error - 'super' must be called before accessing 'this'
    this.owner = 'x';
    super('x', 0, '0000');
  }
}
