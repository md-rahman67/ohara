import type {Request, Response, NextFunction} from 'express';
import ExpressError from '../utils/ExpressError.js';

/** Sends the error message as JSON, defaulting to HTTP 500 when no status code is set. */
const errorHandler = (
    err: ExpressError, 
    req: Request, 
    res: Response, 
    next: NextFunction)  => {
        const statusCode = err.statusCode || 500;
        const message = err.message || 'Internal Server Error';

        res.status(statusCode).json({
            status: 'error',
            statusCode,
            message
        });
    };

export default errorHandler;