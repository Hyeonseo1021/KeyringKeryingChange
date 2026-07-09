import {
  Controller,
  FileTypeValidator,
  Get,
  MaxFileSizeValidator,
  ParseFilePipe,
  Patch,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import {
  IMAGE_FILE_TYPE_REGEX,
  IMAGE_UPLOAD_FIELD_NAME,
  imageUploadOptions,
  MAX_IMAGE_FILE_SIZE,
} from '../upload/multer/image-upload.options';
import type { AuthenticatedUser } from './interfaces/authenticated-user.interface';
import type { RequestWithUser } from './interfaces/request-with-user.interface';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOkResponse({ description: 'The authenticated user.' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token.' })
  getMe(@Req() request: RequestWithUser): AuthenticatedUser {
    const { id, name, email, phone, profileImage, nfcCode, role } =
      request.user;

    return {
      id,
      name,
      email,
      phone,
      profileImage,
      nfcCode,
      role,
    };
  }

  @Patch('profile-image')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor(IMAGE_UPLOAD_FIELD_NAME, imageUploadOptions))
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        [IMAGE_UPLOAD_FIELD_NAME]: {
          type: 'string',
          format: 'binary',
        },
      },
      required: [IMAGE_UPLOAD_FIELD_NAME],
    },
  })
  @ApiOkResponse({ description: 'The profile image has been updated.' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token.' })
  updateProfileImage(
    @Req() request: RequestWithUser,
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: MAX_IMAGE_FILE_SIZE }),
          new FileTypeValidator({ fileType: IMAGE_FILE_TYPE_REGEX }),
        ],
      }),
    )
    file: Express.Multer.File,
  ): Promise<AuthenticatedUser> {
    return this.usersService.updateProfileImage(request.user.id, file);
  }
}
