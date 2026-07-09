import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import {
  ImageMetadata,
  ImageMetadataSchema,
} from '../../common/schemas/image-metadata.schema';
import { User } from '../../users/schemas/user.schema';
import { Award, AwardSchema } from './award.schema';
import { Experience, ExperienceSchema } from './experience.schema';
import { Project, ProjectSchema } from './project.schema';

export enum PortfolioVisibility {
  PUBLIC = 'PUBLIC',
  PRIVATE = 'PRIVATE',
}

export type PortfolioDocument = HydratedDocument<Portfolio>;

@Schema({
  collection: 'portfolios',
  timestamps: true,
})
export class Portfolio {
  @Prop({
    required: true,
    type: Types.ObjectId,
    ref: User.name,
    immutable: true,
  })
  userId: Types.ObjectId;

  @Prop({
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 120,
  })
  title: string;

  @Prop({
    trim: true,
    maxlength: 5000,
  })
  introduction?: string;

  @Prop({ type: ImageMetadataSchema })
  thumbnail?: ImageMetadata;

  @Prop({
    trim: true,
    maxlength: 2048,
  })
  github?: string;

  @Prop({
    trim: true,
    maxlength: 2048,
  })
  blog?: string;

  @Prop({
    trim: true,
    maxlength: 2048,
  })
  notion?: string;

  @Prop({
    trim: true,
    maxlength: 2048,
  })
  linkedin?: string;

  @Prop({
    required: true,
    type: String,
    enum: PortfolioVisibility,
    default: PortfolioVisibility.PUBLIC,
  })
  visibility: PortfolioVisibility;

  @Prop({
    type: [{ type: String, trim: true, maxlength: 50 }],
    default: [],
  })
  skills: string[];

  @Prop({
    type: [ProjectSchema],
    default: [],
  })
  projects: Project[];

  @Prop({
    type: [ExperienceSchema],
    default: [],
  })
  experiences: Experience[];

  @Prop({
    type: [AwardSchema],
    default: [],
  })
  awards: Award[];

  createdAt: Date;

  updatedAt: Date;
}

export const PortfolioSchema = SchemaFactory.createForClass(Portfolio);

PortfolioSchema.index({ userId: 1, createdAt: -1 });
PortfolioSchema.index({ userId: 1, visibility: 1, updatedAt: -1 });
PortfolioSchema.index({ visibility: 1, createdAt: -1 });
