import { AuthController } from "../interfaces/http/controllers/auth.controller";
import { AuthService } from "../application/services/auth.service";
import { MongoUserRepository } from "../infrastructure/repositories/user.repository";
import { BcryptHashStrategy } from "../application/strategies/bcrypt-hash.strategy";

let authControllerInstance: AuthController | null = null;

export const makeAuthController = (): AuthController => {
  if (!authControllerInstance) {
    const userRepository = new MongoUserRepository();
    const hashStrategy = new BcryptHashStrategy();
    const authService = new AuthService(userRepository, hashStrategy);
    authControllerInstance = new AuthController(authService);
  }

  return authControllerInstance;
};
