import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";

export const protectRoute = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies?.token;

  if (!token) {

    res.status(401).json({
      message: "Please login first",
    });

    return;
  }

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {

      res.status(500).json({
        message: "server configuration error: JWT_SECRET is not set",
      });

      return;
    }

    const decoded = jwt.verify(token, secret) as JwtPayload;

    if(typeof decoded === "string" || typeof decoded.userId !== "string") {

      res.status(401).json({
        message: "Invalid token payload",
      });
      
      return;
    }

    // We'll use this user ID in protected controllers.
    res.locals.userId = decoded.userId;

    next();

  } catch {

    res.status(401).json({
      message: "Invalid or expired token",
    });

  }
};
