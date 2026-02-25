import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type RestaurantDocument = HydratedDocument<Restaurant>;

@Schema()
export class Grade {
  @Prop({ type: Date })
  date: Date;

  @Prop()
  grade: string;

  @Prop()
  score: number;
}

export const GradeSchema = SchemaFactory.createForClass(Grade);

 

@Schema()
export class Restaurant {
  @Prop()
  name: string;

  @Prop()
  cuisine: string;

  @Prop()
  borough: string;

  @Prop({ type: [GradeSchema] }) 
  grades: Grade[];

  @Prop()
  restaurant_id: string;

  @Prop({ type: Object })
  address: any;
}

export const RestaurantSchema = SchemaFactory.createForClass(Restaurant);
