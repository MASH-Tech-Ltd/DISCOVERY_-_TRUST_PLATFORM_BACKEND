import type { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import { ZodError } from 'zod';
import CustomError, { AppError } from './CustomError';
import config from '../config';

export { CustomError, AppError };

export const globalErrorHandler = (
  error: Error | any,
  req: Request,
  res: Response,
  next: NextFunction
): Response | void => {
  // Clean up any uploaded temp files on error
  if (req.file && req.file.path && fs.existsSync(req.file.path)) {
    try {
      fs.unlinkSync(req.file.path);
    } catch (e) {}
  }

  if (req.files) {
    const files = req.files as any[] | { [fieldname: string]: any[] };
    if (Array.isArray(files)) {
      files.forEach((file) => {
        if (file.path && fs.existsSync(file.path)) {
          try {
            fs.unlinkSync(file.path);
          } catch (e) {}
        }
      });
    } else {
      Object.values(files).forEach((fileArray) => {
        fileArray.forEach((file) => {
          if (file.path && fs.existsSync(file.path)) {
            try {
              fs.unlinkSync(file.path);
            } catch (e) {}
          }
        });
      });
    }
  }

  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal Server Error';
  let data = error.data || undefined;

  if (error instanceof ZodError) {
    statusCode = 422;
    message = 'Validation Error';
    data = error.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
  } else if (error instanceof jwt.TokenExpiredError) {
    statusCode = 401;
    message = 'Authentication token expired. Please log in again.';
  } else if (error instanceof jwt.JsonWebTokenError) {
    statusCode = 401;
    message = 'Invalid authentication token.';
  } else if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    data = Object.values((error as mongoose.Error.ValidationError).errors).map((el: any) => ({
      field: el.path,
      message: el.message,
    }));
  } else if (error.code === 11000) {
    statusCode = 409;
    const keyValue = error.keyValue || {};
    const key = Object.keys(keyValue)[0] || 'field';
    const value = keyValue[key] || '';
    message = `Duplicate field value: ${key} '${value}' already exists`;
    data = { field: key, value };
  } else if (error.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ID format for ${error.path}: ${error.value}`;
  }

  if (statusCode >= 500) {
    console.error('💥 Unhandled Error in Global Handler:', error);
  }

  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(data ? { data } : {}),
    ...(config.env === 'development' ? { stack: error.stack } : {}),
  });
};
