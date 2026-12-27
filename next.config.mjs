/** @type {import('next').NextConfig} */
const config = {
  output: 'standalone',
  outputFileTracingRoot: import.meta.dirname,
  agentRules: false,
  turbopack: {
    root: import.meta.dirname,
  },
};

export default config;
