export interface Leave {
  id: number;
  startDate: Date | null;
  endDate: Date | null;
  reason: string;
  status: string;
  employeeId?: number;
}
