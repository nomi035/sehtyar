import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwagger } from './config/swagger.config';
import { ConfigService } from '@nestjs/config';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  setupSwagger(app);
  const port  = app.get(ConfigService).get<number>('PORT') ?? '3000' ;
 app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  await app.listen(port);
  console.log(`Server is running on port ${port}`);

}
bootstrap();
