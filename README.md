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


