import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "d8j0ntlcm91z4.cloudfront.net", pathname: "/user_3LZ8my4o5R9prXx0ZTCU28u6qVU/**" }],
  },
  async redirects() {
    return [
      // www → dominio sin www (hay que añadir www.maxiloaestheticimplants.com como dominio en Vercel)
      { source: "/:path*", has: [{ type: "host", value: "www.maxiloaestheticimplants.com" }], destination: "https://maxiloaestheticimplants.com/:path*", permanent: true },
      { source: "/:lang(es|en|fr|it|de)/noticias", destination: "/:lang/blog", permanent: true },
      { source: "/noticias", destination: "/es/blog", permanent: true },
    ];
  },
};

export default nextConfig;
