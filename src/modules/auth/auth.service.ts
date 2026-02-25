import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import TokenPayload from '../../interface/tokenpayload.interface';
import MongoError from '../../utils/mongoerror.enum';
import {UserService} from '../users/users.service';
import { IsEmail } from 'class-validator';
import { Users } from 'src/schemas/users.schema';
import { create } from 'domain';
import { NotFoundException } from '@nestjs/common';
import LogInDto from 'src/dto/login.dto';
import SignInDto from 'src/dto/signin.dto'



@Injectable()
export class authService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UserService, 

    private readonly configService: ConfigService,
  ) {}

  async signup(logindto) : Promise<{token:String;user: any }>{
  
    const{firstname,lastname,email,password} = logindto
    const hashedPassword= await bcrypt.hash(password,10);
    const user =  await this.usersService.create({
  // name:`${firstname} ${lastname}`,
  firstname : firstname,
  lastname : lastname,
  email,
  password:hashedPassword
    }
  )
    const userObj = user.toObject();
  
  const cleanUser = {
    ...userObj,
    _id: userObj._id.toString(), 
  };

    const token = this.jwtService.sign({id:user})
    const { password: _, ...userWithoutPassword } = cleanUser;

    return {token, user: userWithoutPassword}
  
  }
async signin(SignInDto): Promise<string> {
    const { email, password } = SignInDto;
    const user = await this.usersService.findOne(email);
    
  
    const isPasswordValid = await bcrypt.compare(password,user.password);
    if (!isPasswordValid) {
      
      throw new NotFoundException('Invalid credentials');
    }
    
    const token = this.jwtService.sign({ id:user });


    return token;
    


}
}