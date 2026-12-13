import type { Config } from "@react-router/dev/config";
import { vercelPreset } from "@vercel/react-router/vite";

const useVercelPreset =
  process.env.VERCEL === "1" || process.env.DEPLOY_TARGET === "vercel";

export default {
  ssr: true,
  future: {
    v8_viteEnvironmentApi: true,
  },
  presets: useVercelPreset ? [vercelPreset()] : [],
} satisfies Config;
