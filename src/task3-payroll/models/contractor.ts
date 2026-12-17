import { Employee } from './employee';
import { EmployeeType } from './enums';
import type { ContractorData } from './employeeData';

export class Contractor extends Employee {
  override readonly type = EmployeeType.Contractor;
  private readonly projectFee: number;

  constructor(data: ContractorData) {
    super(data.id, data.name, data.department);
    this.projectFee = data.projectFee;
  }

  override calculatePay(): number {
    return this.projectFee;   // no tax
  }

  override toReport(): string {
    return `${super.toReport()} (external)`;
  }
}
