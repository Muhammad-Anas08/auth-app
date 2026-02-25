import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Restaurant } from '../../schemas/restaurants.schema';
import { RestaurantFilterDto } from '../../dto/filter.dto';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';


@Injectable()
export class RestaurantsService {
  constructor(
    @InjectModel('Restaurant') private restaurantModel: Model<Restaurant>,
      //@InjectConnection() private connection: Connection 

  ) {}

//   async findRestaurantsWithAllConditions(filter: RestaurantFilterDto): Promise<any[]> {
//   console.log('🔍 Filter:', filter);
  
//   if (!this.connection?.db) {
//     throw new Error('Database connection not ready');
//   }
  
//   const collection = this.connection!.db.collection('sample_restaurants.restaurants');
  
//   const pipeline = [
//     {
//       $match: {
//         $and: [  
//           { "grades.score": { $in: filter.grades } },
//           { cuisine: { $in: filter.cuisines } },
//           { name: { $regex: filter.nameContains, $options: 'i' } }
//         ]
//       }
//     },
//     {
//       $project: {
//         _id: 1, name: 1, cuisine: 1, borough: 1,
//         restaurant_id: 1, grades: { $slice: ['$grades', 4] }, address: 1
//       }
//     },
//     { $limit: 20 }
//   ];
  
//   console.log('your restaurant data 1');
//   const result = await collection.aggregate(pipeline).toArray();
//   console.log('✅ Results:', result.length);
  
//   return result;
// }

async findRestaurantsWithAllConditions(
  filter: RestaurantFilterDto,
): Promise<Restaurant[]> {

  const match: any = {};

  if (filter.grades?.length) {
    match["grades.score"] = { $in: filter.grades };
  }

  if (filter.cuisines?.length) {
    match.cuisine = { $in: filter.cuisines };
  }

  if (filter.nameContains?.trim()) {
    match.name = { $regex: filter.nameContains, $options: "i" };
  }

  return this.restaurantModel.aggregate([
    { $match: match },
    {
      $project: {
        _id: 1,
        name: 1,
        cuisine: 1,
        borough: 1,
        restaurant_id: 1,
        grades: { $slice: ["$grades", 4] },
        address: 1,
      },
    },
    { $limit: 20 },
  ]);
}


}
