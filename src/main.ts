import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableCors();
  const port = Number(process.env.PORT || 3005);

  // Ouvir em todas as interfaces, não só localhost
  await app.listen(port, '0.0.0.0');

  console.log(`CMMS backend UP: http://0.0.0.0:${port}/api/health`);
}
bootstrap();
