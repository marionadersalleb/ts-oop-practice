// Proof for the SELF-CHECK list: every line below MUST be a compile error.
// "@ts-expect-error" makes tsc FAIL if the error disappears, so it PROVES the
// compiler complains (it does not hide errors the way an "ignore" comment does).
// This file is never run; "npx tsc --noEmit" checks it.
import { Book } from './models/book';
import { Library } from './models/library';
import { Member } from './models/member';

declare const book: Book;
declare const library: Library;

// id cannot be reassigned
// @ts-expect-error - 'id' is read-only
book.id = 99;

// _isBorrowed is private
// @ts-expect-error - private
book._isBorrowed = true;

// the library's list is private
// @ts-expect-error - private
library.items.push(book);

// Member.MAX_BOOKS is readonly
// @ts-expect-error - read-only static
Member.MAX_BOOKS = 10;
