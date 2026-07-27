import { Router } from "express";
import { pool } from "../database/connection";
import { UserPgRepository } from "../repositories/pg/user.repository";
import { AuthService } from "../services/auth.services";
import { validate } from "../middleware/validate.middleware";
import { registerSchema, loginSchema } from "../schemas/auth.schemas";

const router = Router();
const userRepository = new UserPgRepository(pool);
const authService = new AuthService(userRepository);

router.post("/register", validate(registerSchema, "body"), async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const result = await authService.register(name, email, password, role);
    return res.status(201).json(result);
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
});

router.post("/login", validate(loginSchema, "body"), async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    return res.status(200).json(result);
  } catch (err: any) {
    return res.status(401).json({ error: err.message });
  }
});

export { router as authRouter };