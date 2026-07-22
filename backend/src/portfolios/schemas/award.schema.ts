import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Award {
  @Prop({
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 150,
  })
  title: string;

  @Prop({
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 150,
  })
  organization: string;

  @Prop({
    trim: true,
    maxlength: 5000,
  })
  description?: string;

  @Prop({
    required: true,
    type: Date,
  })
  date: Date;
}

export const AwardSchema = SchemaFactory.createForClass(Award);
