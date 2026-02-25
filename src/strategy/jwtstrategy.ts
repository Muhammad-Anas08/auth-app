// import { ExtractJwt, Strategy } from 'passport-jwt';
// import { PassportStrategy } from '@nestjs/passport';
// import { Injectable } from '@nestjs/common';
// import { ConfigService } from '@nestjs/config';
// import { Request } from 'express';
// import TokenPayload from './tokenpayload.interface';
// import { UserService } from '../modules/users/users.service';


// @Injectable()
// export class JwtStrategy extends PassportStrategy(Strategy) {
//   constructor(
//     private readonly configService: ConfigService,
//     private readonly userService: UserService,
//   ) {
//     super({
//       jwtFromRequest: ExtractJwt.fromExtractors([
//         (request: Request) => {
//           return request?.cookies?.auth;
//         },
//       ]),
      
//       secretOrKey: configService.get('JWT_SECRET'),
//     });
//   }

//   // async validate(payload: TokenPayload) {
//   //   return this.userService.getById(payload.userId);
//   // }
// }

import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import  {UserService} from '../modules/users/users.service';
import { Users } from 'src/schemas/users.schema';



@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService,private readonly userService: UserService,) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'fallback-secret-for-testing', 
    });
  }

  async validate(payload: any) {
    console.log('🔍 JWT payload:', payload);
    const email = payload.id?.email;
    //const user = await this.userService.findOne(payload.email);
  
  if (!email) {
    console.log('❌ No email in payload');
    return null;
  }
  
   const user = {
    email: email,
    id: payload.id._id,
    name: `${payload.id.firstname} ${payload.id.lastname}`
  };
    console.log('✅ Returning user:', user.email);
    return user; 
    //return { userId: payload.sub, email: payload.email };
  }
}
