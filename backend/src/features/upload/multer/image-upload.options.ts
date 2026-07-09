import { BadRequestException } from '@nestjs/common';
import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { memoryStorage } from 'multer';

export const MAX_IMAGE_FILE_SIZE = 5 * 1024 * 1024;

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
] as readonly string[];

const allowedImageMimeTypes = new Set<string>(ALLOWED_IMAGE_MIME_TYPES);

export const IMAGE_UPLOAD_FIELD_NAME = 'image';

export const IMAGE_FILE_TYPE_REGEX = /^image\/(jpeg|png|webp|gif)$/;

export const imageUploadOptions: MulterOptions = {
  storage: memoryStorage(),
  limits: {
    fileSize: MAX_IMAGE_FILE_SIZE,
    files: 1,
  },
  fileFilter: (_request, file, callback) => {
    if (!allowedImageMimeTypes.has(file.mimetype)) {
      callback(
        new BadRequestException(
          'Only JPEG, PNG, WebP, and GIF image files are allowed.',
        ),
        false,
      );
      return;
    }

    callback(null, true);
  },
};
