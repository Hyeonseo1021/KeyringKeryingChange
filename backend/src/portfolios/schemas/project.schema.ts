import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import {
  ImageMetadata,
  ImageMetadataSchema,
} from '../../common/schemas/image-metadata.schema';

@Schema()
export class Project {
  _id: Types.ObjectId;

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
  description?: string;

  @Prop({
    type: [{ type: String, trim: true, maxlength: 50 }],
    default: [],
  })
  techStack: string[];

  @Prop({
    trim: true,
    maxlength: 2048,
  })
  github?: string;

  @Prop({
    trim: true,
    maxlength: 2048,
  })
  demo?: string;

  @Prop({ type: ImageMetadataSchema })
  image?: ImageMetadata;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
