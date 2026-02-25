
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UsersDocument = HydratedDocument<Users>;

@Schema()
export class Users {
  @Prop({required:true})
  firstname: string;
  @Prop({required:true})
  lastname: string;
  @Prop({ required: true })
  email: string;
  @Prop({ required: true, type: String })
  password: string;
}

export const userSchema = SchemaFactory.createForClass(Users);
