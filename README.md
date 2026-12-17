# TypeScript OOP Basics: Practice Projects

Route Mobile Development Diploma · React Native (TypeScript) Track

Three console projects that together cover every core OOP feature of TypeScript:

| Task | Project | Focus |
|---|---|---|
| 1 | Library Management System | classes, constructors, access modifiers, `readonly`, parameter properties, getters/setters, `static`, interfaces |
| 2 | Bank Account System | `extends`, `super`, `protected`, `override`, ES `#private` fields, custom errors, `instanceof` |
| 3 | Employee Payroll System | `abstract`, polymorphism, multiple interfaces, `enum`, generic class, static factory, overloads |

All four bonus challenges are included (see [Bonus](#bonus-challenges)).

---

## Requirements

- Node.js 20 or newer

## Run

```bash
npm install

npm run task1        # npx tsx src/task1-library/index.ts
npm run task2        # npx tsx src/task2-bank/index.ts
npm run task3        # npx tsx src/task3-payroll/index.ts

npm run typecheck    # npx tsc --noEmit  -> must print nothing (zero errors)
npm test             # Vitest unit tests (bonus)
```

`tsconfig.json` has `"strict": true`, `"noImplicitOverride": true` and `"target": "ES2022"`.
The code has no `any` and no ignore comments.

---

## Project structure

```
src/
  shared/money.ts                 number formatting shared by tasks 2 and 3
  task1-library/
    models/  libraryItem.ts  book.ts  dvd.ts  member.ts  library.ts
    index.ts                      demo
    compile-checks.ts             self-check proofs (type-checked, never run)
  task2-bank/
    errors/  insufficientFundsError.ts  invalidAmountError.ts  invalidPinError.ts
             withdrawalLimitError.ts  accountFrozenError.ts  accountNotFoundError.ts
    models/  bankAccount.ts  savingsAccount.ts  currentAccount.ts  bank.ts
    index.ts
    compile-checks.ts
  task3-payroll/
    models/  enums.ts  interfaces.ts  employeeData.ts  employee.ts
             fullTimeEmployee.ts  partTimeEmployee.ts  contractor.ts  index.ts
    repository/repository.ts      generic Repository<T extends Entity>
    services/payroll.ts
    index.ts
    compile-checks.ts
tests/                            Vitest (bonus)
screenshots/                      console output of each task
```

One class per file. Fields are `private` or `protected` unless outside code needs them.

---

## Console output

### Task 1: Library

![Task 1 output](screenshots/task1-library.png)

### Task 2: Bank

![Task 2 output](screenshots/task2-bank.png)

### Task 3: Payroll

![Task 3 output](screenshots/task3-payroll.png)

---

## Self-check proofs

Each task has a `compile-checks.ts` file. Every line in it is code that **must not compile**
(for example `book.id = 99` or `new Employee(...)`), marked with `@ts-expect-error`.
`@ts-expect-error` is the opposite of an ignore comment: if the line ever stops being an error,
`npx tsc --noEmit` fails with "Unused '@ts-expect-error' directive". So a passing type check
proves every self-check item.

| Task | Self-check | Where |
|---|---|---|
| 1 | `id` cannot be reassigned | `task1-library/compile-checks.ts` |
| 1 | `_isBorrowed` and the item list are not reachable from outside | `task1-library/compile-checks.ts` |
| 1 | Invalid year throws through the setter, also inside the constructor | `book.ts` (constructor calls `this.year = year`), demo + tests |
| 1 | `Member.MAX_BOOKS` is used, not the literal 3 | `member.ts` |
| 2 | `balance` is readable in subclasses, not from outside | `task2-bank/compile-checks.ts` |
| 2 | `account.#pin` from outside is an error | `task2-bank/compile-checks.ts` |
| 2 | Removing `override` is an error | `task2-bank/compile-checks.ts` (`MissingOverride`) |
| 2 | `super(...)` comes first | every subclass constructor, plus `ThisBeforeSuper` check |
| 2 | One `instanceof` branch per error type | `report()` in `task2-bank/index.ts` |
| 3 | `new Employee(...)` fails (abstract) | `task3-payroll/compile-checks.ts` |
| 3 | Forgetting `calculatePay()` is an error | `task3-payroll/compile-checks.ts` (`Lazy`) |
| 3 | `Repository<string>` is rejected | `task3-payroll/compile-checks.ts` |
| 3 | `find(3)` and `find(e => e.name === "Mona")` both work | `task3-payroll/index.ts` + tests |
| 3 | Pay is calculated in one loop with no type checks | `task3-payroll/index.ts` |

---

## Design notes

**Task 1: `year` is not a parameter property.** A parameter property named `year` would clash
with the `set year(...)` accessor, so the constructor passes it through the setter
(`this.year = year`). That is also what makes an invalid year throw inside the constructor.
The `id` is assigned *after* validation, so a rejected book does not get an id and
`Book.getTotalBooks()` stays correct.

**Task 2: one withdraw implementation.** `BankAccount` has a protected
`withdrawWithin(amount, pin, available)`. `CurrentAccount` overrides `withdraw` and only
changes how much is available (`balance + overdraftLimit`), so validation is not duplicated.
`SavingsAccount` overrides `withdraw` to enforce 3 withdrawals per month, then calls
`super.withdraw(...)`. The `balance` field is `protected`; outside code reads it only through the
`currentBalance` getter and can never write it.

**Task 3: no circular import.** `Employee.create()` needs the subclasses, and the subclasses
extend `Employee`. If `employee.ts` imported the subclasses, the two files would import each
other and one would see `Employee` as `undefined` at load time. Instead, each type is registered
in `models/index.ts` (`Employee.register(...)`), and `employee.ts` imports no subclass.
Always import employees from `models/index.ts`.

**Numeric enum reverse mapping.** `Department[0]` returns `"Engineering"`, which the reports use.
Because of that reverse mapping, `Object.values(Department)` returns both names and numbers,
so `ALL_DEPARTMENTS` keeps only the numbers.

---

## Bonus challenges

| Bonus | Implementation |
|---|---|
| Task 1: `DVD` class | `Dvd implements LibraryItem, Borrowable`. The library stores every item as `LendableItem` (an interface type), so Books and DVDs share one list. |
| Task 2: atomic `transfer()` | If the deposit fails, `Bank.transfer` calls `rollbackWithdrawal()` and rethrows. `SavingsAccount` overrides the rollback so the undone withdrawal does not count toward the monthly limit. Demo: transfer to a frozen account. |
| Task 3: `Comparable<Employee>` | `Employee implements Comparable<Employee>` (`compareTo` by pay). Used by `highestPaid()` and `sortedByPay()`. |
| All tasks: Vitest | `tests/`: 21 tests, at least 3 methods per task. Run with `npm test`. |
