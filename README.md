# Gowri Rohith Chirra

Run npm ci and npm run dev from this folder. Use npm run lint and npm run build before publishing the dist directory. Run npm run preview to inspect the production build.

Career information, the About Me narrative, skills, navigation and public contact fields live in src/portfolio.ts. The six areas of expertise are listed in src/portfolio.ts and described in src/Focus.tsx. Technology names and descriptions are in src/technology.ts. Local brand assets and credits are in public/brands.

To enable an approved resume download, put the PDF in public and set profile.resumeUrl to '/resume.pdf'. Keep contact fields empty until approved.

The orbital hero uses a Canvas 2D projection of a rotating point cloud in src/orbit.ts. The reusable starfield in src/AstralBackground.tsx manages animation, resizing, theme changes and offscreen pausing. Reduced motion draws a static scene. The marquee has independent motion controls.

The default theme is obsidian. New selections persist under grc-appearance. The global theme and hero styles are in src/index.css. The remaining sections use src/portfolio.css. Inter is bundled locally and used throughout the site.
