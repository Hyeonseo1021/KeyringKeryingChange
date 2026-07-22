import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model, Types } from 'mongoose';
import {
  Portfolio,
  PortfolioDocument,
  PortfolioVisibility,
} from '../../portfolios/schemas/portfolio.schema';
import { User, UserDocument } from '../../users/schemas/user.schema';
import { ImageMetadata } from '../../common/schemas/image-metadata.schema';
import { CloudinaryService } from '../upload/cloudinary.service';
import { CreatePortfolioDto } from './dto/create-portfolio.dto';
import { UpdatePortfolioDto } from './dto/update-portfolio.dto';

type PublicPortfolioOwner = {
  name: string;
  profileImage?: ImageMetadata;
};

@Injectable()
export class PortfolioService {
  constructor(
    @InjectModel(Portfolio.name)
    private readonly portfolioModel: Model<PortfolioDocument>,
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  createForUser(
    userId: string,
    createPortfolioDto: CreatePortfolioDto,
  ): Promise<PortfolioDocument> {
    return this.portfolioModel.create({
      ...createPortfolioDto,
      userId: new Types.ObjectId(userId),
    });
  }

  findAllByUser(userId: string) {
    return this.portfolioModel
      .find({ userId: new Types.ObjectId(userId) })
      .select('-__v -userId')
      .sort({ updatedAt: -1 })
      .lean()
      .exec();
  }

  async updateForUser(
    portfolioId: string,
    userId: string,
    updatePortfolioDto: UpdatePortfolioDto,
  ) {
    const portfolio = await this.findOwnedPortfolio(portfolioId, userId);

    portfolio.set(updatePortfolioDto);
    const updatedPortfolio = await portfolio.save();

    return updatedPortfolio.toObject({ versionKey: false });
  }

  async deleteForUser(portfolioId: string, userId: string): Promise<void> {
    const portfolio = await this.findOwnedPortfolio(portfolioId, userId);

    await portfolio.deleteOne();
  }

  async updateThumbnail(
    portfolioId: string,
    userId: string,
    file: Express.Multer.File,
  ) {
    const portfolio = await this.findOwnedPortfolio(portfolioId, userId);
    const thumbnail = await this.cloudinaryService.replaceImage(
      file,
      portfolio.thumbnail,
      'nfc-card/portfolio-thumbnail',
    );

    portfolio.thumbnail = thumbnail;

    try {
      const updatedPortfolio = await portfolio.save();

      return updatedPortfolio.toObject({ versionKey: false });
    } catch (error) {
      await this.cloudinaryService.deleteImage(thumbnail.publicId);
      throw error;
    }
  }

  async updateProjectImage(
    portfolioId: string,
    projectId: string,
    userId: string,
    file: Express.Multer.File,
  ) {
    if (!isValidObjectId(projectId)) {
      throw new BadRequestException('Invalid project id.');
    }

    const portfolio = await this.findOwnedPortfolio(portfolioId, userId);
    const project = portfolio.projects.find(
      (portfolioProject) => portfolioProject._id.toString() === projectId,
    );

    if (!project) {
      throw new NotFoundException('Project not found.');
    }

    const image = await this.cloudinaryService.replaceImage(
      file,
      project.image,
      'nfc-card/project',
    );

    project.image = image;

    try {
      const updatedPortfolio = await portfolio.save();

      return updatedPortfolio.toObject({ versionKey: false });
    } catch (error) {
      await this.cloudinaryService.deleteImage(image.publicId);
      throw error;
    }
  }

  async findPublicById(portfolioId: string) {
    if (!isValidObjectId(portfolioId)) {
      throw new NotFoundException('Portfolio not found.');
    }

    const portfolio = await this.portfolioModel
      .findOne({
        _id: new Types.ObjectId(portfolioId),
        visibility: PortfolioVisibility.PUBLIC,
      })
      .select('-__v')
      .populate({
        path: 'userId',
        select: 'name profileImage nfcCode -_id',
        options: { lean: true },
      })
      .lean<Record<string, unknown> & { userId?: unknown }>()
      .exec();

    if (!portfolio) {
      throw new NotFoundException('Portfolio not found.');
    }

    const { userId: owner, ...publicPortfolio } = portfolio;

    return {
      ...publicPortfolio,
      owner,
    };
  }

  async findPublicByNfcCode(nfcCode: string) {
    const normalizedNfcCode = nfcCode.trim();

    if (!normalizedNfcCode) {
      throw new BadRequestException('NFC code is required.');
    }

    const owner = await this.userModel
      .findOne({ nfcCode: normalizedNfcCode })
      .select('name profileImage')
      .lean<PublicPortfolioOwner & { _id: Types.ObjectId }>()
      .exec();

    if (!owner) {
      throw new NotFoundException('User not found for NFC code.');
    }

    const portfolios = await this.portfolioModel
      .find({
        userId: owner._id,
        visibility: PortfolioVisibility.PUBLIC,
      })
      .select('-__v -userId')
      .sort({ updatedAt: -1 })
      .lean()
      .exec();

    return {
      owner: {
        name: owner.name,
        profileImage: owner.profileImage,
      },
      portfolios,
    };
  }

  private async findOwnedPortfolio(
    portfolioId: string,
    userId: string,
  ): Promise<PortfolioDocument> {
    if (!isValidObjectId(portfolioId)) {
      throw new BadRequestException('Invalid portfolio id.');
    }

    const portfolio = await this.portfolioModel.findById(portfolioId).exec();

    if (!portfolio) {
      throw new NotFoundException('Portfolio not found.');
    }

    if (portfolio.userId.toString() !== userId) {
      throw new ForbiddenException('You can only manage your own portfolio.');
    }

    return portfolio;
  }
}
