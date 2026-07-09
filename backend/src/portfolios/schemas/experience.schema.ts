import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Experience {
  @Prop({
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 150,
  })
  organization: string;

  @Prop({
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 120,
  })
  position: string;

  @Prop({
    trim: true,
    maxlength: 5000,
  })
  description?: string;

  @Prop({
    required: true,
    type: Date,
  })
  startDate: Date;

  @Prop({
    type: Date,
  })
  endDate?: Date;
}

export const ExperienceSchema = SchemaFactory.createForClass(Experience);
