import { User } from "../../domain/entities/user.entity";

export interface UserRepository {
  create(data: {
    name: string;
    email: string;
    password: string;
  }): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
}
