import { UserRole } from '../../../users/schemas/user.schema';

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}
