export class AccountFrozenError extends Error {
  constructor(readonly accountNumber: string) {
    super(`${accountNumber} is frozen`);
    this.name = 'AccountFrozenError';
  }
}
