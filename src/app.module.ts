import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BrandController } from './brand/brand.controller';
import { BrandService } from './brand/brand.service';

@Module({
  imports: [],
  controllers: [AppController, BrandController],
  providers: [AppService, BrandService],
})
export class AppModule {}
