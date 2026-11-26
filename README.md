# Free Static Site Hosting Guide

A beginner-friendly manual and small static website for choosing and launching a free static site on GitHub Pages or Cloudflare Pages. It explains the tradeoffs without assuming you already know Git, builds, DNS, or hosting jargon.

Created by **Asdale Dynamics, LLC**.

## Usage

The guide needs no package install, build step, API key, or network connection to view locally. From the project folder, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser. Stop the local server with `Ctrl+C`.

To run the offline link and documentation checks:

```sh
npm test
```

This test command uses Node.js built-in test support and has no third-party dependencies. To publish the site, upload these static files to a static host or follow the setup walkthroughs in `docs/`.

## Read the guide

1. [Choose a free static host](docs/choose-a-host.md)
2. [Publish with GitHub Pages](docs/github-pages.md)
3. [Publish with Cloudflare Pages](docs/cloudflare-pages.md)
4. [Domains, updates, and maintenance](docs/domains-and-maintenance.md)

The Markdown guides are the full manual. The static HTML home page introduces the comparison and links readers to each guide. Host quotas, plan eligibility, and dashboard labels may change; verify current details in the official provider documentation linked from the relevant guide.

## What this covers

- Hosting files that are ready to serve, with or without a build step
- Choosing a host based on a real site's needs
- Branch-based GitHub Pages publishing
- Repository-connected Cloudflare Pages deployments
- Previewing and verifying changes
- Custom domains, DNS caution, HTTPS, and common troubleshooting
- Limits of static hosting for forms, secrets, payments, and private data

## License

The project is available under the [MIT License](LICENSE).
