# Website health check

The script `scripts/site-health-check.sh` checks a small set of public endpoints for:

- `https://adriatec.me` — main website.
- `https://web.adriatec.me` — Web Studio website.

It follows redirects and expects the final response to be HTTP 200. The default checks include the main catalogue page and stylesheet, the three Web Studio language homepages, a service detail page and the shared service stylesheet.

## Run

```bash
./scripts/site-health-check.sh
```

Override the base URLs for a staging environment:

```bash
ADRIATEC_MAIN_URL="https://staging.example.com" \
ADRIATEC_WEB_URL="https://web-staging.example.com" \
./scripts/site-health-check.sh
```

The script uses GET requests only. It does not test form delivery, authenticate, modify files or deploy changes.

A successful HTTP response confirms endpoint availability, not that every page feature, image, form or PDF works in a browser. Use a separate functional test for those behaviours.