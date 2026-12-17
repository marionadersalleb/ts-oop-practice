export class InvalidPinError extends Error {
  constructor(readonly accountNumber: string) {
    super(`wrong PIN for ${accountNumber}`);
    this.name = 'InvalidPinError';
  }
}
