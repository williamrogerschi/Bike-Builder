// Local dev talks to your own server; the deployed site talks to Render.
// TODO: swap in the real Render URL once the service is created.
const BASE_URL = import.meta.env.PROD
    ? 'https://RENDER-URL-GOES-HERE.onrender.com/'
    : 'http://localhost:3001/'

export { BASE_URL }
