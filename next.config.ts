import type { NextConfig } from "next"
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.100.254",
    "192.168.100.188",
    "192.168.8.204",
    "10.87.111.34",
  ],
}
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
