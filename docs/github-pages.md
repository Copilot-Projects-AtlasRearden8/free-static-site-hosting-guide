# Publish a site with GitHub Pages

*This walkthrough is for a small, ready-to-serve website in a GitHub repository. If you're still weighing your options, read [Choose a free static host](choose-a-host.md). When the site is live, use [Domains, updates, and maintenance](domains-and-maintenance.md).*

## What you will do

You'll prepare a repository, turn on Pages publishing, wait for the deployment, and check the public address. You do not need to install a framework or write a server. The examples below use `index.html` and `styles.css` at the repository root.

Before starting, have a GitHub account and a small set of site files. If Git itself is new to you, you can upload files using GitHub's website, or use the command line if you're comfortable. The browser workflow is enough to get a first page online; the command line is useful for repeating updates later.

## Step 1: Prepare the site folder

Your published folder should contain an `index.html` file. Browsers and hosts use that as the default page for the folder. Add your stylesheets and images, then check every link. A simple project could look like this:

```text
my-site/
├── index.html
├── styles.css
└── images/
    └── book-cover.jpg
```

For a site with multiple pages, keep the files next to each other or organize them in folders. Make sure the links reflect the actual location. On the web, `About.html` and `about.html` may be treated as different names. Test the exact capitalization.

Before uploading, search the files for passwords, API keys, unpublished private material, and personal details you did not intend to publish. A repository used for a public website is not a private filing cabinet. Information placed in a public repo can be copied quickly, and deleting it later does not guarantee that copies disappear.

## Step 2: Create a repository

On GitHub, create a repository for the website. For the simplest free Pages setup, use a public repository and confirm the current eligibility rules for your account plan. The repository name becomes part of the URL for a project site, so choose something clear, such as `my-site`.

If you are creating the repo in the browser, choose the option to add a README if you like, then upload the site files. Ensure the actual `index.html` ends up at the root of the branch you plan to publish, not accidentally inside a second nested folder. A common mistake is uploading the whole `my-site` folder into the repository, which produces `my-site/index.html` instead of `index.html`.

If you already use Git locally, the general pattern is:

```sh
git init
git add index.html styles.css images
git commit -m "Add first website"
git branch -M main
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the example account and repository with your own. Do not paste credentials into the remote URL. GitHub's supported authentication methods manage access without putting a password in your shell history. If the repository already exists or already has commits, follow GitHub's instructions for connecting an existing repository rather than repeating `git init`.

## Step 3: Choose a publishing source

Open the repository on GitHub. Go to **Settings**, then **Pages**. Under the build and deployment settings, choose the source that matches how you want to publish.

For a plain site on a branch, select deployment from a branch, choose the branch that contains your files (often `main`), and select the folder containing `index.html` (often `/ (root)`). Save the settings. GitHub will queue a deployment. The exact wording in the settings page may change; GitHub's official publishing-source guide is linked below.

If your site requires a build step, such as compiling a framework, use an appropriate GitHub Actions workflow instead of publishing unbuilt source. A build workflow should create the final site files and publish that output. Do not choose an arbitrary framework preset or paste an unfamiliar workflow: the output folder and build command need to match your project.

The public address is usually based on the account and repository name. A project site commonly looks like `https://YOUR-ACCOUNT.github.io/YOUR-REPOSITORY/`. A user or organization site uses a specially named repository and a different base address. GitHub shows the actual address in the Pages settings when publishing succeeds; use that displayed address rather than guessing.

## Step 4: Wait and verify

Return to the Pages settings and look for the published site link or deployment status. The first deployment can take a short while. Open the link in a private browser window or another browser so you see what a visitor sees, not a local copy or cached page.

Check these things:

- The home page shows your intended title and content.
- A stylesheet is loading and the page is readable on a phone-sized screen.
- Every image and local page link works.
- The address begins with `https://`.
- You did not unintentionally publish a draft or confidential file.

If the browser displays a 404, verify that Pages is enabled, that the selected branch and folder contain `index.html`, and that your URL includes the repository portion for a project site. If the page appears without styling, check the stylesheet path. An absolute path like `/styles.css` points to the domain root; for a project site, a relative path such as `styles.css` is often the safer choice.

## Step 5: Make a small update

The site is not truly set up until you know how to update it. Change a visible sentence, commit the change, and push it to the published branch. For example:

```sh
git add index.html
git commit -m "Clarify the home page"
git push
```

Wait for the deployment to finish, reload the live page, and confirm the new sentence appears. If it does not, look at the repository's **Actions** tab or Pages deployment status for an error. Check that you pushed to the branch Pages actually publishes. A local file change does not reach the live site until it is committed and pushed.

For people who prefer the website, edit the file in GitHub's browser editor and commit directly to the selected branch. The principle is the same: the published source changes, and the host deploys it. Keep larger changes reviewable; a one-line test update is easier to troubleshoot than a full redesign combined with a configuration change.

## Troubleshooting common problems

### “There is no site yet”

Check whether the deployment has completed and whether Pages settings point to the branch and folder containing `index.html`. If you just enabled Pages, allow time for the first build. Look at the deployment log for a specific error instead of repeatedly changing unrelated settings.

### The home page loads but links are broken

Project sites live below a repository path, which means links beginning with `/` can point somewhere different than you expect. Prefer relative page links such as `about.html` for a simple collection of files. For framework-generated sites, follow the framework's instructions for a base path.

### It works locally, but not after publishing

Local file systems may ignore capitalization differences that the web server does not. Check every filename and link, including image suffixes. Also confirm that the published folder contains the built files, not only the source files used to make them.

### Styling or images disappear on subpages

Relative paths are resolved from the current page. If a page lives in a subfolder, `styles.css` may refer to a different location. Use a consistent folder layout and verify the paths from the URL of the page that fails. Avoid assuming that a local preview's root path will match the deployed project path.

### A change is missing

Confirm that the latest commit reached GitHub and went to the published branch. Check the deployment status for failures. Then reload without using the browser's cached copy. If the deployment failed, fix the reported issue first; repeatedly clicking settings does not repair a build error.

## Custom domains

You can begin with the generated GitHub address. A domain is optional and is usually purchased separately from a registrar. If you decide to use one, follow GitHub's current custom-domain instructions in order: add the domain in Pages settings, configure the required DNS records at the registrar, and wait for DNS and HTTPS provisioning. The exact records depend on whether you use an apex domain such as `example.com` or a subdomain such as `www.example.com`.

Do not copy DNS records from a random tutorial for a different provider or domain shape. If you already use the domain for email, take special care not to replace its mail records. Save the original DNS values before editing, and ask the domain administrator if you do not know what an existing record does. Details are in the [domain and maintenance guide](domains-and-maintenance.md).

## What to remember

The repository is your source of truth. Pages publishes a selected branch and folder, so keep that relationship understandable. A clear repo, a correct `index.html`, and a successful deployment status solve most first-launch problems. No workflow file is needed for a basic branch-published HTML site.

## Official documentation

- [What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Using a custom domain with GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
