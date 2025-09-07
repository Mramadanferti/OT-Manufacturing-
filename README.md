# Fertiglobe OT Manufacturing Site

Static website for Fertiglobe OT Manufacturing roadmap, projects, team, and contact.

## Local Preview
- Open `index.html` in a browser, or use any static server.

## Contact Form (Formspree)
- Update `js/config.js` with your Formspree endpoint:
  - Set `FORM_ENDPOINT` to something like `https://formspree.io/f/xxxxabcd`.
  - If left blank, the form runs in demo mode and shows the captured payload.

## GitHub Pages Deployment
1. Create a repo and push the project to the `main` branch.
2. Add the GitHub Pages workflow (see below) or create it in your repo.
3. In repository settings → Pages, set Source to "GitHub Actions" if needed.

Workflow file path: `.github/workflows/deploy.yml` (already included)

## Azure Static Web Apps (Manual Steps)
- Create a Static Web App in Azure, choose GitHub as the source, and select this repository.
- App location: `/` (root)
- Build presets: `custom` (no build step required)
- Azure creates a workflow. After the first deploy completes, your site URL is available in the Azure portal.

## Structure
- `index.html` – Landing page with roadmap
- `projects.html` – Pilots and initiatives
- `team.html` – Team and champions
- `contact.html` – Contact form and info
- `css/styles.css` – Global styles
- `js/main.js` – Interactions and carousel
- `js/config.js` – Configuration (Formspree + carousel)
- `assets/` – Logo and favicon
