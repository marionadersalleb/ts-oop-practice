import { ALL_DEPARTMENTS, type Department, type Employee } from '../models';
import type { Repository } from '../repository/repository';

export class Payroll {
  constructor(private readonly employees: Repository<Employee>) {}

  totalPayroll(): number {
    return this.employees.getAll().reduce((sum, e) => sum + e.calculatePay(), 0);
  }

  payrollByDepartment(): Map<Department, number> {
    // Start every department at 0, in enum order, so empty ones still show up.
    const totals = new Map<Department, number>(ALL_DEPARTMENTS.map((d) => [d, 0]));
    for (const employee of this.employees.getAll()) {
      const current = totals.get(employee.department) ?? 0;
      totals.set(employee.department, current + employee.calculatePay());
    }
    return totals;
  }

  highestPaid(): Employee {
    const all = this.employees.getAll();
    if (all.length === 0) throw new Error('No employees in the payroll');
    return all.reduce((best, e) => (e.compareTo(best) > 0 ? e : best));
  }

  // Bonus: sorted by pay using Comparable (highest first).
  sortedByPay(): Employee[] {
    return this.employees.getAll().sort((a, b) => b.compareTo(a));
  }
}
