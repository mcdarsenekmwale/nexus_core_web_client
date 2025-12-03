
  /** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
      appDir: true,
    },
    env: {
        CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
        API_GATEWAY_URL: process.env.API_GATEWAY_URL
    },
   
  }
  
  module.exports = nextConfig