export type UserRole = "admin" | "customer";

export class User {
  private constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly passwordHash: string,
    public readonly role: UserRole,
  ) {}

  static create(name: string, email: string, passwordHash: string, role: UserRole = "customer"): User {
    if (!name || name.trim().length < 3) throw new Error("Name must be at least 3 characters long");
    if (!email || !email.includes("@")) throw new Error("Invalid email");
    return new User(crypto.randomUUID(), name.trim(), email.trim().toLowerCase(), passwordHash, role);
  }

  static restore(id: string, name: string, email: string, passwordHash: string, role: UserRole): User {
    return new User(id, name, email, passwordHash, role);
  }
}