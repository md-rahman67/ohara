import type { Request, Response, NextFunction } from 'express';
import ExpressError from '../utils/ExpressError.js';

/** Sends the error message as JSON, defaulting to HTTP 500 when no status code is set. */
const errorHandler = (
    err: ExpressError,
    req: Request,
    res: Response,
    next: NextFunction) => {
    const statusCode: number = err.statusCode || 500;
    let message: string = err.message || 'Request failed';

    if (statusCode >= 500) {
        console.error(err);
        message = 'Internal server error';
    }

    res.status(statusCode).json({
        status: 'error',
        statusCode,
        message
    });
};

export default errorHandler;