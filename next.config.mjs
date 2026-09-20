import { fileURLToPath } from 'url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sin esto, Turbopack sube buscando el package-lock y termina tomando la
  // carpeta de usuario como raíz del proyecto, porque ahí hay un repo git.
  turbopack: {
    root: fileURLToPath(new URL('.', import.meta.url)),
  },
};

export default nextConfig;
