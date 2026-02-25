import { Controller, Get, Param} from '@nestjs/common';
import { CompaniesService, CompanyWithEmployee } from './companies.service';
import { AuthGuard } from '@nestjs/passport';
import {JwtauthGuard} from '../../strategy/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import { Req } from '@nestjs/common';
import { Request } from 'express';  




@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}


@Get('employee') 
@UseGuards(JwtauthGuard)   
async getEmployeeByUserId(@Req() req): Promise<CompanyWithEmployee> {
    console.log('Headers:', req.headers.authorization); 
  console.log('req.user:', req.user);  
    const userId = req.user.userId; 
    return this.companiesService.getEmployeeByUserId(userId);
  }

}
