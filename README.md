# Ayo Akindele: portfolio

My portfolio site: projects, skills and experience, plus an in-page terminal where you can explore my work by typing or by running real SQL.

Built with React, TypeScript, Tailwind CSS and Vite. There is no backend.

## Run it

```bash
npm install
npm run dev        # local site, usually http://localhost:5173
npm run typecheck  # check the types
npm run build      # production files in dist/
```

## Change the content

All text, projects, skills, experience and links are in [`src/content.ts`](src/content.ts). The page, the terminal and the SQL tables all read from it.

- To hide a link's button, leave out its `href`.
- To show a demo login on a project, give it `demo`. Only use a public account.
- To hide a project everywhere, give it `hidden: true`. Remove that line to show it again.
- Replace `public/Ayo-Akindele-CV.pdf` and `public/ayo.jpg` to update the CV and photo, keeping the same file names.
- Project previews are in `public/projects`, in two widths (`<name>-800.webp` and `<name>-1440.webp`, 16:10). A project without an `image` gets a text cover.
- `public/og.png` is the link preview image (1200×630). It has the headline in it, so replace it if the headline changes.
- Colours and fonts for the light and dark themes are in `src/styles/theme.css`. Dark is the default. The terminals are dark in both, with their own colours in the light theme. Motion and texture are in `src/styles/effects.css`.

## How it works

- **Pre-rendering:** a small plugin in `vite.config.ts` renders the page into `index.html`, so the text is there before JavaScript runs.
- **Terminal:** the code is in `src/app/terminal`. Commands are in `commands.tsx`.
- **SQL mode:** runs SQLite in the browser with [sql.js](https://sql.js.org), in a web worker. It downloads only when someone opens `sql`. Queries stop after 5 seconds and show up to 100 rows.

## Deploy

Deployed on Vercel from the root of this repo. The link preview uses the project's main Vercel domain. Set the `SITE_URL` environment variable, such as `https://example.com`, to override it.
