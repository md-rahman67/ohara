import { rateLimit, ipKeyGenerator } from "express-rate-limit";


/** Returns 429 when an IP exceeds five POST /api/auth/login requests in 15 minutes. */

export const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5,
    keyGenerator: (req) => `${ipKeyGenerator(req.ip ?? "")}:${String(req.body?.email ?? "").toLowerCase().trim()}`,
    // Use IP address as the key
    skipSuccessfulRequests: true, // Skip successful requests
    legacyHeaders: true, // Enable the `X-RateLimit-*` headers
    message: {
        message: "Too many requests from this IP, please try again after 15 minutes",
        status: "error",
        statusCode: 429
    }
});