import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "procuracasa-teste",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-13",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*", "!/_next/static/*", "!/*/_next/static/*",
        "!/images/*", "!/social/*", "!/brand.svg", "!/favicon.png",
        "!/logo.png", "!/logo-procuracasa.svg", "!/guia-comprar-casa-portugal.pdf",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
      SUPABASE_URL: bindings.secret(),
      SUPABASE_SECRET_KEY: bindings.secret(),
      ADMIN_PASSWORD: bindings.secret(),
      VINEXT_KV_CACHE: bindings.kv(),
    },
  }),
});
