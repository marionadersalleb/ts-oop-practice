import { formatMoney } from '../shared/money';
import { Department, Employee, EmployeeType, type EmployeeData } from './models';
import { Repository } from './repository/repository';
import { Payroll } from './services/payroll';

const data: EmployeeData[] = [
  { type: EmployeeType.FullTime, id: 1, name: 'Mona', department: Department.Engineering,
    monthlySalary: 25_000, bonus: 5_000 },
  { type: EmployeeType.PartTime, id: 2, name: 'Karim', department: Department.Sales,
    hoursWorked: 140, hourlyRate: 62 },
  { type: EmployeeType.Contractor, id: 3, name: 'Youssef', department: Department.Engineering,
    projectFee: 40_000 },
  { type: EmployeeType.PartTime, id: 4, name: 'Nour', department: Department.Engineering,
    hoursWorked: 100, hourlyRate: 220 },
  { type: EmployeeType.FullTime, id: 5, name: 'Hala', department: Department.HR,
    monthlySalary: 18_000, bonus: 2_000 },
  { type: EmployeeType.Contractor, id: 6, name: 'Tarek', department: Department.Sales,
    projectFee: 12_000 },
  { type: EmployeeType.PartTime, id: 7, name: 'Ali', department: Department.Operations,
    hoursWorked: 70, hourlyRate: 205 },
];

const repository = new Repository<Employee>();
data.forEach((d) => repository.add(Employee.create(d)));

// Polymorphism: one loop, no if/switch on the type. Each object knows its own pay.
repository.getAll().forEach((employee) => console.log(employee.toReport()));

const payroll = new Payroll(repository);
console.log(`Total payroll: ${formatMoney(payroll.totalPayroll(), 2)} EGP`);

const byDepartment = [...payroll.payrollByDepartment()]
  .map(([department, total]) => `${Department[department]}: ${formatMoney(total)}`)
  .join(' \u00b7 ');
console.log(byDepartment);

const top = payroll.highestPaid();
console.log(`Highest paid: ${top.name} (${formatMoney(top.calculatePay(), 2)} EGP)`);

// ---- overloaded find + generic filter
console.log('\n--- Lookups ---');
console.log(`find(3): ${repository.find(3)?.name ?? 'not found'}`);
const mona = repository.find((e) => e.name === 'Mona');
console.log(`find(e => e.name === "Mona"): ${mona?.name ?? 'not found'}`);
const engineers = repository.filter((e) => e.department === Department.Engineering);
console.log(`Engineering team: ${engineers.map((e) => e.name).join(', ')}`);

// ---- Bonus: Comparable<Employee>
console.log('\n--- Bonus: sorted by pay (Comparable) ---');
payroll.sortedByPay().forEach((e, i) => {
  console.log(`${i + 1}. ${e.name} - ${formatMoney(e.calculatePay(), 2)} EGP`);
});
