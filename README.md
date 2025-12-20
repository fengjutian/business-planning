src/
├─ main.ts
├─ app.module.ts

├─ modules/              # 业务模块（核心）
│  ├─ auth/              # 登录 / 权限
│  │  ├─ auth.controller.ts
│  │  ├─ auth.service.ts
│  │  ├─ auth.module.ts
│  │  ├─ dto/
│  │  └─ guards/
│  │
│  ├─ user/              # 用户域
│  │  ├─ user.controller.ts
│  │  ├─ user.service.ts
│  │  ├─ user.module.ts
│  │  ├─ entities/
│  │  └─ dto/
│  │
│  └─ xxx/               # 其他业务
│
├─ common/               # 跨模块通用（强烈推荐）
│  ├─ decorators/
│  ├─ guards/
│  ├─ interceptors/
│  ├─ filters/
│  ├─ pipes/
│  ├─ constants/
│  └─ utils/
│
├─ config/               # 配置中心
│  ├─ app.config.ts
│  ├─ db.config.ts
│  └─ auth.config.ts
│
├─ database/             # 数据库层
│  ├─ prisma/ | typeorm/
│  ├─ database.module.ts
│  └─ migrations/
│
├─ infra/                # 基础设施（日志 / MQ / 缓存）
│  ├─ logger/
│  ├─ redis/
│  └─ queue/
│
└─ shared/               # 可复用的领域能力
   ├─ pagination/
   ├─ response/
   └─ enums/

## 数据库设置

### Prisma 配置

项目使用 Prisma ORM 连接 MySQL 数据库。

### 数据库执行步骤

1. **生成 Prisma 客户端**
   ```bash
   pnpm prisma generate
   ```

2. **创建数据库迁移**
   ```bash
   pnpm prisma migrate dev --name init
   ```

3. **或者直接推送 schema 到数据库（如果数据库已存在）**
   ```bash
   pnpm prisma db push
   ```

### 环境配置

确保 `.env` 文件中的数据库连接字符串正确配置：

```env
DATABASE_URL="mysql://用户名:密码@localhost:3306/数据库名"
```


