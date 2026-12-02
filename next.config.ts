import type { NextConfig } from "next";

// The generator is a client-side app with no server of its own: every name is
// built in the browser, there are no API routes and no data fetching. So it
// ships as a static export — `next build` writes plain HTML/CSS/JS into out/,
// which GitHub Pages serves directly.
//
// GitHub Pages serves a project site from a sub-path (/name-generator), so
// every asset URL needs that prefix. The docs are explicit that basePath is
// baked into the client bundle at build time and cannot be changed without
// rebuilding, which is why it comes from the environment rather than being
// hardcoded: the Pages workflow sets it, and `next dev` leaves it empty and
// keeps serving at the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
};

export default nextConfig;
