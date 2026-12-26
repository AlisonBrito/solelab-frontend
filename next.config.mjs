const isDev = process.env.NODE_ENV === "development";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Liga o Tailwind no Turbopack (veio no projeto original)
  turbopack: {
    rules: {
      "*.css": { as: "*.css", loaders: ["@tailwindcss/turbopack"] },
    },
  },
  images: {
    remotePatterns: [
      // Fotos dos produtos no site publicado (API no Render)
      {
        protocol: "https",
        hostname: "solelab-api.onrender.com",
        pathname: "/images/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/images/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/images/**",
      },
    ],
    // Só em desenvolvimento: o Next 16 bloqueia IPs locais por segurança
    dangerouslyAllowLocalIP: isDev,
  },
};

export default nextConfig;