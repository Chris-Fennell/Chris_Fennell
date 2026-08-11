# Science In Performance — GitHub Pages edition

This is the dedicated static GitHub Pages version of the Science In Performance website. It includes automatic deployment through GitHub Actions.

## What is included

- Coaching homepage, services and programme comparison
- About Chris performance profile
- Career timeline, race results and research archive
- Performance psychology profile for Dr Aaron Hudson-Tyreman
- Complete website imagery and styling
- Responsive navigation and coaching application form
- Automatic GitHub Pages deployment workflow

## Important repository requirement

Create the repository with this exact naming format:

```text
YOUR-GITHUB-USERNAME.github.io
```

For example, if the GitHub username were `chrisfennell`, the repository would be `chrisfennell.github.io`.

This publishes the website at the root address and ensures all images, navigation links and secondary pages work correctly. If a repository with that name already exists, do not overwrite it; request a project-repository version instead.

## Step 1 — Create the GitHub repository

1. Sign in at [github.com](https://github.com/).
2. Select **New repository**.
3. Enter `YOUR-GITHUB-USERNAME.github.io` as the repository name.
4. Set the repository to **Public** for free GitHub Pages hosting.
5. Do not add a README, `.gitignore` or licence because they are already included here.
6. Select **Create repository**.

## Step 2 — Upload this website

Install [Git for Windows](https://git-scm.com/download/win) if Git is not already installed. Extract this ZIP, open the extracted website folder, right-click inside it and choose **Open Git Bash here**.

Run the following commands one at a time:

```bash
git init
git add .
git commit -m "Publish Science In Performance website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/YOUR-GITHUB-USERNAME.github.io.git
git push -u origin main
```

Replace both instances of `YOUR-GITHUB-USERNAME` with the actual GitHub username. GitHub may ask you to sign in through the browser during the first push.

## Step 3 — Enable GitHub Pages

1. Open the new repository on GitHub.
2. Select **Settings**.
3. Select **Pages** in the left-hand menu.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Open the repository's **Actions** tab.
6. Wait for **Deploy Science In Performance to GitHub Pages** to complete with a green tick.
7. Return to **Settings → Pages** to find the published website address.

The initial deployment usually starts automatically after the first push. The website address will be:

```text
https://YOUR-GITHUB-USERNAME.github.io/
```

## Step 4 — Check the published website

Test the following after deployment:

- Homepage navigation
- About Chris page
- Timeline, results and research sections
- Google Scholar and PhD thesis links
- Performance psychology page
- Coaching application button
- Mobile menu
- Images on desktop and mobile

## Step 5 — Connect `www.scienceinperformance.co.uk`

Only complete this after the `github.io` website works correctly.

1. Open the DNS management page at the company that controls `scienceinperformance.co.uk`.
2. Add a DNS record with:

   | Setting | Value |
   |---|---|
   | Type | `CNAME` |
   | Name/Host | `www` |
   | Target/Value | `YOUR-GITHUB-USERNAME.github.io` |
   | TTL | Default or automatic |

3. Do not change or delete existing MX records because they may control email.
4. In GitHub, open **Repository → Settings → Pages**.
5. Enter `www.scienceinperformance.co.uk` under **Custom domain** and save it.
6. Wait for GitHub's DNS check to complete.
7. Enable **Enforce HTTPS** once the option becomes available.
8. At the domain provider, redirect the shorter `scienceinperformance.co.uk` address to `https://www.scienceinperformance.co.uk`.

DNS verification can take time to propagate. Keep the `github.io` address available until the custom domain is working.

## Publishing future updates

After changing any website files, open Git Bash in the project folder and run:

```bash
git add .
git commit -m "Update website"
git push
```

Every push to the `main` branch automatically rebuilds and republishes the website.

## Run and test locally

Install [Node.js](https://nodejs.org/) 22.13 or newer, then run:

```bash
npm ci
npm run dev
```

Open the local address displayed in the terminal.

To create the same static production build used by GitHub Pages:

```bash
npm run build
```

The static website is generated in the `out` folder.

## Website structure

- `app/page.tsx` — coaching homepage
- `app/performance/page.tsx` — About Chris, timeline, results and research
- `app/aaron-hudson-tyreman/page.tsx` — performance psychology profile
- `app/components/` — navigation and coaching application components
- `app/globals.css` — complete website styling
- `public/images/` — website imagery
- `.github/workflows/deploy-pages.yml` — automatic deployment

## Coaching application behaviour

The coaching application prepares a structured email in the visitor's email application. It does not store submissions or require a database.

## Troubleshooting

- Confirm the repository is named exactly `YOUR-GITHUB-USERNAME.github.io`.
- Confirm the default branch is `main`.
- Confirm **Settings → Pages → Source** is set to **GitHub Actions**.
- Open the **Actions** tab and select a failed deployment to view the failed step.
- Do not upload the outer ZIP file into the repository; upload the extracted contents.
- Repository contents should show `app`, `public`, `.github`, `package.json` and `README.md` at the top level.
- If the site publishes but images or secondary pages fail, confirm it was deployed from the root `username.github.io` repository rather than a project subdirectory.

## Rights

Website images and brand content are supplied for the Science In Performance website. No open-source licence is granted by this export.
