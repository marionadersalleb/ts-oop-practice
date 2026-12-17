export interface Entity {
  readonly id: number;
}

export interface Payable {
  calculatePay(): number;
}

export interface Printable {
  toReport(): string;
}

// Bonus (Task 3): negative = this comes first, positive = other comes first.
export interface Comparable<T> {
  compareTo(other: T): number;
}
