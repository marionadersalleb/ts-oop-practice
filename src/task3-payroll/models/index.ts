// Import employees from HERE, not from the individual files.
// This file loads the base class first, then every subclass, then connects each
// EmployeeType to its class - so Employee.create() knows all of them.
import { Employee } from './employee';
import { Contractor } from './contractor';
import { EmployeeType } from './enums';
import { FullTimeEmployee } from './fullTimeEmployee';
import { PartTimeEmployee } from './partTimeEmployee';

Employee.register(EmployeeType.FullTime, (data) => new FullTimeEmployee(data));
Employee.register(EmployeeType.PartTime, (data) => new PartTimeEmployee(data));
Employee.register(EmployeeType.Contractor, (data) => new Contractor(data));

export { Employee, FullTimeEmployee, PartTimeEmployee, Contractor };
export { Department, EmployeeType, ALL_DEPARTMENTS } from './enums';
export type { EmployeeData, FullTimeData, PartTimeData, ContractorData } from './employeeData';
export type { Entity, Payable, Printable, Comparable } from './interfaces';
