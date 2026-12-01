# Image Generator

This project uses the Hugging Face Inference API (the current code does not call
Higgsfield).

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `HF_API_TOKEN` to a Hugging Face token
   with permission to use inference providers. Keep `.env` private.
4. Run `npm start` and open <http://localhost:3000>.

The browser files are in `public/`; Vercel serves this directory as static assets.

The browser sends image requests to the local server. The server reads the token
from its environment and calls Hugging Face, so the token is not shipped to the
browser. For deployment, set `HF_API_TOKEN` in the hosting provider's server
environment and serve the app through this server.
