/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "kskhmkqohcmpepkkoqhl.supabase.co" },
    ],
  },
};

export default nextConfig;