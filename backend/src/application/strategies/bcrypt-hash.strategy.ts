import bcrypt from "bcryptjs";
import { env } from "../../config/environment";
import { PasswordHashStrategy } from "../interfaces/password-hash-strategy";

export class BcryptHashStrategy implements PasswordHashStrategy {
  private readonly saltRounds = env.bcryptSaltRounds;

  async hash(plainText: string): Promise<string> {
    return bcrypt.hash(plainText, this.saltRounds);
  }

  async compare(plainText: string, hashed: string): Promise<boolean> {
    return bcrypt.compare(plainText, hashed);
  }
}
