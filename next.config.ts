import type { NextConfig } from "next";

const supabaseHost = process.env.SUPABASE_URL ? new URL(process.env.SUPABASE_URL).hostname : undefined;

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: supabaseHost
      ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }]
      : [],
  },
  // Las imágenes de publicidad se leen del disco en esta ruta: incluirlas en el despliegue.
  outputFileTracingIncludes: {
    "/api/admin/publicidad/[file]": ["./private/publicidad/**"],
  },
};

export default nextConfig;
