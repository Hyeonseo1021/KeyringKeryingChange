import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './features/auth/auth.module';
import { CardsModule } from './features/cards/cards.module';
import { HealthModule } from './features/health/health.module';
import { PortfolioModule } from './features/portfolio/portfolio.module';
import { UsersModule } from './features/users/users.module';
import { DatabaseModule } from './infra/database/database.module';
import { validateEnv } from './infra/config/env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validate: validateEnv,
    }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    PortfolioModule,
    CardsModule,
    HealthModule,
  ],
})
export class AppModule {}
