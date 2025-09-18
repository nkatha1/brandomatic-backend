import * as dotenv from 'dotenv';         // ✅ Load env variables
dotenv.config();

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors(); // ✅ Allow frontend to access backend (very important)

  await app.listen(process.env.PORT ?? 3001); // Use 3001 for backend
}
bootstrap();
