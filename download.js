/**
 * Wire Download CTAs to the latest GitHub release asset for this OS.
 * Static-site friendly: client-side fetch of the public releases API + navigator
 * OS sniff. On any failure, keep the releases/latest page as the href.
 *
 * Note: api.github.com/.../releases/latest skips prereleases. During alpha we
 * fall back to the releases list and take the newest published release that
 * has a matching zip.
 *
 * Elements:
 *   [data-download-cta]  - all download buttons (header stays "Download")
 *   #download-primary    - hero button gets OS/tag label
 *   #download-note       - optional status line under the hero CTA
 */
(function () {
    var FALLBACK =
        (typeof CONFIG !== "undefined" && CONFIG.links && CONFIG.links.releasesLatest) ||
        "https://github.com/Project-Sylos/Sylos/releases/latest";
    var API_LATEST =
        (typeof CONFIG !== "undefined" && CONFIG.releaseApiLatest) ||
        "https://api.github.com/repos/Project-Sylos/Sylos/releases/latest";
    var API_LIST =
        (typeof CONFIG !== "undefined" && CONFIG.releaseApiList) ||
        "https://api.github.com/repos/Project-Sylos/Sylos/releases?per_page=10";

    function detectPlatform() {
        var ua = (navigator.userAgent || "").toLowerCase();
        var platform = (navigator.platform || "").toLowerCase();
        var uaData = navigator.userAgentData;
        if (uaData && typeof uaData.platform === "string") {
            var p = uaData.platform.toLowerCase();
            if (p.indexOf("win") >= 0) return "windows";
            if (p.indexOf("mac") >= 0) return "macos";
            if (p.indexOf("linux") >= 0 || p.indexOf("chrome os") >= 0) return "linux";
        }
        if (platform.indexOf("win") >= 0 || ua.indexOf("windows") >= 0) return "windows";
        if (
            platform.indexOf("mac") >= 0 ||
            ua.indexOf("mac os") >= 0 ||
            ua.indexOf("macintosh") >= 0
        ) {
            return "macos";
        }
        return "linux";
    }

    function assetNeedle(platform) {
        if (platform === "windows") return "windows-amd64";
        if (platform === "linux") return "linux-amd64";
        return null;
    }

    function platformLabel(platform) {
        if (platform === "windows") return "Windows";
        if (platform === "macos") return "macOS";
        return "Linux";
    }

    function findAsset(assets, needle) {
        if (!needle || !Array.isArray(assets)) return null;
        for (var i = 0; i < assets.length; i++) {
            var name = (assets[i] && assets[i].name) || "";
            if (name.toLowerCase().indexOf(needle) >= 0 && assets[i].browser_download_url) {
                return assets[i];
            }
        }
        return null;
    }

    function pickRelease(data, needle) {
        if (!data) return null;
        if (Array.isArray(data)) {
            for (var i = 0; i < data.length; i++) {
                var rel = data[i];
                if (!rel || rel.draft) continue;
                if (findAsset(rel.assets, needle)) return rel;
            }
            for (var j = 0; j < data.length; j++) {
                if (data[j] && !data[j].draft) return data[j];
            }
            return null;
        }
        return data;
    }

    function fetchJson(url) {
        return fetch(url, {
            headers: { Accept: "application/vnd.github+json" },
        }).then(function (res) {
            if (!res.ok) throw new Error("release api " + res.status);
            return res.json();
        });
    }

    function loadRelease(needle) {
        return fetchJson(API_LATEST)
            .then(function (data) {
                var asset = findAsset(data.assets, needle);
                if (asset) return data;
                return fetchJson(API_LIST).then(function (list) {
                    return pickRelease(list, needle);
                });
            })
            .catch(function () {
                return fetchJson(API_LIST).then(function (list) {
                    return pickRelease(list, needle);
                });
            });
    }

    function setCta(btn, href, heroLabel, downloadName) {
        if (!btn) return;
        btn.href = href || FALLBACK;
        if (btn.id === "download-primary" && heroLabel) {
            btn.textContent = heroLabel;
        }
        if (downloadName) {
            btn.setAttribute("download", downloadName);
        } else {
            btn.removeAttribute("download");
        }
    }

    function setAllCtas(href, heroLabel, downloadName) {
        document.querySelectorAll("[data-download-cta]").forEach(function (btn) {
            setCta(btn, href, heroLabel, downloadName);
        });
    }

    function setNote(el, text) {
        if (!el) return;
        el.textContent = text || "";
        el.hidden = !text;
    }

    function wire() {
        var note = document.getElementById("download-note");
        var ctas = document.querySelectorAll("[data-download-cta]");
        if (!ctas.length) return;

        var platform = detectPlatform();
        var labelOs = platformLabel(platform);
        var needle = assetNeedle(platform);

        setAllCtas(FALLBACK, "Download Sylos", null);
        if (!needle) {
            setAllCtas(FALLBACK, "Get Sylos", null);
            setNote(
                note,
                "macOS builds are not packaged yet. Open the releases page to grab Linux or Windows, or watch for a macOS zip later."
            );
            return;
        }

        setAllCtas(FALLBACK, "Download for " + labelOs, null);
        setNote(note, "Fetching the latest " + labelOs + " build…");

        loadRelease(needle)
            .then(function (data) {
                if (!data) throw new Error("no release");
                var asset = findAsset(data.assets, needle);
                var tag = data.tag_name || "";
                if (!asset) {
                    setAllCtas(FALLBACK, "Download for " + labelOs, null);
                    setNote(
                        note,
                        "No " +
                            labelOs +
                            " zip on the newest release yet. Opening the releases page instead."
                    );
                    return;
                }
                setAllCtas(
                    asset.browser_download_url,
                    "Download for " + labelOs + (tag ? " (" + tag + ")" : ""),
                    asset.name
                );
                setNote(
                    note,
                    "Alpha build for " +
                        labelOs +
                        " (amd64). Prefer another OS? See all releases."
                );
            })
            .catch(function () {
                setAllCtas(FALLBACK, "Download for " + labelOs, null);
                setNote(
                    note,
                    "Could not reach GitHub from this page. The button opens the latest release page instead."
                );
            });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", wire);
    } else {
        wire();
    }
})();
