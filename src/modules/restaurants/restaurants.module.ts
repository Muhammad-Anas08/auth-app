import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RestaurantsController } from './restaurants.controller';
import { RestaurantsService } from './restaurants.service';
import { Restaurant, RestaurantSchema } from '../../schemas/restaurants.schema';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Restaurant', 
        schema: RestaurantSchema,      
        collection: 'restaurants',
 },

    ]),
  ],
  controllers: [RestaurantsController],
  providers: [RestaurantsService],
  exports: [RestaurantsService],
  
})
export class RestaurantsModule {}
