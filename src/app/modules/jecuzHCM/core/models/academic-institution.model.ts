export interface AcademicInstitutionModel {
  id?: number;                 
  code: string;                
  name: string;                 
  description?: string;        
  countryId: number;           
  contactNumber?: string;       
  email?: string;               
  website?: string;            
  lonDeg?: number;            
  latDeg?: number;              
  companyId: number;            
  isDeleted: boolean;          
  
 
  createdAt?: string | Date;   
  updatedAt?: string | Date;   
  deletedAt?: string | Date | null; 
  uuid?: string;                
}