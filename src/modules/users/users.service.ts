import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Users, userSchema, UsersDocument } from '../../schemas/users.schema';
import { Model } from 'mongoose';
import usersDto from '../../dto/users.dto';
import { InjectConnection } from '@nestjs/mongoose';
import  CreateUserDto from '../../dto/createuser.dto';
import LogInDto from 'src/dto/login.dto';
import * as bcrypt from 'bcrypt'
import {JwtauthGuard} from '../../strategy/jwt-auth.guard';
import { JwtService } from '@nestjs/jwt';
import { RedisService } from '../../redis/redis.service'; 










@Injectable()
export class UserService {
  constructor(@InjectModel(Users.name) private readonly users: Model<UsersDocument>,
private jwtservice: JwtService,    private redisService: RedisService) {}

   getUser(): string {
    return 'Hello Users!';
  }



async findOne(email: string) {
  console.log(email, 'string string string')
    const series = await this.users.findOne({email})
    if (!series) {
      throw new NotFoundException('User with this data not available');
    }
    return series;
   }
// async findOne(email: string) {
//     console.log(email, 'looking for user...');
    
//     // 1. Check Redis cache first (1 min TTL)
//     const cached = await this.redisService.get(`user:${email}`);
//     if (cached) {
//       console.log('✅ Cache HIT');
//       return JSON.parse(cached);
//     }

//     console.log('❌ Cache MISS - querying MongoDB');
    
//     // 2. Query database
//     const userDoc = await this.users.findOne({ email }).lean();  // .lean() for plain object
//     if (!userDoc) {
//       throw new NotFoundException('User with this email not available');
//     }

//     // 3. Cache for 60 seconds
//     const user = { ...userDoc, _id: userDoc._id.toString() };  // Clean _id
//     await this.redisService.set(`user:${email}`, JSON.stringify(user), 60);
    
//     return user;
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
 
// async signup(LogInDto) : Promise<{token:string}>{

//   const{firstName,lastName,email,password} = LogInDto
//   const hashedPassword= await bcrypt.hash(password,10);
//   const user = await this.users.create({
//     name: `${firstName} ${lastName}`,
// email,
// password:hashedPassword
//   })
//   const token = this.jwtservice.sign({
//   sub: user._id,
//   email: user.email,
// });
//   return {token};

//  }
  
async create(createUserDto: any) { 
  const createdUser = new this.users(createUserDto);
  return await createdUser.save();
}


  async update(id: string, userData: usersDto) {
        console.log(id,'update api working')
    const series = await this.users
      .findByIdAndUpdate(id, userData)
      .setOptions({ overwrite: true, new: true });
    if (!series) {
      throw new NotFoundException();
    }
    return series;
  }

  async delete(id: string) {
  console.log(id,'delete api working')
    const result = await this.users.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException();
    }
  }
}
