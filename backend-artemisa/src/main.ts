import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const allowedOrigins = [
    'https://artemisa-three.vercel.app',
    'https://artemisa-deco-hogar-ten.vercel.app/', // Asegurate de que esté el dominio real de Artemisa en Vercel
    'http://localhost:5173',
  ];

  app.enableCors({
    origin: allowedOrigins,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const port = process.env.PORT || 3000;
  await app.listen(port, '0.0.0.0');

  console.log(`CORS habilitado para: ${allowedOrigins.join(', ')}`);
  console.log(`Servidor corriendo en el puerto ${port}`);
}
bootstrap();