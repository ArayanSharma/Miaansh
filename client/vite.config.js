import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

function robots() {
  let source;
  return {
    name: "website-robots",
    apply: "build",
    configResolved(config) {
      const env = loadEnv(config.mode, config.root);
      if (config.mode !== "production" || env.VITE_ALLOW_INDEXING !== "true") return;
      const site = new URL(env.VITE_SITE_URL);
      if (site.protocol !== "https:" || /^(localhost|127\.|\[::1\])/.test(site.hostname)) {
        throw new Error("Indexing requires an approved public HTTPS site URL");
      }
      source = [
        "User-agent: *", "Allow: /", "Disallow: /admin", "Disallow: /login",
        "Disallow: /api/", "Allow: /api/v1/sitemap.xml",
        "Sitemap: " + site.origin + "/api/v1/sitemap.xml", "",
      ].join("\n");
    },
    generateBundle() {
      if (source) this.emitFile({ type: "asset", fileName: "robots.txt", source });
    },
  };
}

export default defineConfig({
  plugins: [
    robots(),
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      "@": fileURLToPath(
        new URL("./src", import.meta.url)
      ),
    },
  },

  server: {
    port: 5173,
    strictPort: true,
  },

  preview: {
    port: 5173,
    strictPort: true,
  },
});
