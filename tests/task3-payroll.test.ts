import { describe, expect, it } from 'vitest';
import {
  Contractor,
  Department,
  Employee,
  EmployeeType,
  FullTimeEmployee,
  PartTimeEmployee,
} from '../src/task3-payroll/models';
import { Repository } from '../src/task3-payroll/repository/repository';
import { Payroll } from '../src/task3-payroll/services/payroll';

const mona = () => Employee.create({
  type: EmployeeType.FullTime, id: 1, name: 'Mona', department: Department.Engineering,
  monthlySalary: 25_000, bonus: 5_000,
});
const karim = () => Employee.create({
  type: EmployeeType.PartTime, id: 2, name: 'Karim', department: Department.Sales,
  hoursWorked: 140, hourlyRate: 62,
});
const youssef = () => Employee.create({
  type: EmployeeType.Contractor, id: 3, name: 'Youssef', department: Department.Engineering,
  projectFee: 40_000,
});

describe('Employee.create + calculatePay', () => {
  it('returns the right subclass for each type', () => {
    expect(mona()).toBeInstanceOf(FullTimeEmployee);
    expect(karim()).toBeInstanceOf(PartTimeEmployee);
    expect(youssef()).toBeInstanceOf(Contractor);
  });

  it('applies tax, overtime and no-tax rules', () => {
    expect(mona().calculatePay()).toBeCloseTo(27_000);   // (25k + 5k) - 10%
    expect(karim().calculatePay()).toBeCloseTo(9_300);   // 120*62 + 20*62*1.5
    expect(youssef().calculatePay()).toBe(40_000);
  });

  it('Contractor overrides toReport with " (external)"', () => {
    expect(youssef().toReport()).toBe('3 | Youssef | Engineering | 40,000.00 EGP (external)');
    expect(mona().toReport()).toBe('1 | Mona | Engineering | 27,000.00 EGP');
  });
});

describe('Repository', () => {
  it('find works with an id and with a predicate (overloads)', () => {
    const repo = new Repository<Employee>();
    [mona(), karim(), youssef()].forEach((e) => repo.add(e));
    expect(repo.find(3)?.name).toBe('Youssef');
    expect(repo.find((e) => e.name === 'Mona')?.id).toBe(1);
    expect(repo.find(99)).toBeUndefined();
  });

  it('add rejects duplicate ids, remove deletes, getAll returns a copy', () => {
    const repo = new Repository<Employee>();
    repo.add(mona());
    expect(() => repo.add(mona())).toThrow(/already exists/);
    repo.getAll().pop();
    expect(repo.getAll()).toHaveLength(1);
    expect(repo.remove(1)).toBe(true);
    expect(repo.remove(1)).toBe(false);
  });
});

describe('Payroll', () => {
  const build = () => {
    const repo = new Repository<Employee>();
    [mona(), karim(), youssef()].forEach((e) => repo.add(e));
    return new Payroll(repo);
  };

  it('totals, per-department totals (all departments present) and highest paid', () => {
    const payroll = build();
    expect(payroll.totalPayroll()).toBeCloseTo(76_300);
    const byDept = payroll.payrollByDepartment();
    expect([...byDept.keys()]).toEqual([
      Department.Engineering, Department.HR, Department.Sales, Department.Operations,
    ]);
    expect(byDept.get(Department.Engineering)).toBeCloseTo(67_000);
    expect(byDept.get(Department.HR)).toBe(0);
    expect(payroll.highestPaid().name).toBe('Youssef');
  });

  it('sortedByPay uses Comparable, highest first (bonus)', () => {
    expect(build().sortedByPay().map((e) => e.name)).toEqual(['Youssef', 'Mona', 'Karim']);
  });
});
