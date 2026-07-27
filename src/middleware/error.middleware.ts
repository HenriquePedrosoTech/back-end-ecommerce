import type { Request, Response, NextFunction } from "express";

export function errorMiddleware(err: any, req: Request, res: Response, next: NextFunction) {
  if (err.type === "entity.parse.failed" || err instanceof SyntaxError) {
    return res.status(400).json({ error: "JSON inválido no corpo da requisição." });
  }

  console.error(err);
  return res.status(500).json({ error: err.message || "Erro interno do servidor." });
}