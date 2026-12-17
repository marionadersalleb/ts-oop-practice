import { Employee } from './employee';
import { EmployeeType } from './enums';
import type { PartTimeData } from './employeeData';

export class PartTimeEmployee extends Employee {
  static readonly REGULAR_HOURS = 120;
  static readonly OVERTIME_MULTIPLIER = 1.5;

  override readonly type = EmployeeType.PartTime;
  private readonly hoursWorked: number;
  private readonly hourlyRate: number;

  constructor(data: PartTimeData) {
    super(data.id, data.name, data.department);
    this.hoursWorked = data.hoursWorked;
    this.hourlyRate = data.hourlyRate;
  }

  override calculatePay(): number {
    const regular = Math.min(this.hoursWorked, PartTimeEmployee.REGULAR_HOURS);
    const overtime = Math.max(this.hoursWorked - PartTimeEmployee.REGULAR_HOURS, 0);
    return (
      regular * this.hourlyRate +
      overtime * this.hourlyRate * PartTimeEmployee.OVERTIME_MULTIPLIER
    );
  }
}
