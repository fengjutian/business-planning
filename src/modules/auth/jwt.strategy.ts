// modules/auth/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // 从 Bearer token 获取
      ignoreExpiration: false, // 不忽略过期
      secretOrKey: configService.get<string>('JWT_SECRET') || 'secretKey', // 从 env 获取
    });
  }

  validate(payload: { sub: number; username: string; roles?: string[] }) {
    /**
     * payload 通常结构：
     * {
     *   sub: 1,             // 用户ID
     *   username: 'admin',  // 用户名
     *   roles: ['admin']    // 用户角色
     * }
     */

    if (!payload?.sub) {
      throw new UnauthorizedException('Invalid token payload');
    }

    // 这里返回的对象会注入到 @Request() req.user
    return {
      userId: payload.sub,
      username: payload.username,
      roles: payload.roles ?? [],
    };
  }
}
