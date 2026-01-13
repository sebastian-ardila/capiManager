# CAPI Manager

Subscription Manager for Composite APIs - A Next.js static application deployed on GitHub Pages.

## Features

- Manage subscription types (Processes, Connectors, Databases)
- Configure subscription modes (ALL, LIVE, TEST, ACCEPTANCE)
- Select and configure Composite APIs (CAPIs)
- Multi-language support (English/Spanish)

## Development

**Prerequisites:** Node.js 18+

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000/capiManager](http://localhost:3000/capiManager) in your browser.

## Build

```bash
npm run build
```

The static output will be generated in the `out` directory.

## Deployment

This project is automatically deployed to GitHub Pages via GitHub Actions when pushing to the `main` branch.

Live URL: https://sebastian-ardila.github.io/capiManager/

## Tech Stack

- Next.js 14 (Static Export)
- React 18
- TypeScript
- Tailwind CSS
- i18next (Internationalization)
- Lucide React (Icons)
