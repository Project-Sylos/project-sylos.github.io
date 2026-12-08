// Configuration for Sylos landing page
const CONFIG = {
    links: {
        // organization page: entry point for repos, releases context, and contributing
        github: "https://github.com/Project-Sylos",
        // Hub repo releases (latest page is the safe static fallback)
        releases: "https://github.com/Project-Sylos/Sylos/releases",
        releasesLatest: "https://github.com/Project-Sylos/Sylos/releases/latest",
        // Help widget links (from Sylos-UI HelpModalContext)
        wiki: "https://github.com/Project-Sylos/Sylos/wiki",
        issues: "https://github.com/Project-Sylos/Sylos/issues",
        discussions: "https://github.com/orgs/Project-Sylos/discussions",
        blog: "blog/index.html",
        privacy: "privacy.html",
    },
    // Public GitHub API (CORS-ok from the browser for public repos).
    // /releases/latest ignores prereleases, so alpha builds use the list endpoint.
    releaseApiLatest: "https://api.github.com/repos/Project-Sylos/Sylos/releases/latest",
    releaseApiList: "https://api.github.com/repos/Project-Sylos/Sylos/releases?per_page=10",
    /*
     * Connector brand logos — single source of truth in Sylos-UI.
     * Served via jsDelivr (CDN-cached) so this site does not copy the files.
     * Pin `ref` to a tag/commit later if you want stricter reproducibility than @main.
     */
    externalIcons: {
        base: "https://cdn.jsdelivr.net/gh/Project-Sylos/Sylos-UI@main/src/assets/external/",
        files: {
            "google-drive": "Google_Drive_Logo.svg",
            dropbox: "dropbox-1-logo-png-transparent.png",
            onedrive: "onedrive.webp",
            sharepoint: "sharepoint.svg",
            box: "BOX.svg",
        },
    },
};
