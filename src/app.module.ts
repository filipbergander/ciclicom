import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CategoriesModule } from './categories/categories.module';
import { UsersModule } from './users/users.module';
import { CyclingProductsModule } from './cycling-products/cycling-products.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [PrismaModule, CategoriesModule, UsersModule, CyclingProductsModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
