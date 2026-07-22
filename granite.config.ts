import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  appName: "roastmeharsh",
  brand: {
    displayName: "팩폭머신",
    primaryColor: "#FF4D4D",
    icon: "https://static.toss.im/appsintoss/61115/506d7dbf-5428-43e1-afc9-9897d2697b79.png",
  },
  web: {
    host: "192.168.35.76",
    port: 5173,
    commands: {
      dev: "vite dev --host",
      build: "vite build",
    },
  },
  permissions: [],
  outdir: "dist",
});
