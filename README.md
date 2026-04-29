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

- `index.html`: The main entry point of the application.
- `src/main.tsx`: The initialization file where React attaches to the HTML.
- `src/App.tsx`: The root React component. It manages the layout and includes all the primary sections of the landing page.
- `src/index.css`: The global CSS file where Tailwind is imported and custom global styles (like scrollbar hiding) are defined.
- `src/components/`: Contains all reusable sections of the website:
  - `Navbar.tsx`: The top navigation bar (handles desktop and mobile menus).
  - `Hero.tsx`: The main visual header at the top of the page.
  - `About.tsx`: "Who We Are" text.
  - `Products.tsx`: The grid of product categories offered.
  - `BuyerForm.tsx`: The form section for bulk buyers.
  - `SupplierForm.tsx`: The form section for supply chain partners.
  - `Footer.tsx`: The bottom footer with links and contact info.

## How to Code / Change Specific Parts

### 1. Changing Text or Content

Open the respective component in `src/components/` (e.g., if you want to change the text in the Hero section, open `Hero.tsx`) and simply modify the text or HTML/JSX tags.

### 2. Changing Colors or Styling

Styling uses **Tailwind CSS**. You'll see classes like `bg-amber-500` (background color) or `text-slate-300` (text color). You can change these classes directly on the elements.
*Tip: Look up the Tailwind CSS documentation if you want to find an exact color shade.*

### 3. Modifying Navigation Links

If you want to add a new section, you must:

- Add a new `<section id="your-new-id">` in `App.tsx` or its own component.
- In `Navbar.tsx`, add the link to the `navLinks` array:
  `{ name: 'New Section', href: '#your-new-id' }`

### 4. Updating Images

Find the `<img>` tags or `backgroundImage` URLs in the components and replace the generic `unsplash.com` links with the direct link to your own images.

## Hosting and Deployment

This is a static site, meaning it does not rely on a complex backend server. You can host it almost anywhere for free or very cheap!

**Recommended Free Hosts:**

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
