import type { Borrowable, LibraryItem } from './libraryItem';

export class Book implements LibraryItem, Borrowable {
  private static nextId = 1;
  private static readonly FIRST_PRINTING_YEAR = 1450;

  readonly id: number;
  private _year = 0;
  private _isBorrowed = false;

  // title and author are parameter properties.
  // year is NOT one: a parameter property named "year" would clash with the
  // "set year" accessor below, so the constructor sends it through the setter.
  constructor(
    public title: string,
    public readonly author: string,
    year: number,
    public readonly isbn?: string,
  ) {
    this.year = year;          // validation runs here (may throw)
    this.id = Book.nextId++;   // only books that passed validation get an id
  }

  get year(): number {
    return this._year;
  }

  set year(value: number) {
    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(value) || value < Book.FIRST_PRINTING_YEAR || value > currentYear) {
      throw new Error(
        `Invalid year ${value} for "${this.title}" (allowed ${Book.FIRST_PRINTING_YEAR}-${currentYear})`,
      );
    }
    this._year = value;
  }

  get isAvailable(): boolean {
    return !this._isBorrowed;
  }

  markBorrowed(): void {
    if (this._isBorrowed) throw new Error(`"${this.title}" is already borrowed`);
    this._isBorrowed = true;
  }

  markReturned(): void {
    if (!this._isBorrowed) throw new Error(`"${this.title}" is not borrowed`);
    this._isBorrowed = false;
  }

  describe(): string {
    const status = this.isAvailable ? 'available' : 'borrowed';
    return `#${this.id} ${this.title} by ${this.author} (${this.year}) \u2013 ${status}`;
  }

  // Requirement 5: how many books were created successfully.
  static getTotalBooks(): number {
    return Book.nextId - 1;
  }
}
