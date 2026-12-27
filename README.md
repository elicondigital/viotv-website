# viotv-website

Website and documentation for the VioTV apps:

- [viotv-launcher](https://github.com/elicondigital/viotv-launcher), an ad-free Android TV / Google TV home screen
- [viotv-remote](https://github.com/elicondigital/viotv-remote), an Android phone remote for Android TV

Live at **https://viotv.elicon.io/**

## Stack

React 19, React Router (hash routing, so deep links work on GitHub Pages), Vite and TypeScript. Plain CSS in `src/styles.css`. There's no backend.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173/
npm run build     # type-check and build to dist/
npm run preview   # serve dist/
```

## Layout

```
src/
  pages/            Home, Launcher, Remote marketing pages
  pages/docs/       one component per docs page
  pages/docs/registry.ts   docs order, titles and sidebar groups
  components/       Layout, CodeBlock, Callout, Toc, TV and phone mockups
  links.ts          repo URLs and source path helpers
```

To add a docs page, create a component in `src/pages/docs/` and add an entry to `registry.ts`. The route, sidebar link and previous/next links come from that entry.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. The site is served from the custom domain `viotv.elicon.io` (see `public/CNAME`), so the Vite `base` is `/`. If you ever drop the custom domain and serve from `elicondigital.github.io/viotv-website/`, change `base` in `vite.config.ts` to `/viotv-website/`, or the page will load blank.

## License

MIT © 2026 Elicon Digital
