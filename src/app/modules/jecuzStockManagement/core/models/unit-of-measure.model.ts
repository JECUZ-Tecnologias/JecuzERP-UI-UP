export interface UnitOfMeasureModel {
  id?: number;
  uuid?: string;
  tenantId?: number;
  code: string;
  name: string;
  conversionFactor: number;
  tenantUuid?: string;
}

export type UnitOfMeasureRequest = Partial<UnitOfMeasureModel>;
