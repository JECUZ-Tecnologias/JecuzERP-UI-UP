export interface IrtTaxModel {
  id?: number | string;
  scale: string;
  beginFrom: number;
  endTo: number;
  fixedInstallment: number;
  percentageRate: number;
  excessOf: number;
  countryId: number | string;
  effectivenessDate?: string;
  endEffectivenessDate?: string;
  createdAt?: string;
  updatedAt?: string;
}
