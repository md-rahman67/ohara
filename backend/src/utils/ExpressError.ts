/** Carries an HTTP status code and a message for the error handler. */
class ExpressError extends Error{
    public statusCode: number;

    constructor(statusCode: number, message: string){
        super(message);
        this.statusCode = statusCode;
    }
}

export default ExpressError;