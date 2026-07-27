import type { User } from "../../entity/user.entity";

export interface UserRepository {
  createUser(user: User): Promise<User>;
  getUserByEmail(email: string): Promise<User | null>;
}