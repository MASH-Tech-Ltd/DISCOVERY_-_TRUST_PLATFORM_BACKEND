import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import hpp from 'hpp';
import mongoSanitize from 'express-mongo-sanitize';
import config from './config';
import routes from './routes';
import { globalErrorHandler } from './helpers/globalErrorHandler';
import { notFound } from './middleware/notFound';
import { globalRateLimiter } from './middleware/rateLimiter';

const app: Application = express();

app.set('trust proxy', 1);

// Strict CORS setup
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || config.corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`), false);
    },
    credentials: true,
  })
);

app.use(helmet());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser(config.jwt.cookieSecret));

if (config.env === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
  app.use(globalRateLimiter);
}

// Data sanitization against NoSQL query injection
app.use((req, res, next) => {
  if (req.body) mongoSanitize.sanitize(req.body);
  if (req.params) mongoSanitize.sanitize(req.params);
  if (req.query) mongoSanitize.sanitize(req.query as Record<string, unknown>);
  next();
});

// Prevent HTTP parameter pollution
app.use(hpp());

// API Routes
app.use(config.apiPrefix, routes);

// Ping endpoint
app.get('/ping', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', service: 'Discovery API', time: new Date() });
});

// 404 handler
app.use(notFound);

// Global Error Handler
app.use(globalErrorHandler);

export default app;
