# Xporate Growth

A responsive React and Vite website for an independent digital growth studio.

## Pages

The website has a homepage and dedicated pages at `/services`, `/work`, `/clients`, `/about`, `/process`, `/faq`, and `/contact`. Navigation uses normal links, so each page has a shareable URL. `vercel.json` sends those routes to the React application on direct visits and refreshes.

## Run locally

Install Node.js 18+ (Node 22 recommended), then run:

```bash
npm install
npm run dev
```

Create a production build with `npm run build`. Vercel installs dependencies and builds from the source; `node_modules/` and `dist/` are intentionally not tracked in Git.

## Content and contact

The projects in **Our work** are illustrative concepts, not verified client case studies. The client page describes the kinds of teams the studio serves and does not claim specific customers or results.

The contact form currently prepares a copyable enquiry in the visitor's browser. It does not send email because no business address or delivery endpoint has been configured. Connect an approved email or CRM endpoint before using it to collect live enquiries.

Edit `src/Sections.jsx` for the original sections and form, `src/Pages.jsx` for interior page content, `src/SiteShell.jsx` for navigation and footer, and `src/styles.css` and `src/pages.css` for visual styles.
