import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { authService } from '../modules/auth/auth.service';
import { UsersDocument } from '../schemas/users.schema';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: authService) {
    super({
      usernameField: 'email',
    });
  }
}
//   async validate(email: string, password: string): Promise<UsersDocument> {
//     return this.authService.getAuthenticatedUser(email, password);
//   }
// }
// }async findOne(age: number) {
//   console.log(age, 'age age age')
//     const series = this.users.find({age})
//     if (!series) {
//       throw new NotFoundException('User with this age not available');
//     }
//     return series;
//   }
//   async getByEmail(email: string) {
//     const user = await this.users.findOne({ email }).populate({
//       path: 'posts',
//       populate: {
//         path: 'categories',
//       },
//     });

//     if (!user) {
//       throw new NotFoundException();
//     }

//     return user;
//   }

//   async getById(id: string) {
//     const user = await this.users.findById(id).populate({
//       path: 'posts',
//       populate: {
//         path: 'categories',
//       },
//     });

//     if (!user) {
//       throw new NotFoundException();
//     }

//     return user;
//   }