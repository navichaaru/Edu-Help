import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base path ensures the built dist/ folder works on any static host
// including GitHub Pages subpaths, Netlify, Cloudflare Pages, and Vercel.
export default defineConfig({
  base: "./",
  plugins: [react()]
});
