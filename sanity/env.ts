export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';

// We allow these to be undefined so the site can run with mock data
// out of the box. When deploying with a live CMS, set them in .env.
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || '';
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
export const readToken = process.env.SANITY_API_READ_TOKEN || '';
export const studioUrl = '/studio';
