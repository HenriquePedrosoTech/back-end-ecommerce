import type { Request, Response, NextFunction } from "express";
import type { ZodSchema } from "zod";

type Target = "body" | "params" | "query";

export function validate(schema: ZodSchema, target: Target = "body") {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req[target]);

        if (!result.success) {
            return res.status(400).json({ error: result.error.flatten() });
        }

        Object.defineProperty(req, target, {
            value: result.data,
            writable: true,
            configurable: true,
        });
        next();
    };
}