import type { Entity } from '../models/interfaces';

// Works for ANY type that has a readonly id: Repository<Employee>, Repository<Product>...
export class Repository<T extends Entity> {
  private items: T[] = [];

  add(item: T): void {
    if (this.items.some((existing) => existing.id === item.id)) {
      throw new Error(`An item with id ${item.id} already exists`);
    }
    this.items.push(item);
  }

  // Returns true if something was removed.
  remove(id: number): boolean {
    const before = this.items.length;
    this.items = this.items.filter((item) => item.id !== id);
    return this.items.length < before;
  }

  getAll(): T[] {
    return [...this.items];   // a copy: callers can't change the real list
  }

  filter(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }

  // Overloads: two ways to call find(), ONE implementation below.
  find(id: number): T | undefined;
  find(predicate: (item: T) => boolean): T | undefined;
  find(idOrPredicate: number | ((item: T) => boolean)): T | undefined {
    const matches =
      typeof idOrPredicate === 'number'
        ? (item: T) => item.id === idOrPredicate
        : idOrPredicate;
    return this.items.find(matches);
  }
}
