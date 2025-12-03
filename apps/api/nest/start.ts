import { NestFactory } from '@nestjs/core'
import { AppModule } from '@avenir-bank/infrastructure-nest'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  await app.listen(process.env.PORT || 3001)
  console.log('🚀 NestJS API démarrée sur le port 3001')
}
bootstrap()
