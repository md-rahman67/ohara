import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import ExpressError from "../utils/ExpressError.js";

/** Verifies the token cookie and passes the user ID to the next handler in res.locals.userId. */
export const protectRoute = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies?.token;

  if (!token) {
    return next(new ExpressError(401, "Please login first"));
  }

  try {
    const secret: string | undefined = process.env.JWT_SECRET;

    if (!secret) {
      return next(new ExpressError(500, "JWT_SECRET is missing"));
    }

    const decoded = jwt.verify(token, secret) as JwtPayload;

    if (typeof decoded === "string" || typeof decoded.userId !== "string") {
      return next(new ExpressError(401, "Invalid token payload"));
    }

    res.locals.userId = decoded.userId;

    next();

  } catch {

    return next(new ExpressError(401, "Invalid or expired token"));

  }
};
