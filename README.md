# Melora — complete starter project

A responsive React + Vite starter for the Melora independent-music discovery app.

## Requirements
- Node.js LTS (18 or newer recommended)
- npm

## Run locally
1. Extract this ZIP.
2. Open the extracted `Melora_Complete_Project` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually http://localhost:5173).

## Build for deployment
Run:

```bash
npm run build
```

Vite creates the production website in the `dist` folder.

## Publish with GitHub Pages
This project uses Vite, so GitHub Pages needs a build/deploy workflow; simply uploading the source files does not automatically create a live site. For the easiest first deployment, you can connect the GitHub repository to Vercel and use the defaults:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

The current player controls are a UI prototype. They do not stream real audio yet, and the tracks shown are sample content.
