import mongoose from "mongoose";
import { env } from "./environment";

mongoose.set("strictQuery", true);

export const connectDatabase = async (
  uri = env.mongoUri
): Promise<typeof mongoose> => {
  try {
    return await mongoose.connect(uri);
  } catch (error) {
    console.error("Erro ao conectar no MongoDB:", error);
    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  await mongoose.disconnect();
};
