import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Keep old static-site URLs working so existing links and search results
  // don't break after the move to Next.js.
  async redirects() {
    return [
      { source: "/html/index.html", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/html/:page.html", destination: "/:page", permanent: true },
      { source: "/assets/images/:file*", destination: "/images/:file*", permanent: true },
      { source: "/assets/certificates/:file*", destination: "/certificates/:file*", permanent: true },
      { source: "/Introduction%20to%20Bash-course.pdf", destination: "/certificates/introduction-to-bash.pdf", permanent: true },
      { source: "/Python_for_Cyber.pdf", destination: "/certificates/python-for-cybersecurity.pdf", permanent: true },
      { source: "/network.pdf", destination: "/certificates/networking.pdf", permanent: true },
      { source: "/profile.jpeg", destination: "/images/profile.jpeg", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
