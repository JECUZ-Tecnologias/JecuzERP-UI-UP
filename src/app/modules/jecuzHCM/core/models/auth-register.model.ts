export interface AuthRegisterModel {
  firstName: string;
  lastName: string;
  email: string;
  userName: string;
  password?: string;
  companyName: string;
  companyAcronym: string;
  companyFullName: string;
  taxIdNumber: string;
  addressLine: string;
  addressNumber: string;
  addressComplement?: string;
  neighborhood: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  countryCode: string;
  phoneNumber?: string;
  mobileNumber: string;
  website?: string;
  ipAddress?: string;
  userAgent?: string;
}
