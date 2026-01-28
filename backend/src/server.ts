import dotenv from "dotenv";
import app from "./app";
import { env } from "./lib/env";

dotenv.config();

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`🚀 Backend server running on http://localhost:${env.port}`);
  console.log(`📊 Health check: http://localhost:${env.port}/health`);
  console.log(`🔗 API base: http://localhost:${env.port}/api/v1`);
});
