import { Book } from './models/book';
import { Dvd } from './models/dvd';
import { Library } from './models/library';
import { Member } from './models/member';

// Runs an action and prints "Error: ..." instead of crashing the program.
function attempt(action: () => void): void {
  try {
    action();
  } catch (error) {
    console.log(`Error: ${error instanceof Error ? error.message : String(error)}`);
  }
}

const library = new Library();

const cleanCode = new Book('Clean Code', 'Robert Martin', 2008, '978-0132350884');
const pragmatic = new Book('The Pragmatic Programmer', 'Hunt & Thomas', 1999);
const refactoring = new Book('Refactoring', 'Martin Fowler', 2018);
const ddd = new Book('Domain-Driven Design', 'Eric Evans', 2003);
[cleanCode, pragmatic, refactoring, ddd].forEach((book) => library.addBook(book));

const ahmed = new Member('Ahmed');
const sara = new Member('Sara');
library.addMember(ahmed);
library.addMember(sara);

console.log(cleanCode.describe());

function borrow(member: Member, book: Book): void {
  attempt(() => {
    const item = library.borrowBook(member.memberId, book.id);
    console.log(`${member.name} borrowed "${item.title}"`);
  });
}

borrow(ahmed, cleanCode);
borrow(ahmed, pragmatic);
borrow(ahmed, refactoring);
borrow(ahmed, ddd);          // 4th book -> Member.MAX_BOOKS error
borrow(sara, cleanCode);     // already borrowed by Ahmed -> error

attempt(() => {
  const item = library.returnBook(ahmed.memberId, refactoring.id);
  console.log(`${ahmed.name} returned "${item.title}"`);
});

console.log(`${ahmed.name} has ${ahmed.borrowedCount} book(s)`);
console.log(`Available books: ${library.listAvailable().length}`);
library.listAvailable().forEach((item) => console.log(`  ${item.describe()}`));
// The year setter guards both paths: direct assignment AND the constructor
attempt(() => { cleanCode.year = 1300; });
attempt(() => new Book('Future Book', 'Nobody', 2999));   // rejected -> gets no id
console.log(`Total books created: ${Book.getTotalBooks()}`);

// ---- Bonus: a DVD stored through the same interface type
console.log('\n--- Bonus: DVD ---');
const inception = new Dvd('Inception', 'Christopher Nolan', 148);
library.addItem(inception);
attempt(() => {
  const item = library.borrowBook(sara.memberId, inception.id);
  console.log(`${sara.name} borrowed "${item.title}"`);
});
console.log(inception.describe());
console.log(`Available items: ${library.listAvailable().length}`);
