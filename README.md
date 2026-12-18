# qrdai.github.io

Source of Qirun Dai's personal website, <https://qrdai.github.io/>. It is a single page built by GitHub Pages' default Jekyll build (Jekyll 3.10, whitelisted plugins only) from the `master` branch.

## How the site is organized

| Path | Content |
| --- | --- |
| `index.md` | The home page: About Me, Research Interests, and Teaching and Services are written here in Markdown. |
| `_data/news.yml` | News items, newest first. |
| `_data/publications.yml` | Publications, newest first. The field list is at the top of the file. |
| `_data/navigation.yml` | Links in the top navigation bar. |
| `_config.yml` | Sidebar profile (name, photo, bio, links), number of visible news items, visitor map. |
| `_layouts/default.html`, `_includes/` | Page skeleton, sidebar, navigation bar, and the news, publication, and visitor-map templates. |
| `assets/css/main.css` | The only stylesheet. Fonts, sizes, colors, and layout widths are variables at its top. |
| `assets/js/main.js` | Switches the "Selected" and "All" publication tabs. |
| `files/cv_qrdai.pdf` | The CV, linked from the navigation bar. |
| `redirects/` | Old URLs (`/about/`, `/publications/`, `/teaching/`) that now redirect to sections of the home page. |

The "Last updated" date at the bottom of the page is the date of the latest build in Chicago time (`timezone` in `_config.yml`), so it changes on every push.

## Add a news item

Add an entry at the top of `_data/news.yml`:

```yaml
- date: "Dec 2026"
  text: >-
    [Paper Title](https://arxiv.org/abs/xxxx.xxxxx) is accepted to Some Venue 2027. One or two sentences on the key finding.
```

The first 7 items are shown; older ones move behind the "Show more" toggle. Change `news_visible` in `_config.yml` to show more or fewer.

## Add a publication

Add an entry to `_data/publications.yml` in date order:

```yaml
- title: "Paper Title"
  authors: "First Author*, Qirun Dai*, and Last Author"
  venue: "ICLR 2027"
  year: 2027
  highlight: "Oral"        # optional
  also_at:                 # optional: other venues of the same paper, shown after `venue`
    - venue: "Some Workshop at NeurIPS 2026"
      highlight: "Oral"    # optional
  selected: true           # optional: also list it under "Selected"
  links:
    - name: Paper
      url: "https://arxiv.org/abs/xxxx.xxxxx"
    - name: Code
      url: "https://github.com/..."
```

"Qirun Dai" is set in bold automatically. The "All" tab groups peer-reviewed papers by `year`; entries with `preprint: true` are listed under "Preprints". The venues in `also_at` follow the main venue on the same line, separated by a semicolon, e.g. `ICLR 2027; Verify-Agents Workshop at NeurIPS 2026 Oral`.

## Visitor map

The map at the end of the page comes from [MapMyVisitors](https://mapmyvisitors.com/) and is hidden until it is configured. Register the site there, choosing the Map Counter, then copy the value of `d=` from the embed code into `visitor_map.id` in `_config.yml`. `visitor_map.options` is already set to the monthly view (`t=m`): the map shows the past month's pageviews with its dates.

## Preview locally

Install Ruby 3.3 and Bundler, then run from the repository root:

```sh
bundle install
bundle exec jekyll serve
```

Open <http://localhost:4000/>. The `github-pages` gem in the `Gemfile` reproduces the GitHub Pages build, so a page that builds locally also builds on GitHub. Restart the server after editing `_config.yml`.
