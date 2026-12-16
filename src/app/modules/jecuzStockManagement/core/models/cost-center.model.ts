export interface CostCenterModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  tenantUuid?: string;
  code: string;
  description: string;
}

export type CostCenterRequest = Partial<CostCenterModel>;

