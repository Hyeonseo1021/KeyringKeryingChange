import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import {
  ImageMetadata,
  ImageMetadataSchema,
} from '../../common/schemas/image-metadata.schema';

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export type UserDocument = HydratedDocument<User>;

@Schema({
  collection: 'users',
  timestamps: true,
})
export class User {
  @Prop({
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50,
  })
  name: string;

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    maxlength: 254,
  })
  email: string;

  @Prop({
    required: true,
    select: false,
    minlength: 8,
  })
  password: string;

  @Prop({
    trim: true,
    maxlength: 30,
  })
  phone?: string;

  @Prop({ type: ImageMetadataSchema })
  profileImage?: ImageMetadata;

  @Prop({
    required: true,
    unique: true,
    trim: true,
    index: true,
    minlength: 6,
    maxlength: 64,
  })
  nfcCode: string;

  @Prop({
    type: String,
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  createdAt: Date;

  updatedAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
