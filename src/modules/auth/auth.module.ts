 import { Module, forwardRef } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { authService } from './auth.service';
import { AuthController } from './auth.controller';
import { LocalStrategy } from '../../strategy/local.strategy';
import { JwtStrategy } from '../../strategy/jwtstrategy';
import { UserModule } from '../users/users.module';

@Module({
  imports: [
    PassportModule,
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get('JWT_SECRET'),
        signOptions: {
          expiresIn: 3600,
        },
      }),
    }),
    forwardRef(() => UserModule),
  ],
  providers: [authService, LocalStrategy, JwtStrategy],
  controllers: [AuthController],
  exports: [authService,JwtModule],
})
export class authModule {}
