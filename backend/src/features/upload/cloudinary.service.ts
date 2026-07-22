import {
  BadGatewayException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UploadApiErrorResponse, UploadApiResponse, v2 } from 'cloudinary';
import { EnvironmentVariables } from '../../infra/config/env.validation';
import { UploadedImage } from './interfaces/uploaded-image.interface';

type CloudinaryUploadFolder =
  'nfc-card/profile' | 'nfc-card/portfolio-thumbnail' | 'nfc-card/project';

@Injectable()
export class CloudinaryService {
  constructor(configService: ConfigService<EnvironmentVariables>) {
    v2.config({
      cloud_name: configService.getOrThrow('CLOUDINARY_CLOUD_NAME'),
      api_key: configService.getOrThrow('CLOUDINARY_API_KEY'),
      api_secret: configService.getOrThrow('CLOUDINARY_API_SECRET'),
      secure: true,
    });
  }

  uploadImage(
    file: Express.Multer.File,
    folder: CloudinaryUploadFolder,
  ): Promise<UploadedImage> {
    if (!file?.buffer?.length) {
      throw new InternalServerErrorException('Uploaded image is empty.');
    }

    return new Promise((resolve, reject) => {
      const uploadStream = v2.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          unique_filename: true,
          overwrite: false,
        },
        (
          error: UploadApiErrorResponse | undefined,
          result: UploadApiResponse | undefined,
        ) => {
          if (error || !result) {
            reject(new BadGatewayException('Unable to upload image.'));
            return;
          }

          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        },
      );

      uploadStream.end(file.buffer);
    });
  }

  async deleteImage(publicId?: string): Promise<void> {
    if (!publicId) {
      return;
    }

    try {
      await v2.uploader.destroy(publicId, { resource_type: 'image' });
    } catch {
      throw new BadGatewayException('Unable to delete image.');
    }
  }

  async replaceImage(
    file: Express.Multer.File,
    oldImage: UploadedImage | undefined,
    folder: CloudinaryUploadFolder,
  ): Promise<UploadedImage> {
    await this.deleteImage(oldImage?.publicId);

    return this.uploadImage(file, folder);
  }
}
