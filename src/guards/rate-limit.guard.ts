import { 
  Injectable, 
  ExecutionContext, 
  UnauthorizedException,
  BadRequestException
} from '@nestjs/common';
import { CanActivate } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class RateLimitGuard implements CanActivate {
  private readonly limit = 5;      
  private readonly ttl = 60;       

  constructor(private redisService: RedisService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
 console.log(' fULL request.user:', JSON.stringify(request.user));
  console.log('request.user.email:', request.user?.email);
    const user = request.user; 

    if (!user?.email) {
      throw new UnauthorizedException('User email required JWT token not working');
    }

    const userEmail = user.email;
    const key = `ratelimit:${userEmail}:api`;

    let count = 0;
    const cachedCount = await this.redisService.get(key);
    if (cachedCount) {
      count = parseInt(cachedCount);
    }

    if (count >= this.limit) {
      throw new BadRequestException({
        message: 'Too many requests',
        remaining: 0,
        retryAfter: this.ttl,
      });
    }

    await this.redisService.set(key, (count + 1).toString(), this.ttl);
    
    return true;
  }
}
