import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 🌐 Global prefix
  app.setGlobalPrefix('api/v1');

  // 📚 Swagger config
  const config = new DocumentBuilder()
    .setTitle('E-Commerce API')
    .setDescription('Clean Architecture E-Commerce API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('docs', app, document);

  const port = process.env.PORT || 8080;
  await app.listen(port);

  const baseUrl = `http://localhost:${port}`;

  // 🚀 PRO LOG OUTPUT
  console.log('=====================================');
  console.log('🚀 E-COMMERCE API STARTED');
  console.log(`📚 SWAGGER: http://localhost:${port}/docs`);
  console.log('=====================================');
}

bootstrap();
