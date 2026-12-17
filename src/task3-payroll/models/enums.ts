// Numeric enum: Engineering = 0, HR = 1, ...  Department[0] -> "Engineering"
export enum Department {
  Engineering,
  HR,
  Sales,
  Operations,
}

// String enum: the value is readable in logs and JSON.
export enum EmployeeType {
  FullTime = 'FULL_TIME',
  PartTime = 'PART_TIME',
  Contractor = 'CONTRACTOR',
}

// A numeric enum object holds BOTH directions ({ 0: "Engineering", Engineering: 0 }),
// so Object.values() returns names AND numbers. Keep only the numbers.
export const ALL_DEPARTMENTS: readonly Department[] = Object.values(Department).filter(
  (value): value is Department => typeof value === 'number',
);
