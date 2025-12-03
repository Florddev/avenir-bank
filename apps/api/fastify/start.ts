import { createApp } from '@avenir-bank/infrastructure-fastify'

const app = createApp()

const start = async () => {
  try {
    await app.listen({ 
      port: Number(process.env.PORT) || 3000,
      host: '0.0.0.0' 
    })
    console.log('🚀 Fastify API démarrée sur le port 3000')
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()
