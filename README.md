# Xporate Growth — React website

A responsive marketing and web services website converted from the previous HTML/CSS/JS version into React components and Vite. The original sections, work mockups, comparison and footer are preserved. The hero now has a full-bleed animated SVG growth trajectory behind the centered headline, not a chart image or floating card.

## Run locally

Install Node.js 18+ (Node 22 recommended), extract the ZIP, open a terminal inside the project and run:

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal. To produce a deployment bundle: `npm run build`. Deploy `dist/` on a static host or Vercel using Vite defaults. No API keys are needed for the design preview.

## Customize

- `src/App.jsx`: page layout and portfolio details.
- `src/Sections.jsx`: navbar, hero, services, works, comparison, process, FAQ, enquiry and footer.
- `src/GrowthBackground.jsx`: SVG trajectory and clients section; edit `points` for the graph and `clients` for the wordmarks. To add actual logo images, place them in `public/clients/` and set each client's `logo` to `/clients/filename.svg` (or PNG/WebP).
- `src/styles.css`: colors, spacing, responsive rules and animations.

## Launch notes

The client wordmarks and portfolio items are clearly marked illustrative placeholders. Replace them with approved client identities and case studies. The trajectory is decorative, not measured performance data. The enquiry prepares text locally and the newsletter validates input, but neither sends data to a server; connect an approved email or CRM endpoint before launch. Google Fonts load remotely; system font fallbacks are provided. The project uses React state for navigation, selected services, project dialogs and form feedback. FAQ uses native details/summary.

Validation: JSX syntax checked with TypeScript's transpiler. npm installation could not be performed in the build environment because registry DNS access was unavailable, so the production build and live React interactions have not been verified here.
