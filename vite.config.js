import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const srcRoot = path.resolve(__dirname, "./src");
const overlayRoot = path.resolve(__dirname, "./src/_industria-agil-app");

const overlayMap = [
  [
    path.join(srcRoot, "Layout/SideBar-Layout"),
    path.join(overlayRoot, "Layout/SideBar-Layout"),
  ],
  [
    path.join(srcRoot, "Routes/LayoutRoutes.jsx"),
    path.join(overlayRoot, "Routes/LayoutRoutes.jsx"),
  ],
  [
    path.join(srcRoot, "Pages/DashBoard/Default/Default.jsx"),
    path.join(overlayRoot, "Pages/DashBoard/Home.jsx"),
  ],
];

function industriaAgilOverlay() {
  return {
    name: "industria-agil-overlay",
    enforce: "pre",
    async resolveId(source, importer, options) {
      if (!importer) return null;
      const resolved = await this.resolve(source, importer, {
        ...options,
        skipSelf: true,
      });
      if (!resolved?.id) return null;
      const id = resolved.id.split("?")[0];
      for (const [from, to] of overlayMap) {
        if (id === from) return to;
        if (id.startsWith(from + path.sep)) return to + id.slice(from.length);
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [react(), industriaAgilOverlay()],
  define: {
    global: "window",
  },
  resolve: {
    alias: [
      {
        find: path.resolve(__dirname, "./src/Layout/SideBar-Layout"),
        replacement: path.resolve(__dirname, "./src/_industria-agil-app/Layout/SideBar-Layout"),
      },
      {
        find: path.resolve(__dirname, "./src/Routes/LayoutRoutes.jsx"),
        replacement: path.resolve(__dirname, "./src/_industria-agil-app/Routes/LayoutRoutes.jsx"),
      },
      {
        find: path.resolve(__dirname, "./src/Pages/DashBoard/Default/Default.jsx"),
        replacement: path.resolve(__dirname, "./src/_industria-agil-app/Pages/DashBoard/Home.jsx"),
      },
      {
        find: "@",
        replacement: path.resolve(__dirname, "./src"),
      },
    ],
  },
});
