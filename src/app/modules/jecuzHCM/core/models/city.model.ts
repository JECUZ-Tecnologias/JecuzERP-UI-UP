export interface CityModel {
  id?: number | string;
  code: string;
  name: string;
  region?: string;
  latitude?: number;
  longitude?: number;
  countryId: number | string;
  statusId: number | string;
  iso_code?: string;
  createdAt?: string;
  updatedAt?: string;
  isDeleted?: boolean;
  deletedAt?: string;
  uuid?: string;
}