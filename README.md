# JOQ article template for Cloudflare Workers

The sample is `public/artikull/1406340.html`. Cloudflare serves uploaded articles directly at their `/artikull/<ID>.html` URLs. Requests without a matching file, including the homepage, redirect to the same path and query string on `https://joq-albania.com`.

## Add articles

Copy your HTML files into `public/artikull/`, using the ID as the filename, such as `1406341.html`. You can copy the sample and edit its title, metadata, lead image, and story. The sample embeds its stylesheet, fonts, logo, and article images.

Run `npx wrangler deploy` after adding or editing files. The new file is then available at `/artikull/1406341.html`. The routing configuration preserves the `.html` extension.

## First deployment

1. Extract the ZIP and open a terminal in the folder containing `wrangler.jsonc`.
2. Run `npx wrangler login` to connect your Cloudflare account.
3. Run `npx wrangler deploy`. Wrangler prints your Worker URL.
