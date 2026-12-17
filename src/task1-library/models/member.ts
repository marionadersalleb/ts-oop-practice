import type { LendableItem } from './libraryItem';

export class Member {
  static readonly MAX_BOOKS = 3;
  private static nextId = 1;

  readonly memberId = Member.nextId++;
  private borrowed: LendableItem[] = [];

  constructor(public readonly name: string) {}

  get borrowedCount(): number {
    return this.borrowed.length;
  }

  borrow(item: LendableItem): void {
    if (this.borrowed.length >= Member.MAX_BOOKS) {
      throw new Error(`${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
    }
    item.markBorrowed();          // throws if someone else has it
    this.borrowed.push(item);
  }

  giveBack(item: LendableItem): void {
    const index = this.borrowed.indexOf(item);
    if (index === -1) throw new Error(`${this.name} did not borrow "${item.title}"`);
    item.markReturned();
    this.borrowed.splice(index, 1);
  }
}
