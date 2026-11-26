# Choose a free static host

*New to web hosting? Start here. When you have picked a direction, continue to the [GitHub Pages walkthrough](github-pages.md), the [Cloudflare Pages walkthrough](cloudflare-pages.md), or the [shared launch checklist](domains-and-maintenance.md).*

## What “static” means

A static website is a set of ready-to-send files. A browser asks for a page, and the host returns files such as `index.html`, `styles.css`, and an image. “Static” describes how the page is delivered; it does not mean the page has to look plain. A static site can have a polished layout, navigation, illustrations, and browser-side interactions.

Imagine an author page with a biography, a list of books, and links to a newsletter. The page can be plain HTML and CSS. It does not need a server process that runs every time a visitor opens it. That makes it inexpensive to host, relatively easy to understand, and less exposed to common server-maintenance problems.

A static host does not, by itself, provide a private database, server-side login, email inbox, or payment processor. Those are different services with different security and cost considerations. A contact link to an email address is not the same as a secure contact form. If a form sends visitor data somewhere, investigate that service's privacy, retention, and pricing before publishing it.

## What “free” does and does not promise

This guide covers the providers' free hosting options for small static sites. “Free” is conditional: providers can set quotas, acceptable-use rules, account requirements, or feature limits, and those terms can change. Free hosting also does not necessarily include a custom domain. You can usually start on the provider's assigned web address and decide later whether a domain name is worth purchasing.

Do not treat a free plan as a guarantee of lifetime service or a promise of unlimited capacity. Before you depend on any provider, read its current plan and limits pages. In particular, check whether your intended repository must be public, what happens when a build quota is reached, whether the feature you need is on the free tier, and which usage counts toward a limit. The official links at the end of each walkthrough are the place to confirm current details.

## The short recommendation

Choose **GitHub Pages** if your site is simple, your files are already in GitHub, and you want publishing to stay close to the repository. It is an excellent starting point for an author's profile, a club's information page, or documentation for an open-source project. A branch-based setup can publish a folder without asking you to configure a build system.

Choose **Cloudflare Pages** if you prefer a deployment dashboard, want branch preview deployments, or your workflow benefits from connecting a repository and having builds happen automatically. It can also be a sensible home if you already use Cloudflare for domains or other web services. You can deploy a plain HTML folder without introducing a framework.

If you're unsure, ask yourself: “Where are my files today?” If the answer is a GitHub repository and your site is just HTML/CSS, begin with GitHub Pages. If you want preview deployments or a build command as part of the deployment, compare Cloudflare Pages. Both are legitimate choices; moving later is possible because your site files remain yours.

## Compare the practical differences

| Question | GitHub Pages | Cloudflare Pages |
| --- | --- | --- |
| Where do the files live? | In a GitHub repository. | In a connected GitHub or GitLab repository, or through supported direct-upload workflows. |
| How does publishing work? | Select a supported publishing source in repository settings, or use a GitHub Actions workflow. | Connect the repository, select a production branch, and configure the build and output directory if needed. |
| Is a build required for plain HTML? | No; a ready-to-serve site can be published from a branch folder. | No; set the build command to none/blank as the current UI permits and point to the folder containing the site. |
| Can I preview proposed changes? | Pull requests and branches help you review changes; preview behavior depends on your workflow. | Branch deployments can provide preview URLs, subject to current product behavior and settings. |
| Can I use my own domain? | Yes, with domain configuration and DNS records. | Yes, with domain configuration; the DNS setup depends on whether the zone is on Cloudflare. |
| What should I check? | Account-plan eligibility, publishing source, site constraints, and current usage limits. | Current free-plan quotas, build behavior, asset constraints, and whether add-on features cost extra. |

This is not a feature-by-feature contract. Providers update product behavior, names, limits, and account requirements. The table helps you ask the right questions; verify the current answers before launch.

## A few words without the jargon

**Repository:** A project folder tracked by Git. It can hold the website files and the history of changes.

