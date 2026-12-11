# AG Agencies Website

This is the front-end codebase for the AG Agencies website. It is built using modern web standards for a fast, responsive, and beautiful user experience.

## Technology Stack

- **React 19**: Component-based UI library.
- **Vite 6**: Extremely fast build tool and development server.
- **Tailwind CSS 4**: Utility-first CSS framework for styling directly in components.
- **Motion (framer-motion)**: Animation library for smooth micro-interactions.
- **Lucide React**: Beautiful, consistent icon pack.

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

- `index.html`: The entry point. Loads the Google Fonts used by the designs.
- `src/main.tsx`: Where React attaches to the HTML.
- `src/App.tsx`: Picks the active design (A, B or C) and renders the bottom switcher.
- `src/content.ts`: **All text, links, categories, images and form fields.** Edit copy here; every design reads it.
- `src/components/LeadForm.tsx`: The shared buyer / supplier form, styled by each design.
- `src/VariantSwitcher.tsx`: The small sliding menu at the bottom of every page that switches designs.
- `src/variants/`: One folder per design, each with its page component and a `DESIGN.md` describing tokens, layout and the A/B hypothesis:
  - `ledger/` (A), `atelier/` (B), `studio/` (C), `swatch/` (D), `lookbook/` (E), `orderform/` (F), and the animated `loom/` (G), `dispatch/` (H), `fitting/` (I).
- `src/components/`: shared `LeadForm`, `StepForm` (two-step form), `MobileMenu`, and `quote.ts` (category prefill).
- `DESIGNS.md`: The A/B test plan and how the switcher works.

## How to Code / Change Specific Parts

### 1. Changing Text or Content

Open `src/content.ts` and edit the string. All three designs update.

### 2. Changing Colors or Styling

Styling uses **Tailwind CSS** classes inside each variant file in `src/variants/`. The colour and type choices of each design are listed in its `DESIGN.md`.

### 3. Opening a specific design

Add `?v=a` through `?v=i` to the URL, or use the switcher tab at the bottom of the page. The choice is remembered in the browser.

### 4. Updating Images

Image URLs live in `src/content.ts` (the `img(...)` calls). Replace the Unsplash IDs with your own image URLs.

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
