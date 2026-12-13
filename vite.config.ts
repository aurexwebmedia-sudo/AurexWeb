import path from "node:path";
import { fileURLToPath } from "node:url";

import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type PluginOption } from "vite";

const appDir = path.dirname(fileURLToPath(import.meta.url));
const reactPath = path.resolve(appDir, "node_modules/react");
const reactDomPath = path.resolve(appDir, "node_modules/react-dom");

const deployTarget = process.env.DEPLOY_TARGET ?? "node";
// Node + Vercel share the Node SSR externals path; only Cloudflare differs.
const isNodeDeploy = deployTarget !== "cloudflare";

const nodeSsrExternals = [
  "react",
  "react-dom",
  "react-dom/server",
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
  "react-router",
];

export default defineConfig(async (): Promise<Record<string, unknown>> => {
  const plugins: PluginOption[] = [];

  if (deployTarget === "cloudflare") {
    const { cloudflare } = await import("@cloudflare/vite-plugin");
    plugins.push(cloudflare({ viteEnvironment: { name: "ssr" } }));
  }

  plugins.push(tailwindcss(), reactRouter());

  return {
    plugins,
    define: {
      "import.meta.env.VITE_SITE_URL": JSON.stringify(
        process.env.SITE_URL ?? process.env.VITE_SITE_URL ?? "http://localhost:5173",
      ),
    },
    resolve: {
      dedupe: ["react", "react-dom", "react-router"],
      alias: {
        "~": path.resolve(appDir, "app"),
        ...(isNodeDeploy
          ? {}
          : {
              react: reactPath,
              "react-dom": reactDomPath,
            }),
      },
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "react-router",
      ],
      exclude: ["motion"],
    },
    ssr: {
      ...(isNodeDeploy ? { external: nodeSsrExternals } : {}),
    },
    ...(isNodeDeploy
      ? {
          environments: {
            ssr: {
              resolve: {
                external: nodeSsrExternals,
              },
            },
          },
        }
      : {}),
    server: {
      watch: {
        ignored: ["**/build/**"],
      },
    },
  };
});
