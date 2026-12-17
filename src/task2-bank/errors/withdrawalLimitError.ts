export class WithdrawalLimitError extends Error {
  constructor(
    readonly accountNumber: string,
    readonly limit: number,
  ) {
    super(`${accountNumber} already made ${limit} withdrawals this month`);
    this.name = 'WithdrawalLimitError';
  }
}
