import app from './app';
import config from './config';
import { connectDatabase } from './database';
import http from 'http';

const startServer = async () => {
  await connectDatabase();

  const server = http.createServer(app);

  server.listen(config.port, () => {
    console.log(`🚀 Discovery & Trust Platform API running on port ${config.port} in ${config.env} mode`);
    console.log(`🔗 API Base: ${config.appUrl}${config.apiPrefix}`);
  });

  const exitHandler = () => {
    if (server) {
      server.close(() => {
        console.log('Server closed gracefully');
        process.exit(1);
      });
    } else {
      process.exit(1);
    }
  };

  const unexpectedErrorHandler = (error: unknown) => {
    console.error('💥 Unexpected Server Error:', error);
    exitHandler();
  };

  process.on('uncaughtException', unexpectedErrorHandler);
  process.on('unhandledRejection', unexpectedErrorHandler);

  process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down gracefully...');
    if (server) {
      server.close();
    }
  });
};

startServer();
// Server initialization
