import cors, { type CorsOptions } from "cors";
import { env } from "./environment";

const buildOriginOption = (): CorsOptions["origin"] => {
  if (env.corsOrigins && env.corsOrigins.length > 0) {
    return env.corsOrigins;
  }

  return "*";
};

export const corsOptions: CorsOptions = {
  origin: buildOriginOption(),
  optionsSuccessStatus: 204,
};

export const corsMiddleware = () => cors(corsOptions);
