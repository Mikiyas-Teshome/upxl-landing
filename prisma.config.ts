import { existsSync } from "node:fs";

import { config } from "dotenv";
import { defineConfig } from "prisma/config";

if (existsSync(".env.local")) {
  config({ path: ".env.local" });
}
config();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
});
