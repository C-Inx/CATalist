import { defineConfig } from "vite";

export default defineConfig({
  server: {
    allowedHosts: ["sb-4b0guvqiatfc.vercel.run"],
    proxy: {
      "/api": "http://127.0.0.1:3001"
    }
  }
});
