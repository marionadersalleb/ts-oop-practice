import type { Borrowable, LibraryItem } from './libraryItem';

// Bonus: a second kind of item. The Library never checks "is this a Book?";
// it only talks to the LibraryItem + Borrowable interfaces.
export class Dvd implements LibraryItem, Borrowable {
  private static nextId = 101;   // own id range, so ids never clash with books

  readonly id = Dvd.nextId++;
  private _isBorrowed = false;

  constructor(
    public title: string,
    public readonly director: string,
    public readonly minutes: number,
  ) {}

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
    return `#${this.id} ${this.title} (DVD, ${this.director}, ${this.minutes} min) \u2013 ${status}`;
  }
}
