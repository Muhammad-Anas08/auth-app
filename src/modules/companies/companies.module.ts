import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CompaniesController } from '../../modules/companies/companies.controller';
import { CompaniesService } from './companies.service';
import { Company, CompanySchema } from '../../schemas/companies.schema';
import { Users, userSchema } from '../../schemas/users.schema';
import { JwtModule } from '@nestjs/jwt'; 


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Company.name, schema: CompanySchema },
      { name: Users.name, schema: userSchema },
    ]),
    JwtModule,
  ],
  controllers: [CompaniesController],
  providers: [CompaniesService],
  exports: [CompaniesService],
})
export class CompaniesModule {}
