import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './modules/users/users.module';
import { ConfigModule } from '@nestjs/config';
import { CompaniesModule } from './modules/companies/companies.module';
import { authModule } from './modules/auth/auth.module'; 
import { RestaurantsModule } from './modules/restaurants/restaurants.module'; 


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot('mongodb://localhost:27017/sample_restaurants'),
    UserModule, 
    CompaniesModule,
    authModule, 
    RestaurantsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
