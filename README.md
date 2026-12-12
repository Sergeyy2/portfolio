# Personal portfolio

All projects I made throughout my life

A simple portfolio for a university application, with two Roblox games and one research project. It includes a responsive layout, project detail dialogs, an introduction, an about section, and optional contact links.

This is a ready-to-customize base. The project names, illustrations, and descriptions are placeholders. No achievements, metrics, or research findings have been invented.

## Preview locally

Open `index.html` in your browser. The site works directly from the file, with no installation or build step.

Alternatively, run this from the portfolio folder:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then visit [the local preview](http://127.0.0.1:8000). Press `Ctrl+C` in the terminal to stop the server.

## Add your information

Edit **`content.js`**. Keep the quotes, commas, and brackets in place.

| Field | What to add |
| --- | --- |
| `name` | Your preferred name |
| `introduction` | A short introduction |
| `about` | Your background, interests, and university goals |
| `contact.email` | Your contact email, or leave empty |
| `contact.github` | Your full GitHub profile URL, or leave empty |
| `projects[].title` | Each game title and your research title |
| `projects[].summary` | A short overview for the project card |
| `projects[].metadata` | Your role, dates, and tools or research area |
| `projects[].sections` | Your contribution, process, results, and reflections |
| `projects[].links` | Roblox game links, code, or a research paper |
| `projects[].image` | A screenshot path, such as `assets/my-game.jpg` |
| `projects[].imageAlt` | A useful description of the screenshot |
| `projects[].status` | A factual status, or `""` to hide the label |

Put screenshots and your paper in `assets/`. Use a relative path such as `assets/research-paper.pdf` for a paper link. Relative paths also work when GitHub Pages serves the site under a repository name.

Blank contact and project links are hidden. The abstract placeholder illustrations are replaced automatically when a project's `image` is filled in. Use landscape screenshots for the best fit.

Set `showWorkInProgressNote` to `false` when the project information is complete. Replace or clear the placeholder `about.note`. The page title and description are updated from your content; you can also update their fallback values in the `<head>` of `index.html`.

Before sharing the site with a university, replace all placeholder text, verify the links, and clearly distinguish your individual contribution from team work. Only include results you can support.

## Push to a new GitHub repository

### 1. Create an empty repository

1. Sign in to [GitHub](https://github.com).
2. Click **+ → New repository**.
3. Name it **`portfolio`**. Choose **Public** to use GitHub Pages on a free account.
4. Leave **Add README**, **.gitignore**, and **License** unselected: this folder already contains the first two.
5. Click **Create repository**.

If you prefer `https://YOUR_USERNAME.github.io/` as your site address, name the repository `YOUR_USERNAME.github.io` instead of `portfolio`.

### 2. Push these files

Open Terminal and run:

```sh
cd /Users/se/Documents/Portfolio
git init -b main
git add .
git commit -m "Create portfolio website"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. If you chose a different repository name, change `portfolio.git` too. These commands assume a new, empty repository and a folder that has not already been initialized with Git.

If Git asks for your author identity, set it for this repository, then repeat the commit and push:

```sh
git config user.name "Your Name"
git config user.email "YOUR_GITHUB_COMMIT_EMAIL"
```

Use the commit email shown in your GitHub email settings, including a GitHub-provided no-reply address if preferred. Authenticate with your configured Git credential manager or a personal access token when prompted; a GitHub account password does not work for HTTPS Git authentication.

**Browser alternative:** create the repository, choose **uploading an existing file** (or **Add file → Upload files**), and upload `index.html`, `styles.css`, `content.js`, `script.js`, and the entire `assets` folder. Keep `index.html` at the repository root, not inside another `Portfolio` folder. Include `README.md`, `.gitignore`, and `.nojekyll` if your file picker shows hidden files; `.nojekyll` is optional for this particular plain static site.

### 3. Enable GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose **main** and **/ (root)**, then click **Save**.
4. Wait for deployment. GitHub says publishing can take up to 10 minutes.
5. Return to **Settings → Pages** and click **Visit site**.

With a repository named `portfolio`, your address will be:

```text
https://YOUR_USERNAME.github.io/portfolio/
```

Official references: [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [configuring the publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Publish later updates

After changing your text, screenshots, or styles, run:

```sh
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Pages will publish the changes automatically. You can also edit `content.js` directly on GitHub and commit the change in the browser.

## Files

```text
index.html       Page structure
content.js       Your editable profile and project content
styles.css       Layout, colors, typography, and responsive styles
script.js        Content rendering and accessible project dialogs
assets/          Local illustrations, favicon, screenshots, and papers
.nojekyll        Serve the static files without a Jekyll build
```

The site has no external fonts, frameworks, analytics, or package dependencies.
