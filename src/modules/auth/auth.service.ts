// modules/auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

// import * as PrismaPkg from '@prisma/client';
// const { PrismaClient } = PrismaPkg;

@Injectable()
export class AuthService {
  private prisma = new PrismaClient({
    accelerateUrl: process.env.PRISMA_ACCELERATE_URL || 'https://accelerate.prisma.io',
  });

  constructor(private readonly jwtService: JwtService) {}

  /**
   * 验证用户账号密码
   * @param username 用户名
   * @param password 密码（明文）
   * @returns 用户信息或 null
   */
  async validateUser(username: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { username } });

    if (!user) return null;

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) return null;

    // 返回给 JWT payload 使用
    return {
      userId: user.id,
      username: user.username,
      roles: user.roles ? user.roles.split(',') : [],
    };
  }

  /**
   * 登录生成 JWT
   * @param user 用户信息
   * @returns JWT access token
   */
  login(user: { userId: number; username: string; roles: string[] }) {
    const payload = {
      sub: user.userId,
      username: user.username,
      roles: user.roles,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  /**
   * 注册用户
   * @param username 用户名
   * @param password 密码（明文）
   * @param roles 角色数组
   */
  async register(
    username: string,
    password: string,
    roles: string[] = ['user'],
  ) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await this.prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        roles: roles.join(','),
      },
    });

    return {
      userId: newUser.id,
      username: newUser.username,
      roles: newUser.roles ? newUser.roles.split(',') : [],
    };
  }
}
