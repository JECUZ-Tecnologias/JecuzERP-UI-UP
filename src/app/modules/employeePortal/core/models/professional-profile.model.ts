export interface ContractInfo {
  type: string;
  category: string;
  level: string;
  startDate: Date;
  endDate?: Date;
  weeklyHours: number;
  status: 'active' | 'suspended' | 'terminated';
}

export interface PositionInfo {
  currentPosition: string;
  department: string;
  manager: string;
  managerPosition: string;
  workLocation: string;
  workSchedule: string;
  costCenter: string;
}

export interface CareerProgress {
  date: Date;
  fromPosition: string;
  toPosition: string;
  type: 'promotion' | 'progression' | 'lateral' | 'adjustment';
  notes?: string;
}

export interface ProfessionalProfile {
  contract: ContractInfo;
  position: PositionInfo;
  progressHistory: CareerProgress[];
}
