import { Employee } from './employee';
import { EmployeeType } from './enums';
import type { FullTimeData } from './employeeData';

export class FullTimeEmployee extends Employee {
  static readonly TAX_RATE = 0.1;

  override readonly type = EmployeeType.FullTime;
  private readonly monthlySalary: number;
  private readonly bonus: number;

  constructor(data: FullTimeData) {
    super(data.id, data.name, data.department);
    this.monthlySalary = data.monthlySalary;
    this.bonus = data.bonus;
  }

  override calculatePay(): number {
    const gross = this.monthlySalary + this.bonus;
    return gross * (1 - FullTimeEmployee.TAX_RATE);
  }
}
