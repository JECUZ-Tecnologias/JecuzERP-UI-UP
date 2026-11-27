export interface BankAccount {
  bankName: string;
  iban: string;
  accountNumber: string;
  holderName: string;
  branch: string;
  swift: string;
  isPrimary: boolean;
}

export interface BankChangeRecord {
  date: Date;
  action: string;
  description: string;
}

export interface BankProfile {
  primaryAccount: BankAccount;
  changeHistory: BankChangeRecord[];
  lastUpdated: Date;
}
