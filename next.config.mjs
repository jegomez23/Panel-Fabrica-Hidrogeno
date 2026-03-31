/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

  images: {
    remotePatterns: [

      { protocol: 'https', hostname: 'www.lavozdepuertollano.es' }, // Añade este
    ],
  }
}


export default nextConfig;
