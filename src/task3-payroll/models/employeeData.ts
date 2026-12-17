import type { Department, EmployeeType } from './enums';

type BaseData = {
  id: number;
  name: string;
  department: Department;
};

export type FullTimeData = BaseData & {
  type: EmployeeType.FullTime;
  monthlySalary: number;
  bonus: number;
};

export type PartTimeData = BaseData & {
  type: EmployeeType.PartTime;
  hoursWorked: number;
  hourlyRate: number;
};

export type ContractorData = BaseData & {
  type: EmployeeType.Contractor;
  projectFee: number;
};

// Discriminated union: "type" tells TypeScript which shape the rest has.
export type EmployeeData = FullTimeData | PartTimeData | ContractorData;
