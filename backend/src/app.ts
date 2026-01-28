import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import routes from "./routes";
import { env } from "./lib/env";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";
import { activityLogger } from "./middleware/activityLogger";

const app = express();

const corsOptions = {
  origin: env.allowedOrigins.length > 0 
    ? env.allowedOrigins 
    : ["http://localhost:8080", "http://localhost:5173", "http://localhost:3000"],
  credentials: true,
};

app.use(helmet());
app.use(cors(corsOptions));
app.use("/api/v1/payments/webhook", express.raw({ type: "application/json" }));
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));
app.use(activityLogger);

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/v1", routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
