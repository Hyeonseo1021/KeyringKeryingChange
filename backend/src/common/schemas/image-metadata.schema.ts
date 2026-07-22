import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ _id: false })
export class ImageMetadata {
  @Prop({
    required: true,
    trim: true,
    maxlength: 2048,
  })
  url: string;

  @Prop({
    required: true,
    trim: true,
    maxlength: 255,
  })
  publicId: string;
}

export const ImageMetadataSchema = SchemaFactory.createForClass(ImageMetadata);
