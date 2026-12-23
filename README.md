# My security portfolio

Built with Jekyll and hosted on GitHub Pages. GitHub rebuilds it on every commit.

## Where things are

| To change | Edit |
|---|---|
| Name, intro, email, links | `_config.yml` |
| Walkthroughs, projects, playbooks, notes | `_posts/`, one Markdown file each |
| Certs (hidden until you add one) | `_data/certs.yml` |
| Colours, and how faint the grid is | the top of `assets/style.css` |

## Add a post

1. Copy a file in `_posts/` and name it `YYYY-MM-DD-short-name.md`. A post with a future date stays hidden until the site is next built after that date.
2. Fill in the block between the `---` lines:

| Field | What it does |
|---|---|
| `title`, `summary` | Shown on the homepage and at the top of the post |
| `kind` | `walkthrough` (the default), `project`, `playbook` or `note` |
| `type` | Walkthroughs only: `phishing`, `network`, `logs`, `memory` or your own. Each type becomes a filter. |
| `platform`, `level`, `verdict` | Optional details |
| `timeline` | Optional. Draws the attack timeline. |
| `tools`, `techniques`, `repo` | Optional. Shown beside the post. |
| `sample` | Remove this line from your own posts |

3. Put screenshots in `assets/img/` and add them with `![What it shows](/assets/img/file.png)`.
4. Commit.

The homepage shows the 6 newest walkthroughs and the 5 newest posts of any kind. Playbooks sit under Projects until you have three, then get their own section.

If a post contains double curly braces, as template injection payloads do, put `{% raw %}` before them and `{% endraw %}` after, or the build will fail.

Only publish walkthroughs for retired labs.
