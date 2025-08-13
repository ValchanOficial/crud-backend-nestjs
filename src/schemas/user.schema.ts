import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop({ required: true })
  name: string;

  @Prop()
  gender: string;

  @Prop()
  email: string;

  @Prop({ required: true })
  birthDate: Date;

  @Prop()
  birthPlace: string;

  @Prop()
  nationality: string;

  @Prop({ required: true, unique: true })
  CPF: string;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;

  @Prop()
  deletedAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
