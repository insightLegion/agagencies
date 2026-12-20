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
- `src/content.ts`: **All text, links and form fields.** Edit copy here.
- `src/data/`: Products, extra sections, top-of-page text, photos and contact details. The admin page edits these files.
- `public/admin/`: The admin page and its settings.
- `src/index.css`: Colours for the light theme and the dark theme, and the Fabric Kit theme.
- `src/theme.ts`: The light / dark switch. The choice is kept in the browser.
- `src/components/`: `Logo`, `LeadForm`, `MobileMenu`, `ProductDeck` (the cards at the top), `InView`, `quote.ts` (category prefill), and `fabricui/` (Fabric Kit).
- `src/effects/`: `DeliveryMap` (India cloth map) and `Globe` (dot globe).
- `src/lib/`: The engines of Fabric Kit (`fabricui/`) and glyph-3d (`glyph3d/`, licence in `NOTICE.md`).
- `public/img/`: The photos, as WebP files.
- `brand/`: Brand assets for use outside the site: logos, colours, fonts and photos. See `brand/README.md`.
- `public/film/`: The brand film. Its source is in `film/` (see `film/README.md` to build it again).
- `public/papercraft/`: The paper pop-up scene. It is a separate small page that the site shows in a frame.
- `DESIGN.md`: Colours, type, layout and the list of effects.

## The Admin Page (`/admin`)

The admin page changes the site without code. It can do these things:

- Add, change, remove and reorder **products**. Each product is one colour band with a photo.
- Add, change, remove and reorder **extra sections**. They show after "Who we are".
- Replace the **photos** of the products, the sections and the partner section. The product photos also show on the
  cards at the top of the page.
- Change the top heading and text, the contact details and the photo credit line.

It is [Sveltia CMS](https://sveltiacms.app/), loaded from a CDN by `public/admin/index.html`. Its settings are in
`public/admin/config.yml`. It has no server and no database. It writes to `src/data/*.json` and `public/img/` in
this GitHub repository.

### Use it on the live site

1. Open `https://<your-site>/admin/`.
2. Click "Sign In Using Access Token". The dialog has a link that makes the token on GitHub.
   For a fine-grained token, give it this repository only, with "Contents: Read and write".
3. Edit and click Save. Each save is a commit to the `main` branch.
4. Wait for the host (Vercel) to build the site again. This usually takes about one minute.

Only a person with write access to the repository can sign in. The token stays in that browser. Use a private computer.

### Use it on your computer

1. Run `npm run dev` and open `http://localhost:3000/admin/` in Chrome or Edge.
2. Click "Work with Local Repository" and select this project folder.
3. Edit and save. The files in the folder change at once. Commit them with git.

### Limits

- Uploaded photos are changed to WebP and made at most 1600 px wide.
- A product band with the colour `#0B2A7A` (the brand blue) follows the light / dark theme. Other colours stay the same.
- The film and the paper scene do not change when you add a product.
- The text of the other sections is in `src/content.ts`.

## How to Code / Change Specific Parts

### 1. Changing Text or Content

Use the admin page for products, extra sections, photos and contact details. For other text, open
`src/content.ts` and edit the string. Two exceptions: the texts on the back of the map are in
`src/lib/fabricui/map-engine.js`, and the texts in the film are in `film/film.py`.

### 2. Changing Colors or Styling

The colours are variables at the top of `src/index.css`, one set for each theme. Layout uses **Tailwind CSS**
classes in `src/Site.tsx`.

### 3. Updating Images

Use the admin page. It puts the file in `public/img/` and writes its path to `src/data/`.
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
