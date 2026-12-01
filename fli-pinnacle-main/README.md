# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Deploying with GitHub and Vercel

Vercel is configured to install dependencies with `npm ci`, run `npm run build`, and publish `dist`. The build also creates the Facilities & Repayment app under the public assets.

Do not upload or deploy this workspace until its seeded employee names, contact details, demo PINs, and any sensitive Facilities & Repayment data have been removed or replaced. This frontend uses demo-only client-side sign-in and browser localStorage; it is not suitable for real employee or financial data without a secured backend and server-side authorization.

To publish from this project directory:

1. After sanitizing the project data, create a GitHub repository. Use a private repository if access should be limited.
2. Initialize and push the project:

   ```powershell
   git init
   git add .
   git commit -m "Prepare FLi Pinnacle for deployment"
   git branch -M main
   git remote add origin https://github.com/<YOUR-ACCOUNT>/<YOUR-REPOSITORY>.git
   git push -u origin main
   ```

3. In Vercel, import that GitHub repository. Use this project directory as the Root Directory; Vercel will read `vercel.json` for the build and output settings.
4. Deploy. No environment variables are currently required.

You can validate the production bundle locally with `npm run build`.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
