export interface ResetToken {
  id: number;
  token: string;
  email: string;
  createdAt: Date;
  expiresAt: Date;
}
