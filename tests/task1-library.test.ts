import { describe, expect, it } from 'vitest';
import { Book } from '../src/task1-library/models/book';
import { Dvd } from '../src/task1-library/models/dvd';
import { Library } from '../src/task1-library/models/library';
import { Member } from '../src/task1-library/models/member';

describe('Book', () => {
  it('rejects a year before 1450 or in the future, also in the constructor', () => {
    expect(() => new Book('Old', 'A', 1300)).toThrow(/Invalid year/);
    expect(() => new Book('Future', 'A', new Date().getFullYear() + 1)).toThrow(/Invalid year/);
    const book = new Book('Ok', 'A', 2000);
    expect(() => { book.year = 1449; }).toThrow(/Invalid year/);
    expect(book.year).toBe(2000);
  });

  it('markBorrowed / markReturned throw when the state is already set', () => {
    const book = new Book('B', 'A', 2001);
    expect(() => book.markReturned()).toThrow(/not borrowed/);
    book.markBorrowed();
    expect(book.isAvailable).toBe(false);
    expect(() => book.markBorrowed()).toThrow(/already borrowed/);
  });

  it('getTotalBooks counts only books that were created successfully', () => {
    const before = Book.getTotalBooks();
    new Book('C', 'A', 2002);
    expect(() => new Book('D', 'A', 3000)).toThrow();
    expect(Book.getTotalBooks()).toBe(before + 1);
  });
});

describe('Member and Library', () => {
  it(`a member cannot borrow more than Member.MAX_BOOKS`, () => {
    const library = new Library();
    const member = new Member('Ahmed');
    library.addMember(member);
    const books = Array.from({ length: Member.MAX_BOOKS + 1 }, (_, i) => new Book(`T${i}`, 'A', 2000));
    books.forEach((b) => library.addBook(b));

    books.slice(0, Member.MAX_BOOKS).forEach((b) => library.borrowBook(member.memberId, b.id));
    expect(member.borrowedCount).toBe(Member.MAX_BOOKS);
    expect(() => library.borrowBook(member.memberId, books[Member.MAX_BOOKS].id))
      .toThrow(`cannot borrow more than ${Member.MAX_BOOKS} books`);
  });

  it('returnBook makes the item available again', () => {
    const library = new Library();
    const member = new Member('Sara');
    const book = new Book('R', 'A', 2010);
    library.addMember(member);
    library.addBook(book);

    library.borrowBook(member.memberId, book.id);
    expect(library.listAvailable()).toHaveLength(0);
    library.returnBook(member.memberId, book.id);
    expect(library.listAvailable()).toEqual([book]);
  });

  it('stores Books and DVDs through the same interface (bonus)', () => {
    const library = new Library();
    const book = new Book('Book', 'A', 2015);
    const dvd = new Dvd('Movie', 'D', 120);
    library.addBook(book);
    library.addItem(dvd);
    expect(library.listAvailable()).toEqual([book, dvd]);
  });
});