**Branch:** A named line of work in that repository. `main` is a common name for the default branch. A host can publish one branch as the live site.

**Build:** A step that turns source files into the files visitors receive. A framework might compile components and copy the result into a `dist` or `build` folder. If your `index.html` is already ready to serve, you may not need a build.

**Build command:** The instruction that runs the build, such as `npm run build`. Do not invent a command because a setup form asks for one. If there is no build step, use the provider's documented no-build configuration.

**Output directory:** The folder created by a build that contains the final site. If the output is `dist`, but you tell the host to publish `public`, deployment may succeed while the site is missing or wrong.

**DNS:** The public directory that tells browsers which service handles a domain name. Changing DNS takes care, because a typo can temporarily make your site unreachable or affect other services on the domain.

**HTTPS:** Encrypted web traffic, shown by `https://` and a lock indicator in browsers. Use the host's automatic certificate feature rather than trying to create a certificate yourself.

## Choose based on your actual site

### A small author or portfolio website

For a few hand-written pages and images, start with the simpler workflow. A repository publishing from a branch is easy to explain to a future collaborator. Make sure your landing page is named `index.html`, that links use the right capitalization, and that large images are resized for the web. You can add a custom domain later; do not make a domain purchase a prerequisite for learning how publishing works.

### A site generated by a framework

If a framework already creates a production folder, Cloudflare Pages may make the build-and-deploy relationship more visible: repository branch, command, output directory, deployment logs. GitHub Pages can also support generated sites, commonly through GitHub Actions. Follow the framework's own deployment instructions and the host's current setup guide together. Do not copy a configuration for a different framework or assume the directory name.

### A documentation project

GitHub Pages is an especially natural fit if the source is maintained in GitHub and contributors already work through pull requests. Cloudflare Pages can be attractive if preview deployments help reviewers see rendered changes. Ask whether readers need access to private documentation: a site published to the public internet should be treated as public, even if its source repository is private.

### A shop, app, or site with private information

Static hosting can serve the public front end, but it does not make payment handling or private-data storage safe. Do not put secret keys, passwords, private customer files, or personal records in the site directory or repository. A browser-delivered key is visible to visitors. Use a reputable payment provider's hosted checkout for transactions, and seek an appropriate backend and privacy review for any application that handles personal information. A free static host is not a substitute for those safeguards.

## A simple decision exercise

Take two minutes and answer these questions:

1. Is the site already in a GitHub repository?
2. Are the final pages plain files, or does a tool need to build them?
3. Do you need to show a reviewer a preview before publication?
4. Do you have a custom domain now, or can you begin with the supplied address?
5. Could a quota, public repository, or platform dependency cause a real problem?

If the files are in GitHub, are ready to serve, and you do not need a special preview workflow, GitHub Pages is a straightforward first choice. If you want preview deployments or a configured build and deployment dashboard, try Cloudflare Pages. If a particular feature or limit is essential, verify it in the current official documentation before selecting a provider. You can also publish to the assigned provider URL first, learn the process, and make the domain decision afterward.

## Keep the site portable

Portability is one of the best protections against a host changing its plan. Keep source files in a repository you control, avoid relying on undocumented platform features for core content, and keep a copy of the exact build instructions. Use relative links for pages and local assets where practical. Record the domain registrar separately from the hosting provider so you know who controls each piece.

For example, `href="about.html"` is a portable link between files in a simple site. A host-specific function or proprietary runtime feature may be useful, but it makes migration more involved. Before adopting one, decide whether its benefits justify the dependency. Keep a copy of original text and images outside the hosting dashboard; a deployment provider should not be the only copy of your work.

## Official pages to check

- [GitHub Pages overview](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [GitHub Pages usage limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Cloudflare Pages plans](https://pages.cloudflare.com/)
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/)

## Next step

Pick one host and follow its walkthrough from beginning to end. Don't configure both at once unless you have a reason to compare them hands-on; one working deployment teaches more than two half-finished dashboards.
