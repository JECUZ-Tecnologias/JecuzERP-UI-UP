export interface BranchModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  branchName: string;
  phone: string;
  email: string;
  address: string;
  taxNumber: string;
  nisaNumber: string;
  tenantUuid?: string;
  isHeadquarter: boolean;
}

export type BranchRequest = Partial<BranchModel>;
