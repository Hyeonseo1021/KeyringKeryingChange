import { ImageMetadata } from '../../../common/schemas/image-metadata.schema';
import { UserRole } from '../../../users/schemas/user.schema';

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: ImageMetadata;
  nfcCode: string;
  role: UserRole;
}
