import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseFilePipe,
  FileTypeValidator,
  MaxFileSizeValidator,
  Patch,
  Post,
  Put,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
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
import type { RequestWithUser } from '../users/interfaces/request-with-user.interface';
import { CreatePortfolioDto } from './dto/create-portfolio.dto';
import { UpdatePortfolioDto } from './dto/update-portfolio.dto';
import { PortfolioService } from './portfolio.service';

@ApiTags('portfolio')
@Controller('portfolio')
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  @Get('me')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOkResponse({
    description: 'Returns portfolios owned by the authenticated user.',
  })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token.' })
  findMine(@Req() request: RequestWithUser) {
    return this.portfolioService.findAllByUser(request.user.id);
  }

  @Get('public/:id')
  @ApiOkResponse({ description: 'Returns a public portfolio by id.' })
  @ApiNotFoundResponse({
    description: 'The portfolio does not exist or is private.',
  })
  findPublic(@Param('id') id: string) {
    return this.portfolioService.findPublicById(id);
  }

  @Get('nfc/:nfcCode')
  @ApiOkResponse({
    description: 'Returns public portfolios for the owner of the NFC code.',
  })
  @ApiNotFoundResponse({ description: 'No user exists for the NFC code.' })
  findByNfcCode(@Param('nfcCode') nfcCode: string) {
    return this.portfolioService.findPublicByNfcCode(nfcCode);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiCreatedResponse({ description: 'The portfolio has been created.' })
  @ApiBadRequestResponse({ description: 'The request data is invalid.' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token.' })
  create(
    @Req() request: RequestWithUser,
    @Body() createPortfolioDto: CreatePortfolioDto,
  ) {
    return this.portfolioService.createForUser(
      request.user.id,
      createPortfolioDto,
    );
  }

  @Put(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiOkResponse({ description: 'The portfolio has been updated.' })
  @ApiBadRequestResponse({
    description: 'The portfolio id or body is invalid.',
  })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token.' })
  @ApiForbiddenResponse({
    description: 'The authenticated user is not the portfolio owner.',
  })
  @ApiNotFoundResponse({ description: 'The portfolio does not exist.' })
  update(
    @Param('id') id: string,
    @Req() request: RequestWithUser,
    @Body() updatePortfolioDto: UpdatePortfolioDto,
  ) {
    return this.portfolioService.updateForUser(
      id,
      request.user.id,
      updatePortfolioDto,
    );
  }

  @Patch(':portfolioId/thumbnail')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor(IMAGE_UPLOAD_FIELD_NAME, imageUploadOptions))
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
  @ApiOkResponse({ description: 'The portfolio thumbnail has been updated.' })
  @ApiBadRequestResponse({
    description: 'The portfolio id or uploaded image is invalid.',
  })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token.' })
  @ApiForbiddenResponse({
    description: 'The authenticated user is not the portfolio owner.',
  })
  @ApiNotFoundResponse({ description: 'The portfolio does not exist.' })
  updateThumbnail(
    @Param('portfolioId') portfolioId: string,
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
  ) {
    return this.portfolioService.updateThumbnail(
      portfolioId,
      request.user.id,
      file,
    );
  }

  @Patch(':portfolioId/projects/:projectId/image')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor(IMAGE_UPLOAD_FIELD_NAME, imageUploadOptions))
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
  @ApiOkResponse({ description: 'The project image has been updated.' })
  @ApiBadRequestResponse({
    description: 'The portfolio id, project id, or uploaded image is invalid.',
  })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token.' })
  @ApiForbiddenResponse({
    description: 'The authenticated user is not the portfolio owner.',
  })
  @ApiNotFoundResponse({
    description: 'The portfolio or project does not exist.',
  })
  updateProjectImage(
    @Param('portfolioId') portfolioId: string,
    @Param('projectId') projectId: string,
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
  ) {
    return this.portfolioService.updateProjectImage(
      portfolioId,
      projectId,
      request.user.id,
      file,
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @ApiNoContentResponse({ description: 'The portfolio has been deleted.' })
  @ApiBadRequestResponse({ description: 'The portfolio id is invalid.' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid access token.' })
  @ApiForbiddenResponse({
    description: 'The authenticated user is not the portfolio owner.',
  })
  @ApiNotFoundResponse({ description: 'The portfolio does not exist.' })
  remove(@Param('id') id: string, @Req() request: RequestWithUser) {
    return this.portfolioService.deleteForUser(id, request.user.id);
  }
}
