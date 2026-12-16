export interface CustomerCreditAccountModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  customerId: number;
  creditLimit: number;
  currentBalance: number;
  totalSpent: number;
  paymentDueDays: number;
  interestRate: number;
  isActive: boolean;
  blockedAt?: string | null;
  blockedReason?: string | null;
}

export type CustomerCreditAccountRequest = Partial<CustomerCreditAccountModel>;

