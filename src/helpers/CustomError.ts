class CustomError<T = unknown> extends Error {
  statusCode: number;
  status: 'client Error' | 'server Error';
  isOperationalError: boolean;
  data?: T;

  constructor(
    statusOrMessage: number | string,
    messageOrStatus?: string | number,
    data?: T
  ) {
    let statusCode = 500;
    let message = 'An error occurred';

    if (typeof statusOrMessage === 'number') {
      statusCode = statusOrMessage;
      message = typeof messageOrStatus === 'string' ? messageOrStatus : 'An error occurred';
    } else {
      message = statusOrMessage;
      statusCode = typeof messageOrStatus === 'number' ? messageOrStatus : 400;
    }

    super(message);
    this.statusCode = statusCode;
    this.status = statusCode >= 400 && statusCode < 500 ? 'client Error' : 'server Error';
    this.isOperationalError = statusCode < 500;
    this.data = data;

    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export { CustomError, CustomError as AppError };
export default CustomError;
