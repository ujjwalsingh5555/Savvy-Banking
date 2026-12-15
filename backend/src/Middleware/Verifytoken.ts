import type { Request, Response, NextFunction } from "express";
// Universal Token (example)
const UNIVERSAL_TOKEN = "MicroBanking@2026";
export function verifyToken(req: Request,res: Response,next: NextFunction) 
{
    // Get token from request header
    const token = req.headers.authorization;
    // Check token availability
    if (!token) 
        {
        return res.status(401).json({
            success: false,
            message: "Token is required"
        });
    }
    // Verify token
    if (token !== `Bearer ${UNIVERSAL_TOKEN}`) 
        {
        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
    // Allow request to access controller
    next();
}