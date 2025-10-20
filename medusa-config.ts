import { loadEnv, defineConfig, Modules } from "@medusajs/framework/utils";

loadEnv(process.env.NODE_ENV || "development", process.cwd());

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    },

    // 1. Voor Admin Sessies
    redisUrl: "redis://localhost:6379",
  },

  modules: {
    // 2. Voor de Event Bus (werkte al)
    [Modules.EVENT_BUS]: {
      resolve: "@medusajs/event-bus-redis",
      options: {
        redisUrl: "redis://localhost:6379",
      },
    },

    // 3. Voor de Job Queue (met de JUISTE constante)
    [Modules.WORKFLOW_ENGINE]: {
      // <-- DIT IS DE JUISTE NAAM
      resolve: "@medusajs/medusa/workflow-engine-redis",
      options: {
        redis: {
          url: "redis://localhost:6379",
        },
      },
    },
  },
});
