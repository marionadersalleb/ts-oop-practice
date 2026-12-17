import type { LendableItem } from './libraryItem';
import type { Book } from './book';
import type { Member } from './member';

export class Library {
  // Bonus: typed with the interface, so Books and DVDs live in one list.
  private items: LendableItem[] = [];
  private members: Member[] = [];

  addBook(book: Book): void {
    this.addItem(book);
  }

  addItem(item: LendableItem): void {
    if (this.items.some((existing) => existing.id === item.id)) {
      throw new Error(`Item #${item.id} is already in the library`);
    }
    this.items.push(item);
  }

  addMember(member: Member): void {
    this.members.push(member);
  }

  borrowBook(memberId: number, itemId: number): LendableItem {
    const member = this.findMember(memberId);
    const item = this.findItem(itemId);
    member.borrow(item);
    return item;
  }

  returnBook(memberId: number, itemId: number): LendableItem {
    const member = this.findMember(memberId);
    const item = this.findItem(itemId);
    member.giveBack(item);
    return item;
  }

  listAvailable(): LendableItem[] {
    return this.items.filter((item) => item.isAvailable);
  }

  private findMember(memberId: number): Member {
    const member = this.members.find((m) => m.memberId === memberId);
    if (!member) throw new Error(`Member #${memberId} not found`);
    return member;
  }

  private findItem(itemId: number): LendableItem {
    const item = this.items.find((i) => i.id === itemId);
    if (!item) throw new Error(`Item #${itemId} not found`);
    return item;
  }
}
