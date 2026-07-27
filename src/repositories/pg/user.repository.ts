import { User } from "../../entity/user.entity";
import type { UserRole } from "../../entity/user.entity";
import type { UserRepository } from "../interfaces/user.repository";

export class UserPgRepository implements UserRepository {
  constructor(private db: any) {}

  async createUser(user: User): Promise<User> {
    const query = `
      INSERT INTO users (id, name, email, password_hash, role)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const result = await this.db.query(query, [
      user.id,
      user.name,
      user.email,
      user.passwordHash,
      user.role,
    ]);
    const row = result.rows[0];
    return User.restore(row.id, row.name, row.email, row.password_hash, row.role as UserRole);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const query = "SELECT id, name, email, password_hash, role FROM users WHERE email = $1";
    const result = await this.db.query(query, [email]);
    if (result.rows.length === 0) return null;

    const row = result.rows[0];
    return User.restore(row.id, row.name, row.email, row.password_hash, row.role as UserRole);
  }
}