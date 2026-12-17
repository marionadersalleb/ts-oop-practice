export class AccountNotFoundError extends Error {
  constructor(readonly accountNumber: string) {
    super(`account ${accountNumber} does not exist`);
    this.name = 'AccountNotFoundError';
  }
}
