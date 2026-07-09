import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { User, UserDocument } from '../../users/schemas/user.schema';
import { CloudinaryService } from '../upload/cloudinary.service';
import { AuthenticatedUser } from './interfaces/authenticated-user.interface';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async findById(id: string): Promise<AuthenticatedUser | null> {
    if (!isValidObjectId(id)) {
      return null;
    }

    const user = await this.userModel.findById(id).select('-password').exec();

    if (!user) {
      return null;
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      profileImage: user.profileImage,
      nfcCode: user.nfcCode,
      role: user.role,
    };
  }

  async updateProfileImage(
    userId: string,
    file: Express.Multer.File,
  ): Promise<AuthenticatedUser> {
    if (!isValidObjectId(userId)) {
      throw new NotFoundException('User not found.');
    }

    const user = await this.userModel.findById(userId).exec();

    if (!user) {
      throw new NotFoundException('User not found.');
    }

    const profileImage = await this.cloudinaryService.replaceImage(
      file,
      user.profileImage,
      'nfc-card/profile',
    );

    user.profileImage = profileImage;

    try {
      const updatedUser = await user.save();

      return {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        profileImage: updatedUser.profileImage,
        nfcCode: updatedUser.nfcCode,
        role: updatedUser.role,
      };
    } catch (error) {
      await this.cloudinaryService.deleteImage(profileImage.publicId);
      throw error;
    }
  }
}
