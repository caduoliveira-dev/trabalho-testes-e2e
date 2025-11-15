import "express-async-errors";
import express from "express";
import swaggerUi from "swagger-ui-express";
import { authRoutes } from "./interfaces/http/routes/auth.routes";
import { errorHandler } from "./interfaces/http/middlewares/error-handler";
import { swaggerDocument } from "./config/swagger";
import { corsMiddleware } from "./config/cors";

const app = express();

app.use(corsMiddleware());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use(
  "/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument, {
    customSiteTitle: "Auth API Docs",
  })
);

app.get("/docs.json", (_req, res) => {
  res.json(swaggerDocument);
});

app.use("/api/auth", authRoutes);

app.use(errorHandler);

export { app };
