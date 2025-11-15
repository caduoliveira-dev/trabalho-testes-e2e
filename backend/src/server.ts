import { app } from './app';
import { env } from './config/environment';
import { connectDatabase } from './config/database';

const bootstrap = async (): Promise<void> => {
  await connectDatabase();

  app.listen(env.port, () => {
    console.log(`🚀 API pronta em http://localhost:${env.port}`);
  });
};

bootstrap().catch((error) => {
  console.error('Falha ao iniciar a aplicação.', error);
  process.exit(1);
});

