# Roam Egypt

A static travel-story site for exploring visitor photos, ratings, and places in Egypt.
The interface is available in English and Arabic, with a right-to-left layout for Arabic.

## Publish with GitHub Pages

1. Create a public repository named `roam-egypt`.
2. Push the files in this folder to the repository's `main` branch.
3. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
4. The workflow in `.github/workflows/pages.yml` deploys the site after each push to `main`. GitHub shows the published URL under **Settings → Pages**.
5. In Google Cloud Console, add the Pages site origin to the OAuth client's **Authorized JavaScript origins**. For a project site, this is `https://<your-github-username>.github.io` (without `/roam-egypt`). Keep **Authorized redirect URIs** empty for the popup sign-in flow.

For local Google sign-in testing, also authorize `http://localhost:8000`.

## Current demo limitations

This is a static front end. Google sign-in displays the account in the browser, but secure server-side token verification is not configured. Visitor submissions are saved in that browser only; they are not uploaded or shared between visitors. Public photo and video posting requires a backend and media storage.
