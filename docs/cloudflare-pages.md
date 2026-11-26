# Publish a site with Cloudflare Pages

*This walkthrough is for a small static site stored in a GitHub or GitLab repository. If you are comparing platforms, start with [Choose a free static host](choose-a-host.md). After the first deployment, read [Domains, updates, and maintenance](domains-and-maintenance.md).*

## What you will do

You will create a Pages project, connect a repository, tell Cloudflare how to publish its files, and verify a deployment. The instructions assume plain HTML and CSS. A framework may need a build command and an output folder; use the framework's current official guidance to fill those fields.

Cloudflare changes dashboard labels and product details over time. Think of the workflow as four decisions—source repository, production branch, build command, output directory—even if the current screen presents them differently.

## Step 1: Prepare your repository

Your repository should include a ready-to-serve site. For example:

```text
my-site/
├── index.html
├── styles.css
└── images/
    └── portrait.jpg
```

The folder that contains `index.html` is the folder the host needs to publish. If those files are at the repository root, your output directory is usually the root directory as interpreted by the Pages project setup. If they are inside a subfolder, choose that folder. Do not guess: an incorrect output directory can produce a deployment without the page you expected.

Check for accidental secrets and drafts before you connect the repo. A public website is visible to anyone with its address and can be indexed or copied. Do not put API keys, private files, patient or customer information, or unpublished material into the published directory. If you are uncertain whether a file is public, assume that it is.

## Step 2: Create a Pages project

Sign in to the Cloudflare dashboard and open **Workers & Pages** or the current equivalent in the navigation. Choose the option to create a Pages project and connect to a Git provider. Authorize access only to the repositories you intend to use. Read the permission request before approving it; connecting a provider grants some level of repository access.

Select your site repository. Pick the production branch, usually `main`. Cloudflare uses this branch for the live deployment. Other branches may receive preview deployments depending on the project settings and current product behavior. A preview is useful for review, but it is still a publicly reachable URL unless you have configured access controls; do not put confidential content in a preview.

## Step 3: Configure build settings

For plain HTML/CSS that is already ready to serve, there may be no build command. Use the dashboard's documented no-build option and specify the directory that contains the final files. If the site is in the repository root, the output directory setting needs to refer to that root according to the form's instructions. If the final files live in `public/`, use that output folder.

For a framework, the pattern is different. A build command might be `npm run build`, but only if the repository's `package.json` defines that script. The output directory might be `dist`, `build`, or something framework-specific. Check a successful local build or official framework docs; do not copy a setup from another project merely because it uses the same host.

Before clicking deploy, read the values once from top to bottom:

1. **Production branch:** Is this the branch you will update?
2. **Build command:** Is a build actually required, and is the command defined?
3. **Output directory:** Does it contain the final `index.html`?
4. **Environment variables:** Are any required, and are they non-secret public values?

Do not put a private key in a browser-delivered environment variable. Front-end files and their public configuration are visible to visitors. If the site requires secret credentials or server-only logic, that belongs in a protected server environment, not in the published assets.

Start the deployment. Cloudflare will fetch the repository and display build or deployment output. A successful status means the publishing process completed; it does not prove that the correct content is being served. Open the generated address and inspect the page yourself.

## Step 4: Test the live page

Use the generated `pages.dev` address shown in the project dashboard. Check:

- The home page contains the intended current content.
- The CSS, images, and internal links load.
- The page is legible on a narrow phone screen.
- There is no unintended test content, hidden draft, or private data.
- The generated address uses HTTPS.

Check a second page directly, not just by navigating from the home page. A root-relative link or asset path may work at the project root and fail on another route. If a static site has a custom 404 page, test it with a made-up path as well.

## Step 5: Make a preview and a production change

If previews are enabled, push a small change to a non-production branch and inspect its preview deployment. The preview should show the proposed content without replacing the live production site. Review the project settings to understand which branches generate previews, whether preview deployments are public, and whether any restrictions apply.

When satisfied, merge or push the change to the configured production branch. Wait for the new production deployment to complete and verify the live address. Keep the preview and production URLs distinct when sharing them; the preview may not be the official site.

If the automatic deployment does not begin, confirm the provider integration still has access to the repository, that the commit is on the expected branch, and that builds have not been disabled. If a build starts but fails, read the first actionable error in the log. A missing build script and a wrong output folder are common configuration issues.

## Optional: deploy a plain folder without Git integration

Cloudflare has offered direct-upload workflows for some Pages use cases. Interface and capability details can change, so use the current official direct-upload documentation if you choose that route. Direct upload can be convenient for a one-off experiment, but it may not provide the source-controlled review and automatic deployment flow of a connected repository. Keep the source files and a backup under your control whichever method you use.

For most beginners, connecting a repository creates a more repeatable process: commit a change, see a deployment, and retain the history. You can still start with an extremely small project; a Git-backed workflow does not require adopting a framework.

## Troubleshooting common problems

### The deployed page is a 404

Inspect the deployment output and the output-directory setting. The published output must contain an `index.html` at its top level for the root URL to show that page. If the repository has `website/index.html`, but the configured directory is the repository root and no build moves the file, the expected page may not exist at the published root.

### The deployment succeeds but shows an old version

Check the commit shown in the deployment details and compare it with the commit you intended to deploy. Confirm that you pushed to the production branch rather than only to a preview branch. If the correct commit was deployed, reload without the browser's cached version and check whether a service worker or cache rule is serving older content.

### The build says a command is missing

Open the repository's `package.json` and confirm that the build script exists, or remove the command if this is a ready-to-serve static site. Do not install random dependencies just to make a generic build command appear to work. A static site that needs no build should remain simple.

### Styles or images are missing

Check filenames, capitalization, and paths. A path beginning with `/` starts from the site root; a relative path starts from the current page's location. Confirm that the output folder includes the referenced assets as well as the HTML file. A build can create the HTML but omit an image folder if its configuration is wrong.

### Git integration is not updating

Confirm that the correct repository and branch remain connected, the commit reached the provider, and the project is configured for automatic deployments. Review integration permissions if repository access changed. Deployment logs and the commit identifier are more useful than repeatedly reconnecting without checking what failed.

## Adding a custom domain

Use the generated Pages address first. Add a custom domain later when you are ready to manage DNS. Follow Cloudflare's current Pages custom-domain instructions. The process differs depending on whether your domain's DNS is already managed by Cloudflare or remains with another DNS provider. Do not change nameservers or records based on assumptions.

If you use an existing domain for email, preserve its mail-related DNS records. Save the current configuration before making changes and ask the domain owner if you do not understand a record. A DNS change can affect more than the website. The [domain guide](domains-and-maintenance.md) explains the safe checklist.

## Check current plan details

Before relying on Cloudflare Pages for a business-critical site, check the current [Pages plans](https://pages.cloudflare.com/) and [Pages platform limits](https://developers.cloudflare.com/pages/platform/limits/). Free-tier quotas and product boundaries can change. Pay attention to build limits and file constraints, and distinguish static asset delivery from dynamic functions or other products that may have separate quotas. Never assume that a previous tutorial's pricing table is still current.

## Official documentation

- [Cloudflare Pages overview](https://developers.cloudflare.com/pages/)
- [Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Pages pricing](https://pages.cloudflare.com/)

## Next step

Write down which branch is production, which folder is published, and how to inspect a deployment error. That tiny handoff note can save you from having to rediscover the setup months from now.
