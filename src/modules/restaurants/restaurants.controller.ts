import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Get,
} from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { RestaurantFilterDto } from '../../dto/filter.dto';

@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Post('search')
  @HttpCode(HttpStatus.OK)
  async searchRestaurants(@Body() filterDto: RestaurantFilterDto) {
    return this.restaurantsService.findRestaurantsWithAllConditions(filterDto);

  }
  
}
