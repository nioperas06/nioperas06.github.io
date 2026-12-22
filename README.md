# Junior Gantin — Hugo site

A small, theme-free Hugo site. The homepage uses a narrow centered column and a three-part row layout inspired by the supplied Benji Taylor page source: section labels on the left, linked text in the middle, and dates aligned to the right.

## Run locally

```sh
hugo server
```

Open http://localhost:1313/.

## Create a post

```sh
hugo new content posts/my-first-post.md
```

New posts are drafts by default. Preview drafts with:

```sh
hugo server --buildDrafts
```

## Structure

- `hugo.toml`: site configuration and Work / Elsewhere links
- `layouts/baseof.html`: document shell and ruled header
- `layouts/home.html`: homepage sections and rows
- `layouts/page.html`: individual writing pages
- `static/css/site.css`: typography, spacing, grid and responsive rules
- `content/posts/`: Markdown articles

No third-party Hugo theme or copied font assets are used. The font stack uses the operating system's native sans-serif UI font; the source HTML reveals font preload files, but the linked Next.js CSS asset was not available to inspect here, so the exact font family could not be verified.
