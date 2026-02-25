import {
  Body,
  Req,
  Controller,
  HttpCode,
  Post,
  UseGuards,
  Get,
  UseInterceptors,
} from '@nestjs/common';
import { authService } from './auth.service';
import type RequestWithUser from '../../interface/requestWithUser.interface';
import { LocalauthGuard } from '../../strategy/localauth.guard';
import {JwtauthGuard} from '../../strategy/jwt-auth.guard';
import { Users} from '../../schemas/users.schema';
import MongooseClassSerializerInterceptor from '../../utils/mongooseclassserializer.interceptor';
import LogInDto from 'src/dto/login.dto';
import SignInDto from 'src/dto/signin.dto'


@Controller('auth')
@UseInterceptors(MongooseClassSerializerInterceptor(Users))
export class AuthController {
  constructor(private readonly authService: authService) {}
      
   @Post('/signup')
signup(@Body() signupDto: LogInDto): Promise<{ token: String }> {
  return this.authService.signup(signupDto);
} 
@Post('/signin')
async signin(@Body() signinDto: SignInDto) {
  return this.authService.signin(signinDto);
}
  
   }
