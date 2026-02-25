import { IsString, IsNotEmpty } from 'class-validator';

export class usersDto {
  @IsString()
  @IsNotEmpty()
  
  
  password:any;
  email:string;
  firstname:string;
  lastname:string;

}

export default usersDto;