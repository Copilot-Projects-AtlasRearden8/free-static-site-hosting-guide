# Domains, updates, and maintenance

*Use this after your first deployment on [GitHub Pages](github-pages.md) or [Cloudflare Pages](cloudflare-pages.md). If you are still selecting a platform, see the [host comparison](choose-a-host.md).*

## Start with the provider address

Both platforms give a new project an address on their own domain. Keep using that address until the website works reliably. A custom domain is optional and generally costs money to register and renew. A domain name is not the same thing as hosting: you can change the host while keeping the domain, provided you control the registration and update DNS correctly.

A domain registrar is the company through which you register and renew the name. A DNS provider publishes the records that direct the name to a service. A website host serves the site files. Sometimes one company provides more than one of these services; do not assume they are the same. Write down who controls each role.

## What a custom domain changes

A domain such as `example.com` is easier to remember and can look more polished than a provider-generated address. It also creates a small recurring responsibility: renew the registration, keep contact and account recovery information current, protect the registrar account, and preserve the DNS settings needed by email or other services.

An apex domain (`example.com`) and a subdomain (`www.example.com`) may need different DNS records. Follow the host's current instructions for the exact hostname you plan to use. If you want both versions to work, configure the canonical address and redirect the other one according to the provider's guidance. Avoid entering records from an unrelated tutorial: providers change the recommended configuration, and DNS behavior depends on your setup.

## A safe DNS change checklist

1. **Confirm you control the domain.** Know which registrar account manages renewals and recovery.
2. **Choose the exact address.** Decide whether the canonical site is the apex domain or a subdomain such as `www`.
3. **Read the host's current instructions.** Use the official custom-domain guide for the specific host and hostname.
4. **Record existing DNS settings.** Take a copy or screenshot before editing. Include records unrelated to the site.
5. **Protect email.** Do not remove MX, SPF, DKIM, or DMARC records unless you understand the consequences and intend to change mail service.
6. **Enter only the required web records.** Check the record type, name, value, and proxy setting exactly as instructed.
7. **Add the domain in the hosting dashboard.** Some providers expect this step before DNS verification; follow their sequence.
8. **Wait and verify.** DNS changes may take time to appear everywhere. Check the provider's status, then test both the HTTPS address and any redirect.
9. **Keep the account secure.** Use a unique password and multi-factor authentication where available.

If a domain already serves a business site or email, do not experiment with its DNS during a busy period. Ask the domain owner or administrator for help. One wrong change can interrupt services unrelated to the new site.

## HTTPS and certificates

HTTPS encrypts the connection between a visitor's browser and the website. Both platforms support HTTPS for their Pages addresses and custom-domain scenarios, but the certificate may need time to provision after a domain is configured and verified. Follow the host's status indicators and current instructions.

Do not publish a custom-domain address as the only link until HTTPS is working. If the browser warns that the connection is not secure, stop and inspect the domain verification and certificate status rather than telling visitors to ignore the warning. Set one canonical secure address and redirect the alternative HTTP or hostname variants where the provider supports it.

HTTPS protects data in transit; it does not make an unsafe application safe. It does not hide public website files, protect a secret placed in JavaScript, or make a poorly designed form private. It is one necessary web safeguard, not a complete security plan.

## A repeatable update routine

For each change:

1. Edit the source file in your working copy or repository editor.
2. Preview the page locally if possible, then check phone width and links.
3. Commit or save the change to the repository.
4. Confirm the deployment ran from the expected branch.
5. Open the production address and verify the changed content.

Make a small, clear change first if you are changing both content and deployment settings. Separating the two makes failures easier to identify. Keep an occasional backup of the source outside the hosting dashboard. Git history is useful, but it is not a substitute for protecting your account and important files.

## Keep your site lightweight and accessible

Resize photographs before uploading them. A multi-megabyte image can make a page slow for visitors on mobile connections. Give meaningful images alternative text that explains what the image contributes; use empty alternative text for purely decorative images so screen readers can skip them. Use headings in a logical order, ensure text has enough contrast, and make links describe where they go.

Test the page using only a keyboard: press Tab to move through links and controls, and check that focus is visible. Ensure the page works when zoomed and on a narrow screen. These checks do not require a paid accessibility scanner, and they catch common problems before visitors do.

Keep the content current. Update contact links, dates, and external destinations when they change. If a page is no longer relevant, remove or clearly archive it rather than leaving an inaccurate page live. Think about whether information belongs on the public web before adding it; static sites are easy to share and copy.

## What static hosting does not do

Static hosting serves public assets. It does not provide a private place to store an API key, a database with access controls, or a safe transaction processor. Anything included in HTML, CSS, JavaScript, or a downloadable asset can be retrieved by a visitor. Hiding a file by making its name obscure is not access control.

Do not collect sensitive information in a form unless you have deliberately chosen and configured a backend designed to handle it. A browser form may send data to a third party with its own retention policy and charges. Tell visitors what information you collect and why, and follow the laws and professional obligations that apply to your organization.

For payments, use a reputable provider's hosted checkout or an appropriately designed integration. Never place payment-card data, secret API keys, passwords, patient information, or customer records in the public repository. If you need accounts, private content, or server-side processing, get technical and privacy advice before launching.

## Troubleshooting checklist

### The site is missing after an update

Check the host's deployment status, the commit deployed, and the selected production branch. Confirm the published directory still contains `index.html`. If the deployment is successful, reload without the browser cache and check whether a recent path change broke the page.

### The custom domain does not resolve

Check that the domain was added to the host and that every DNS record matches the official instructions. Verify the record name as well as its value. Do not repeatedly change records while DNS is still propagating; wait for the provider's verification status and use its diagnostic guidance.

### The page loads but HTTPS does not

Confirm that the provider has verified the domain and issued the certificate. Follow its current HTTPS guidance. Do not ask visitors to bypass a browser certificate warning. Keep the provider URL available while troubleshooting so you have a known-working way to reach the site.

### A broken link appears only on one page

Check the path from the page's actual URL. A relative link in a nested folder resolves differently than one at the root. Confirm capitalization and file extensions, then test the exact link in a fresh browser tab.

## Monthly five-minute check

- Open the live site on a phone-sized screen.
- Test the most important links and contact method.
- Confirm HTTPS and the custom-domain renewal date.
- Review recent deployments for failures or unexpected changes.
- Confirm the repository and hosting accounts still have secure recovery methods.
- Remove obsolete drafts, credentials, or accidentally published files; rotate credentials if any secret was exposed.

## Official references

- [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [GitHub Pages HTTPS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/securing-your-github-pages-site-with-https)
- [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Cloudflare DNS documentation](https://developers.cloudflare.com/dns/)
- [GitHub documentation on repository visibility](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)

## Keep learning

You do not need to understand every networking term to keep a small website online. Keep the source, know which host publishes it, verify each change, and be cautious with DNS and private information. Those habits make a simple site dependable—and make it much easier to move when your needs change.
