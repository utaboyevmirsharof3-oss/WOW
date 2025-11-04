/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'avatars.githubusercontent.com'],
  },
  i18n: {
    locales: ['en', 'uz', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'ar', 'hi', 'bn', 'tr', 'vi', 'th', 'id', 'pl', 'nl', 'uk', 'ro', 'fa', 'sv', 'cs', 'el', 'he', 'hu', 'fi', 'da'],
    defaultLocale: 'en',
  },
}

module.exports = nextConfig
