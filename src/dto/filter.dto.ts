import { IsArray, IsString, IsNotEmpty, ArrayNotEmpty } from 'class-validator';

export class RestaurantFilterDto {
  @IsArray()
  @ArrayNotEmpty()
  grades: number[]; 

  @IsArray()
  @ArrayNotEmpty()
  cuisines: string[]; 

  @IsString()
  @IsNotEmpty()
  nameContains: string;
}
