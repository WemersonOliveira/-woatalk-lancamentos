
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/", destination: "/aulasaovivo", permanent: true },
      { source: "/blacknovember/superaulas", destination: "/superaulas", permanent: true },
    ];
  },
};

export default nextConfig;
