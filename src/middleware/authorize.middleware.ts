import type { Request, Response, NextFunction } from "express";

// Deve ser usado sempre DEPOIS do authMiddleware, pois depende de req.user
export function authorize(...allowedRoles: Array<"admin" | "customer">) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "Não autenticado." });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Você não tem permissão para acessar este recurso." });
    }

    return next();
  };
}