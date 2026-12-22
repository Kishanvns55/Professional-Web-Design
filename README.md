# Kishan Vishwakarma — React Portfolio Website

A responsive, one-page React + Vite portfolio with 13 scroll sections, smooth navigation, service cards, project portfolio, process, FAQs and contact details.

## Run locally
1. Install Node.js 20 or newer.
2. Extract this ZIP and open the project folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL shown in the terminal.

## Build
Run `npm run build`. The production website is generated in the `dist` folder.

## Publish free on Render (Static Site)
1. Upload this project to a new GitHub repository (upload the files inside this folder, not the ZIP itself).
2. Sign in to Render and choose **New + → Static Site**.
3. Connect your GitHub repository.
4. Use these settings:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Click **Create Static Site**. Render will build and publish the website.

This is a static front-end website. It does not require a paid server, database, or environment variables. Render's free plan and limits can change, so check the current plan details in your Render dashboard.

## Personalise
- Edit text and project details in `src/App.jsx`.
- Edit colors, spacing and responsive styling in `src/styles.css`.
- Replace the portfolio preview image URLs in `src/App.jsx` with your own project screenshots when available.
- Contact links are already configured for email, phone and LinkedIn.

## Notes
- The three portfolio links are presented as projects supplied by the site owner. Their preview images are illustrative thumbnails, not captured screenshots of those websites.
- The contact form opens the visitor's email app with a pre-filled message; no backend or paid form service is needed.
