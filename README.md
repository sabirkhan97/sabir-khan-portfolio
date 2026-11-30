# Sabir Khan — Software Engineer Portfolio

A responsive React + TypeScript + Tailwind CSS portfolio. It is a **100% static frontend** designed for Vercel. There is no backend, API, database, serverless function, GitHub token, or environment variable.

## Run locally

Use Node.js 18.18+ or 20+ (Node 20 LTS recommended):

```bash
npm install
npm run dev
```

## Update projects manually

All project content lives in `data/projects.json`. Add, edit, or remove objects in this file. Each project supports:

```json
{
  "id": "unique-project-id",
  "name": "Project name",
  "image": "https://your-image-url.com/project.jpg",
  "description": "What the project does and what you built.",
  "link": "https://your-live-project.com",
  "tags": ["React", "TypeScript"],
  "featured": true
}
```

The website imports this JSON at build time. After changing it, commit and push your changes to GitHub; Vercel will rebuild and publish the updated portfolio.

## Optional admin page

Click the footer's **All Rights Reserved** text, or visit `/#admin`. Password: `sabir@123`.

This is a static convenience editor, not secure authentication. The password is visible in the frontend bundle. The editor lets you add/edit/delete projects in the browser and downloads an updated `projects.json` file. Replace `data/projects.json` with that downloaded file, then push to GitHub / redeploy to publish changes. It does not directly modify deployed files.

## Vercel deployment

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. No environment variables are required.
