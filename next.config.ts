const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/u/**",
      },
      //https://cdn.discordapp.com/avatars/844971294743199804/86d1ca2de805abb90957ed3630f46e82.png
      {
        protocol: "https",
        hostname: "cdn.discordapp.com", //
        pathname: "/avatars/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.dicebear.com",
        pathname: "/**",
      },
    ],
    dangerouslyAllowSVG: true,
    // 👇 MAIN FIX
    unoptimized: true,
  },
};

export default nextConfig;
