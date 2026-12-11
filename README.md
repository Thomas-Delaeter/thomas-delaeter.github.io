# thomas-delaeter.github.io

My portfolio as a small solar system: each planet is one section of my CV. Served by GitHub Pages straight from this repository, with no build step.

| File | What it holds |
| --- | --- |
| [content.js](content.js) | All text: profile, experience, projects, skills. Edit this to change the content; entries with `draft: true` show a "draft" badge. |
| [main.js](main.js) | The Three.js scene, camera, navigation, deep links and the "Read as page" view. |
| [styles.css](styles.css) | Layout and look, including the mobile and print styles. |
| [index.html](index.html) | The page shell, meta tags and the pinned CDN versions (Three.js, SimpleBar, Bootstrap). |

## Run locally

ES modules need an HTTP server, so opening the file directly does not work:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Navigation

- Click the sun or a planet, or press <kbd>↓</kbd>; <kbd>←</kbd>/<kbd>→</kbd> travel, <kbd>Esc</kbd> goes back.
- Every section has a link, such as `/#projects` or `/#experience`. `/#page` opens the text version, which also prints to a PDF CV.
- Without WebGL the site opens the text version.
