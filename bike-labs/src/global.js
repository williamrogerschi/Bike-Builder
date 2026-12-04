// Local dev talks to your own server; the deployed site talks to Render.
const BASE_URL = import.meta.env.PROD
    ? 'https://bike-builder-2xlr.onrender.com/'
    : 'http://localhost:3001/'

export { BASE_URL }
