# samarthsehgal97.github.io

My personal site: plain HTML, CSS and a few lines of JavaScript. No build step.

- `index.html` holds all the content. Timeline bars use months since January 2020 (`--s` start, `--e` end).
- Preview: `python -m http.server 8000`, then open http://localhost:8000

## Deploy

GitHub Pages serves the `gh-pages` branch. After committing to `main`, run this in Git Bash:

```sh
git fetch origin
git push origin "$(git commit-tree 'main^{tree}' -p origin/gh-pages -m 'Deploy')":refs/heads/gh-pages
```

The previous Gatsby site is kept on the `gatsby-2021` branch.

## Updating the résumé

Replace both `resume.pdf` and `static/resume.pdf` with the same file. The old portfolio page links to the second one.
Remove the phone number first: this repo is public.
