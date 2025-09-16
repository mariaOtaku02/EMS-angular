export interface Work {
  id: number;
  managerId: number;
  title: string;
  description: string;
  assignedTo?: number;
  status: string;
  deadline?: Date;
}
