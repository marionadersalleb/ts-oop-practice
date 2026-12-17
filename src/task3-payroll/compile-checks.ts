// Proof for the SELF-CHECK list: every line below MUST be a compile error.
// "@ts-expect-error" makes tsc FAIL if the error disappears.
// This file is never run; "npx tsc --noEmit" checks it.
import { Department, Employee, EmployeeType } from './models';
import { Repository } from './repository/repository';

// Employee is abstract
// @ts-expect-error - cannot create an instance of an abstract class
new Employee(1, 'X', Department.HR);

// Forgetting calculatePay() in a subclass
// @ts-expect-error - non-abstract class does not implement calculatePay
export class Lazy extends Employee {
  override readonly type = EmployeeType.Contractor;
}

// Repository<string> is rejected by "T extends Entity"
// @ts-expect-error - string has no 'id'
export const strings = new Repository<string>();

// Both overloads type-check; a wrong argument does not
declare const repo: Repository<Employee>;
repo.find(3);
repo.find((e) => e.name === 'Mona');
// @ts-expect-error - no overload accepts a string
repo.find('Mona');
