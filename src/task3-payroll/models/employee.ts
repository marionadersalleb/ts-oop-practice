import { formatMoney } from '../../shared/money';
import { Department, type EmployeeType } from './enums';
import type { EmployeeData } from './employeeData';
import type { Comparable, Entity, Payable, Printable } from './interfaces';

// The data shape that belongs to one EmployeeType, e.g. DataOf<FullTime> = FullTimeData
type DataOf<K extends EmployeeType> = Extract<EmployeeData, { type: K }>;
type Factory = (data: EmployeeData) => Employee;

export abstract class Employee implements Entity, Payable, Printable, Comparable<Employee> {
  // Filled by each subclass (see models/index.ts). This avoids a circular import:
  // employee.ts never imports the subclasses, only the subclasses import employee.ts.
  private static readonly factories = new Map<EmployeeType, Factory>();

  abstract readonly type: EmployeeType;

  constructor(
    readonly id: number,
    readonly name: string,
    readonly department: Department,
  ) {}

  abstract calculatePay(): number;

  // The base class calls a method it does NOT implement - each subclass does.
  toReport(): string {
    const pay = formatMoney(this.calculatePay(), 2);
    return `${this.id} | ${this.name} | ${Department[this.department]} | ${pay} EGP`;
  }

  compareTo(other: Employee): number {
    return this.calculatePay() - other.calculatePay();
  }

  static register<K extends EmployeeType>(type: K, create: (data: DataOf<K>) => Employee): void {
    // Safe: create() is only ever called with data whose type is K (see create below).
    Employee.factories.set(type, create as Factory);
  }

  // Static factory: picks the right subclass from data.type.
  static create(data: EmployeeData): Employee {
    const factory = Employee.factories.get(data.type);
    if (!factory) {
      throw new Error(`No employee class registered for "${data.type}" - import from models/index.ts`);
    }
    return factory(data);
  }
}
