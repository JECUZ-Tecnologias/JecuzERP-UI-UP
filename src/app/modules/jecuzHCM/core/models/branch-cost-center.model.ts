export interface BranchCostCenterModel {
  id?: number | string;
  companyId: number | string;
  branchId: number | string;
  costCenterCode: string;
  name: string;
  fullName: string;
  accountingRelatedCcb: string;
  description: string;
  openedAt?: string;
  closedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  active: boolean;
}
