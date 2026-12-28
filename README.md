# Youssef Rashad

A static developer portfolio for [yoosef-rashad.github.io](https://yoosef-rashad.github.io/). The repository root is the publication directory. GitHub Pages can serve it directly without a build step, package installation or environment variables.

## Local preview

Run the following from the repository root, then visit [localhost:3000](http://localhost:3000/).

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

The clipboard buttons require HTTPS or localhost. The email links work through the visitor’s mail client. GitHub Pages serves `404.html` for missing routes. A basic Python server can display it directly at `/404.html`.

## Maintenance

- Edit the copy, navigation, metadata and all three project studies in `index.html`. The case studies are also available inline when JavaScript is disabled.
- Keep the project IDs and study IDs stable. The public fragment links are `#commerce-study`, `#tasks-study` and `#portal-study`.
- Use the custom properties at the top of `style.css` to adjust the two themes. The diagram uses a shared SVG coordinate system for the hardware illustration and the three callouts.
- `main.js` enhances the HTML with a mobile menu, current-section tracking, toolkit tabs, case-study dialogs, local Cairo time, theme persistence, clipboard actions and motion preferences.
- Keep the canonical URL, social metadata, structured data, sitemap and robots file aligned if the domain changes.
- `assets/images` contains the original portfolio illustrations in WebP variants and a 1200 × 630 social image. Geist and IBM Plex Mono are self-hosted with their OFL licenses in `assets/fonts`. Technology logos come from [Devicon](https://devicon.dev/) with its license in `assets/icons`.

## Release checks

Run `node --check main.js` and `git diff --check`. Check both themes and reduced motion on a wide and narrow viewport. Open every study, copy its link into a new tab, and verify Escape and browser history. Confirm that the email and profile destinations are current before publishing.

## Motion

The pause button in the header stops the animated sequences and remembers the choice in this browser. When the operating system asks for reduced motion, that preference takes priority and the control is hidden. All links, tabs and dialogs remain functional.

Adjust the animation timing and keyframes in `assets/motion.css`. The server signal paths and project orbits live in `index.html`. The viewport observer, fine-pointer depth effects and preference handling live in `main.js`.
