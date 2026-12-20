# AG Agencies Website

This is the front-end codebase for the AG Agencies website. It is built using modern web standards for a fast, responsive, and beautiful user experience.

## Technology Stack

- **React 19**: Component-based UI library.
- **Vite 6**: Extremely fast build tool and development server.
- **Tailwind CSS 4**: Utility-first CSS framework for styling directly in components.
- **Motion (framer-motion)**: Animation library for smooth micro-interactions.
- **Fabric Kit**: Cloth-physics components (map, card stack, zipper, pull cord), copied into `src/components/fabricui/`.

## How to Start the Local Server

1. **Install Node.js**: Ensure you have Node.js installed on your computer.
2. **Install Dependencies**: Open a terminal in the `agagencies` folder and run:

   ```bash
   npm install
   ```

3. **Start Development Server**:

   ```bash
   npm run dev
   ```

   *The server will start, typically at `http://localhost:3000`. Open this URL in your web browser to view the site.*

## Project Structure (What Does What?)

- `index.html`: The entry point. Loads the fonts, sets the theme before the page shows, and holds the loading screen.
- `src/App.tsx`: Starts the page.
- `src/Site.tsx`: The page. All sections are in this file.
- `src/content.ts`: **All text, links, categories, images and form fields.** Edit copy here.
- `src/index.css`: Colours for the light theme and the dark theme, and the Fabric Kit theme.
- `src/theme.ts`: The light / dark switch. The choice is kept in the browser.
- `src/components/`: `Logo`, `LeadForm`, `MobileMenu`, `InView`, `quote.ts` (category prefill), and `fabricui/` (Fabric Kit).
- `src/effects/`: `DeliveryMap` (India cloth map) and `Globe` (dot globe).
- `src/lib/`: The engines of Fabric Kit (`fabricui/`) and glyph-3d (`glyph3d/`, licence in `NOTICE.md`).
- `public/img/`: The photos, as WebP files.
- `public/film/`: The brand film. Its source is in `film/` (see `film/README.md` to build it again).
- `public/papercraft/`: The paper pop-up scene. It is a separate small page that the site shows in a frame.
- `DESIGN.md`: Colours, type, layout and the list of effects.

## How to Code / Change Specific Parts

### 1. Changing Text or Content

Open `src/content.ts` and edit the string. Two exceptions: the texts on the back of the map are in
`src/lib/fabricui/map-engine.js`, and the texts in the film are in `film/film.py`.

### 2. Changing Colors or Styling

The colours are variables at the top of `src/index.css`, one set for each theme. Layout uses **Tailwind CSS**
classes in `src/Site.tsx`.

### 3. Updating Images

Put a WebP file in `public/img/` and use its name in an `img('name')` call in `src/content.ts`.
The current photos are from Pexels (free licence). The outline of India on the map is from Natural Earth
(public domain). The outline in the film is from Survey of India boundaries.

## Hosting and Deployment

This is a static site, meaning it does not rely on a complex backend server. You can host it almost anywhere for free or very cheap!

**GitHub Pages (already set up):** every push to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes it at `https://<owner>.github.io/agagencies/`.

**Other Free Hosts:**

- **Vercel**: (Easiest) Connect your GitHub repository to Vercel, and it will deploy automatically.
- **Netlify**: Similar to Vercel, very easy to use with GitHub.
- **GitHub Pages**: Free hosting directly within a GitHub repository.

**How to create a production build:**
If you need to upload the files manually to a web host (like cPanel, HostGator, GoDaddy):

1. In your terminal, run:

   ```bash
   npm run build
   ```

2. This creates a folder named `dist`.
3. Take all the files *inside* the `dist` folder and upload them to your web host's `public_html` or root directory. Your website is now live!
