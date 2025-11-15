import { User } from "../../domain/entities/user.entity";
import { UserRepository } from "../../application/interfaces/user-repository";
import { UserDocument, UserModel } from "../models/user.model";

export class MongoUserRepository implements UserRepository {
  async create(data: {
    name: string;
    email: string;
    password: string;
  }): Promise<User> {
    const user = await UserModel.create(data);
    return this.mapToDomain(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await UserModel.findOne({ email }).exec();
    return user ? this.mapToDomain(user) : null;
  }

  private mapToDomain(user: UserDocument): User {
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      password: user.password,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
