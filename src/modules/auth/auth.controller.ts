// modules/auth/auth.controller.ts
// 认证控制器 - 处理用户认证相关接口
import { Controller, Post, Body, UseGuards, Get, Request } from '@nestjs/common';

/**
 * 认证请求类型定义
 * 扩展 NestJS 的 Request 类型，添加用户信息属性
 */
type AuthenticatedRequest = Request & {
  user: {
    userId: number;      // 用户ID
    username: string;    // 用户名
    roles: string[];     // 用户角色列表
  };
};

import { AuthService } from './auth.service';                    // 认证服务
import { LoginDto } from './dto/login.dto';                      // 登录数据传输对象
import { JwtAuthGuard } from './guards/jwt-auth.guard';         // JWT认证守卫
import { Roles } from './decorators/roles.decorator';            // 角色装饰器
import { RolesGuard } from './guards/roles.guard';               // 角色守卫
import { Role } from './roles.enum';                             // 角色枚举
import { UnauthorizedException } from '@nestjs/common';          // 未授权异常

/**
 * 认证控制器
 * 处理用户登录、权限验证等认证相关功能
 * 路由前缀: /api/auth
 */
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  /**
   * 用户登录接口
   * @param loginDto - 登录信息 (用户名和密码)
   * @returns 包含访问令牌的响应对象
   * @throws UnauthorizedException - 当用户名或密码错误时抛出
   */
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    // 验证用户凭据
    const user = await this.authService.validateUser(loginDto.username, loginDto.password);
    
    // 如果用户不存在或密码错误，抛出未授权异常
    if (!user) throw new UnauthorizedException();
    
    // 生成并返回JWT令牌
    return this.authService.login(user);
  }

  /**
   * 管理员专用接口
   * 需要JWT认证和ADMIN角色权限
   * @param req - 认证后的请求对象，包含用户信息
   * @returns 管理员专用数据
   */
  @UseGuards(JwtAuthGuard, RolesGuard)  // 使用JWT认证守卫和角色守卫
  @Roles(Role.ADMIN)                     // 要求ADMIN角色权限
  @Get('admin')
  getAdminData(@Request() req: AuthenticatedRequest) {
    return { 
      msg: 'Only admin can access', 
      user: req.user  // 返回当前用户信息
    };
  }

  /**
   * 获取用户个人信息接口
   * 需要有效的JWT令牌
   * @param req - 认证后的请求对象
   * @returns 当前用户信息
   */
  @UseGuards(JwtAuthGuard)  // 使用JWT认证守卫
  @Get('profile')
  getProfile(@Request() req: AuthenticatedRequest) {
    return { 
      user: req.user  // 返回当前用户信息
    };
  }
}
