import { Controller, Get,Param } from '@nestjs/common';
import { UserService } from './users.service';
import type {usersDto} from '../../dto/users.dto';
import {JwtauthGuard} from '../../strategy/jwt-auth.guard';
import type RequestWithUser from '../../interface/requestWithUser.interface';
import ParamsWithId from '../../utils/paramsWithId';
import LogInDto from 'src/dto/login.dto';
import { authService } from '../auth/auth.service';
import { RateLimitGuard } from '../../guards/rate-limit.guard';  


import {
  Body,
  Delete,
  Post,
  Put,
  Req,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';



@Controller('user')  
   
export class UserController {
  constructor(private readonly userService: UserService,private readonly authService: authService) {}
    
  @Get()
  @UseGuards(JwtauthGuard,RateLimitGuard)
  getUser(): string {
    return this.userService.getUser();
  }
  
  @Delete(':id')
  async deleteSeries(@Param() { id}: ParamsWithId) {
    return this.userService.delete(id);
  }

  @Put(':id')
  async updateSeries(@Param() { id}: ParamsWithId, @Body() series: usersDto) {
    return this.userService.update(id, series);
  }
}


