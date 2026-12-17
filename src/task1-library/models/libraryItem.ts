// Requirement 1: what every item in the library must have.
export interface LibraryItem {
  readonly id: number;
  title: string;
  describe(): string;
}

// What an item needs so a member can borrow it.
// Kept separate from LibraryItem, so a class can implement both interfaces.
export interface Borrowable {
  readonly isAvailable: boolean;
  markBorrowed(): void;
  markReturned(): void;
}

// Bonus: the library stores Books AND DVDs through this interface type.
export type LendableItem = LibraryItem & Borrowable;
