import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  // Vous pouvez ajouter d'autres configurations ici plus tard
};

export default withNextIntl(nextConfig);