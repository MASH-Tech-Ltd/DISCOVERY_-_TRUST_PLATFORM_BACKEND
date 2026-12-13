import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config';
import { AppError } from '../helpers/globalErrorHandler';

export interface IAuthUser {
  userId: string;
  email: string;
  role: 'customer' | 'merchant' | 'moderator' | 'super_admin';
  merchantId?: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: IAuthUser;
    }
  }
}

export const authMiddleware = (...allowedRoles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      let token: string | undefined = undefined;

      if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
        token = req.headers.authorization.split(' ')[1];
      } else if (req.cookies && (req.cookies.accessToken || req.cookies._token)) {
        token = req.cookies.accessToken || req.cookies._token;
      }

      if (!token) {
        throw new AppError('Authentication required. Please log in.', 401);
      }

      const decoded = jwt.verify(token, config.jwt.accessSecret) as any;

      if (allowedRoles.length > 0 && !allowedRoles.includes(decoded.role)) {
        throw new AppError('Forbidden: You do not have permission to access this resource', 403);
      }

      req.user = {
        userId: decoded.userId || decoded._id || decoded.id,
        email: decoded.email,
        role: decoded.role,
        merchantId: decoded.merchantId,
      };

      next();
    } catch (error) {
      next(error);
    }
  };
};

export const optionalAuthMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let token: string | undefined = undefined;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && (req.cookies.accessToken || req.cookies._token)) {
      token = req.cookies.accessToken || req.cookies._token;
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, config.jwt.accessSecret) as any;
        req.user = {
          userId: decoded.userId || decoded._id || decoded.id,
          email: decoded.email,
          role: decoded.role,
          merchantId: decoded.merchantId,
        };
      } catch (err) {
        // Token invalid, proceed as guest
      }
    }
    next();
  } catch (error) {
    next(error);
  }
};
