import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, UserRole } from "../entity/user.entity";
import type { UserRepository } from "../repositories/interfaces/user.repository";

const JWT_SECRET = process.env.JWT_SECRET || "asdf1234!@";
const JWT_EXPIRES_IN = "8h";

export interface AuthResult {
  token: string;
  user: { id: string; name: string; email: string; role: UserRole };
}

export class AuthService {
  constructor(private userRepository: UserRepository) {}

  async register(name: string, email: string, password: string, role: UserRole = "customer"): Promise<AuthResult> {
    const existing = await this.userRepository.getUserByEmail(email);
    if (existing) throw new Error("Email already in use");

    const passwordHash = await bcrypt.hash(password, 10);
    const user = User.create(name, email, passwordHash, role);
    const created = await this.userRepository.createUser(user);

    return this.buildAuthResult(created);
  }

  async login(email: string, password: string): Promise<AuthResult> {
    const user = await this.userRepository.getUserByEmail(email.trim().toLowerCase());
    if (!user) throw new Error("Invalid credentials");

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) throw new Error("Invalid credentials");

    return this.buildAuthResult(user);
  }

  private buildAuthResult(user: User): AuthResult {
    const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    return {
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    };
  }
}