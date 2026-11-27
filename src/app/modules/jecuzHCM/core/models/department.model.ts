export interface Department {
  id: number;
  companyId: number;
  mainCode: string;
  name: string;
  fullName: string;
  location: string;
  description: string;
  branchTypeId: number;
  branchCode: string;
  isMainBranch: boolean;
  createdAt: string;
  updatedAt: string;
  parentBranch: number | null;
  hierarchicalLevel: number;
}
