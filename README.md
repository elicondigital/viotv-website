# viotv-website

Website and documentation for the VioTV apps:

- [viotv-launcher](https://github.com/elicondigital/viotv-launcher), an ad-free Android TV / Google TV home screen
- [viotv-remote](https://github.com/elicondigital/viotv-remote), an Android phone remote for Android TV

Live at **https://elicondigital.github.io/viotv-website/**

## Stack

React 19, React Router (hash routing, so deep links work on GitHub Pages), Vite and TypeScript. Plain CSS in `src/styles.css`. There's no backend.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173/viotv-website/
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

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. The Vite `base` is `/viotv-website/`. Change it in `vite.config.ts` if the repo is renamed or you move to a custom domain (use `/` for a custom domain).

## License

MIT © 2026 Elicon Digital
