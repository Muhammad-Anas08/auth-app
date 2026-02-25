import { JwtModule } from '@nestjs/jwt';
import { forwardRef, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RedisModule } from '../../redis/redis.module'; 
import { UserController } from './users.controller';
import { UserService } from './users.service';
import { Users, userSchema } from '../../schemas/users.schema';
import { authModule } from '../auth/auth.module';
import { RateLimitGuard } from '../../guards/rate-limit.guard';

@Module({
  imports: [
    forwardRef(() => authModule),
    MongooseModule.forFeature([{ name: Users.name, schema: userSchema }]),
    JwtModule,
    RedisModule,
  ],
  controllers: [UserController],
  providers: [UserService,RateLimitGuard],
  exports: [UserService],
})
export class UserModule {}
