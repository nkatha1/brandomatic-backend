// src/brand/brand.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { BrandService } from './brand.service';

@Controller('brand')
export class BrandController {
  constructor(private readonly brandService: BrandService) {}

  @Post('generate')
  async generate(@Body() body: { industry: string; tone: string }) {
    const industry = body.industry ?? 'general';
    const tone = body.tone ?? 'creative';
    const ideas = await this.brandService.generateNames(industry, tone);
    return { ideas }; // ✅ Match frontend expectation
  }
}