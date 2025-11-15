import { AppError } from "../../shared/errors/app-error";
import { User } from "../../domain/entities/user.entity";
import { UserRepository } from "../interfaces/user-repository";
import { PasswordHashStrategy } from "../interfaces/password-hash-strategy";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthPayload {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHashStrategy: PasswordHashStrategy
  ) {}

  async register({
    name,
    email,
    password,
  }: RegisterInput): Promise<AuthPayload> {
    const existingUser = await this.userRepository.findByEmail(email);

    if (existingUser) {
      throw new AppError("E-mail já cadastrado.", 400);
    }

    const hashedPassword = await this.passwordHashStrategy.hash(password);
    const user = await this.userRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    return this.toAuthPayload(user);
  }

  async login({ email, password }: LoginInput): Promise<AuthPayload> {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new AppError("Credenciais inválidas.", 401);
    }

    const isPasswordValid = await this.passwordHashStrategy.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      throw new AppError("Credenciais inválidas.", 401);
    }

    return this.toAuthPayload(user);
  }

  private toAuthPayload(user: User): AuthPayload {
    const { id, name, email, createdAt, updatedAt } = user;
    return { id, name, email, createdAt, updatedAt };
  }
}
