(function () {
    function pathPrefix() {
        return location.pathname.includes("/blog/") ? "../" : "";
    }

    function currentLogoSrc(prefix) {
        if (window.SylosTheme && typeof window.SylosTheme.logoSrc === "function") {
            return window.SylosTheme.logoSrc(window.SylosTheme.get());
        }
        return prefix + "assets/logos/sylos-wordmark-obsidian.png";
    }

    function injectChrome() {
        if (document.getElementById("site-header")) {
            return;
        }

        var prefix = pathPrefix();
        var isBlog = prefix === "../";
        var homeHref = prefix + "index.html";
        var blogHref = isBlog ? "index.html" : "blog/index.html";
        var privacyHref = prefix + "privacy.html";
        var logoSrc = currentLogoSrc(prefix);
        var theme = window.SylosTheme ? window.SylosTheme.get() : "obsidian";
        var nextFull = theme === "quartz" ? "Switch to dark theme" : "Switch to light theme";
        var pressed = theme === "quartz" ? "true" : "false";
        var releasesLatest =
            typeof CONFIG !== "undefined" && CONFIG.links && CONFIG.links.releasesLatest
                ? CONFIG.links.releasesLatest
                : "https://github.com/Project-Sylos/Sylos/releases/latest";

        var themeBtn =
            '<button type="button" class="theme-toggle" data-theme-toggle aria-label="' +
            nextFull +
            '" title="' +
            nextFull +
            '" aria-pressed="' +
            pressed +
            '">' +
            '  <svg class="theme-toggle-icon theme-toggle-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '    <circle cx="12" cy="12" r="4"/>' +
            '    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>' +
            "  </svg>" +
            '  <svg class="theme-toggle-icon theme-toggle-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '    <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3a7 7 0 0 0 11.5 11.5z"/>' +
            "  </svg>" +
            "</button>";

        var downloadBtn =
            '<a href="' +
            releasesLatest +
            '" class="btn btn-primary site-header-download" data-download-cta target="_blank" rel="noopener noreferrer">Download</a>';

        var root = document.createElement("div");
        root.innerHTML =
            '<header id="site-header" class="site-header">' +
            '  <div class="site-header-inner">' +
            '    <a href="' +
            homeHref +
            '" class="site-header-logo" aria-label="Home">' +
            '      <img src="' +
            logoSrc +
            '" alt="Sylos" data-sylos-logo>' +
            "    </a>" +
            '    <nav class="site-header-nav" aria-label="Site">' +
            '      <a href="' +
            homeHref +
            '#features" class="site-header-link">Why Sylos</a>' +
            '      <a href="' +
            homeHref +
            '#connectors" class="site-header-link">File systems</a>' +
            '      <a href="' +
            homeHref +
            '#compare" class="site-header-link">Compare</a>' +
            '      <a href="' +
            homeHref +
            '#faq" class="site-header-link">FAQ</a>' +
            '      <a href="' +
            blogHref +
            '" class="site-header-link">Blog</a>' +
            '      <a href="" data-link="github" target="_blank" rel="noopener noreferrer" class="site-header-link">Source</a>' +
            "    </nav>" +
            '    <div class="site-header-actions">' +
            themeBtn +
            downloadBtn +
            '      <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="site-drawer" aria-label="Open navigation">' +
            '        <span class="nav-toggle-bar" aria-hidden="true"></span>' +
            '        <span class="nav-toggle-bar" aria-hidden="true"></span>' +
            '        <span class="nav-toggle-bar" aria-hidden="true"></span>' +
            "      </button>" +
            "    </div>" +
            "  </div>" +
            "</header>" +
            '<div class="nav-overlay" id="nav-overlay" hidden></div>' +
            '<aside id="site-drawer" class="site-drawer" aria-hidden="true">' +
            '  <div class="site-drawer-panel">' +
            '    <div class="site-drawer-header">' +
            '      <a href="' +
            homeHref +
            '" class="site-drawer-logo" aria-label="Home" title="Home">' +
            '        <img src="' +
            logoSrc +
            '" alt="Sylos" data-sylos-logo>' +
            "      </a>" +
            '      <button type="button" class="site-drawer-close" id="nav-close" aria-label="Close navigation">&times;</button>' +
            "    </div>" +
            '    <nav class="site-drawer-nav" aria-label="Site">' +
            '      <a href="' +
            homeHref +
            '#features" class="site-drawer-link">Why Sylos</a>' +
            '      <a href="' +
            homeHref +
            '#connectors" class="site-drawer-link">File systems</a>' +
            '      <a href="' +
            homeHref +
            '#compare" class="site-drawer-link">Compare</a>' +
            '      <a href="' +
            homeHref +
            '#community" class="site-drawer-link">Community</a>' +
            '      <a href="' +
            homeHref +
            '#faq" class="site-drawer-link">FAQ</a>' +
            '      <a href="' +
            blogHref +
            '" class="site-drawer-link">Blog</a>' +
            '      <a href="' +
            homeHref +
            '#download" class="site-drawer-link">Download</a>' +
            '      <a href="" data-link="github" target="_blank" rel="noopener noreferrer" class="site-drawer-link">Source</a>' +
            '      <a href="' +
            privacyHref +
            '" class="site-drawer-link">Privacy</a>' +
            "    </nav>" +
            "  </div>" +
            "</aside>";

        while (root.firstChild) {
            document.body.insertBefore(root.firstChild, document.body.firstChild);
        }
    }

    function populateConfigLinks() {
        if (typeof CONFIG === "undefined" || !CONFIG.links) {
            return;
        }
        document.querySelectorAll("[data-link]").forEach(function (element) {
            var linkKey = element.getAttribute("data-link");
            if (CONFIG.links[linkKey]) {
                element.href = CONFIG.links[linkKey];
            }
        });
    }

    function populateExternalIcons() {
        if (typeof CONFIG === "undefined" || !CONFIG.externalIcons) {
            return;
        }
        var base = CONFIG.externalIcons.base || "";
        var files = CONFIG.externalIcons.files || {};
        document.querySelectorAll("[data-external-icon]").forEach(function (img) {
            var key = img.getAttribute("data-external-icon");
            if (files[key]) {
                img.src = base + files[key];
            }
        });
    }

    function initDrawer() {
        var toggle = document.getElementById("nav-toggle");
        var closeBtn = document.getElementById("nav-close");
        var drawer = document.getElementById("site-drawer");
        var overlay = document.getElementById("nav-overlay");

        if (!toggle || !drawer || !overlay) {
            return;
        }

        function setOpen(open) {
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
            drawer.classList.toggle("is-open", open);
            drawer.setAttribute("aria-hidden", open ? "false" : "true");
            document.body.classList.toggle("nav-drawer-open", open);
            overlay.hidden = !open;
        }

        function openDrawer() {
            setOpen(true);
        }

        function closeDrawer() {
            setOpen(false);
        }

        toggle.addEventListener("click", function () {
            if (drawer.classList.contains("is-open")) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });

        closeBtn.addEventListener("click", closeDrawer);
        overlay.addEventListener("click", closeDrawer);

        drawer.querySelectorAll(".site-drawer-link, .site-drawer-logo").forEach(function (link) {
            link.addEventListener("click", closeDrawer);
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && drawer.classList.contains("is-open")) {
                closeDrawer();
            }
        });
    }

    var COMPARE_TIPS = {
        cost:
            "Ballpark from public list prices, not a quote.",
        "cost-cloudsfer":
            "Paid tiers work out to roughly $0.80–$1.20 per GB once you include plan allowances and overage. There is a free tier, but it is only about 1 GB, so it is not useful for most migrations.",
        "cost-sharegate":
            "Not billed per GB. Annual Migrate licenses start around $6k (Essentials) and about $10k for Pro, with Ultimate on request. Data volume is unlimited under the license.",
        "cost-movebot":
            "Files are pay-per-GB, published at up to about $0.75/GB (USD), often lower at higher volume. Mailboxes are priced per transfer instead.",
        "cost-vendor":
            "First-party migration tools are usually included with the cloud subscription, subject to that provider's own quotas and support limits.",
        plan:
            "A dry-run flag or filter alone does not count. You need to shape the discovered work set before launch and run that shaped set.",
        "plan-sylos":
            "After discovery, search and exclude in the copy-plan review. You see exactly what a change catches, then override individual items before anything moves.",
        "path-sharegate":
            "ShareGate path and naming checks are strongest in SharePoint-oriented migrations, not a general cross-filesystem bulk rename/fix tool.",
        "path-movebot":
            "Very long paths are still usually a manual restructure. Discovery scan lists name and path issues first; sanitization and Content Options rules can rewrite illegal characters and duplicates during the move.",
        "path-vendor":
            "First-party tools often skip or fail long paths instead of offering a cross-FS bulk fix before copy.",
        retry:
            "A fresh sync or delta that re-lists the whole tree does not count. Scans are not free on throttled clouds: listing a large SharePoint library can take hours under folder-list rate limits, and that work eats into the same budget you need for transfers.",
        "rclone-rescan":
            "Rclone can skip already-copied files on a rerun, but it still re-walks the tree. That listing pass is what this row is ruling out.",
        "retry-cloudsfer":
            "Error analysis can resume a finished job and retry failed files. Delta migration is different: it re-lists changed or new content, so it does not count for this row.",
        "retry-sharegate":
            "Failed items are usually re-copied by selecting them again or running incremental copy. Incremental mode crawls source and destination to decide what to move, so it is not a failure-ledger retry without rediscovery.",
        "retry-movebot":
            "Rerun Failures resets failed file status and retries them. Movebot documents that this does not require a re-scan of the source.",
        "retry-vendor":
            "Some first-party tools can rerun failed tasks or partitions, but that often means re-running the task or a delta rather than a dedicated no-rescan failure list. Behavior varies by product.",
        resume:
            "This is about pausing an in-progress job and continuing without rediscovering the estate. Retrying failed items after a run is the row above. Sylos and Movebot document that mid-run path.",
        "resume-vendor":
            "Most vendor tools stop or cancel, then restart with a rescan. Microsoft Migration Manager can pause and resume a task; Google Workspace Migrate is closer to stop/cancel then retry or delta; Box Shuttle is Stop Job then run again; Egnyte stop/restart does a full rescan; Dropbox first-party paths are mostly sync pause, not a migration-job resume.",
        scripts:
            "Means you can trigger a migration from a script or shell against an API or CLI you can reach. Self-hosted APIs count. A local CLI counts if you can SSH in and run it. Hosted products count only when they expose a clean enough public API to start work that way.",
        "scripts-sharegate":
            "ShareGate qualifies via its PowerShell module on a Windows machine you control (Pro/Ultimate packages).",
        "scripts-vendor":
            "Microsoft Migration Manager has PowerShell task creation. Many other first-party tools are admin-console only.",
        size:
            "Soft caps, not hard product limits. For large migration jobs it is usually better to split drives or folders into smaller root partitions and migrate those separately, rather than pointing one job at everything.",
        "size-rclone":
            "No published job-size ceiling, but large folders still hit soft caps: directory listings use memory until spilled to disk, and verbose logging on huge sessions can fill the disk or get unstable.",
        "size-sharegate":
            "ShareGate publishes practical guidance around 500k to 800k items per operation, with about 1 million as a ceiling, including versions in the count.",
        "size-vendor":
            "First-party tools usually want large estates split into many smaller inbound tasks, with provider quotas and per-task guidance rather than one giant job.",
        "tune-sylos":
            "Sylos autoscaler retunes the whole run live: workers, memory budgets, persistence write buffering, and related throughput knobs. It steps targets down when throttle, memory pressure, or failed efficiency probes show a setting is not sustainable.",
        "tune-rclone":
            "You can override presets at start (--transfers, --checkers, --tpslimit, and more). Those concurrency knobs do not take effect mid-run in current releases; bandwidth can still be changed live.",
        perm:
            "Even a check or tilde here is pair-dependent. How much ACL/sharing metadata survives depends on the source and destination, and none of these tools map every permission model perfectly.",
        "perm-rclone":
            "Rclone can map some permissions where the backends support it. Coverage and fidelity vary by provider pair.",
        "perm-vendor":
            "Often optional or partial, and commonly off or limited by default depending on the product and workload.",
        "ver-cloudsfer":
            "Version history support is limited and connector-dependent; treat it as partial rather than a full history migration guarantee.",
        "ver-vendor":
            "Many first-party tools can include versions, but it is often optional, slower, and off by default.",
    };

    function initCompareTips() {
        var openTipId = null;
        var bubble = null;
        var activeBtn = null;

        function closeTip() {
            if (bubble && bubble.parentNode) {
                bubble.parentNode.removeChild(bubble);
            }
            bubble = null;
            if (activeBtn) {
                activeBtn.setAttribute("aria-expanded", "false");
            }
            activeBtn = null;
            openTipId = null;
        }

        function placeBubble(btn) {
            var rect = btn.getBoundingClientRect();
            var gap = 8;
            var width = Math.min(448, window.innerWidth - 24);
            var left = Math.min(
                Math.max(12, rect.left + rect.width / 2 - width / 2),
                window.innerWidth - width - 12
            );
            bubble.style.width = width + "px";
            bubble.style.left = left + "px";
            bubble.style.top = "0px";
            var bubbleHeight = bubble.offsetHeight;
            var below = rect.bottom + gap;
            var above = rect.top - gap - bubbleHeight;
            if (below + bubbleHeight <= window.innerHeight - 12 || above < 12) {
                bubble.style.top = below + "px";
            } else {
                bubble.style.top = Math.max(12, above) + "px";
            }
        }

        function focusWithoutScroll(el) {
            if (!el || typeof el.focus !== "function") {
                return;
            }
            try {
                el.focus({ preventScroll: true });
            } catch (err) {
                var x = window.scrollX;
                var y = window.scrollY;
                el.focus();
                window.scrollTo(x, y);
            }
        }

        function openTip(btn) {
            var tipId = btn.getAttribute("data-tip-id");
            var text = COMPARE_TIPS[tipId];
            if (!text) {
                return;
            }
            if (openTipId === tipId) {
                closeTip();
                focusWithoutScroll(btn);
                return;
            }
            var scrollX = window.scrollX;
            var scrollY = window.scrollY;
            closeTip();
            openTipId = tipId;
            activeBtn = btn;
            btn.setAttribute("aria-expanded", "true");
            bubble = document.createElement("div");
            bubble.className = "compare-tip-bubble";
            bubble.setAttribute("role", "dialog");
            bubble.setAttribute("aria-label", btn.getAttribute("aria-label") || "Note");
            bubble.style.visibility = "hidden";
            var closeBtn = document.createElement("button");
            closeBtn.type = "button";
            closeBtn.className = "compare-tip-close";
            closeBtn.setAttribute("aria-label", "Close note");
            closeBtn.textContent = "\u00d7";
            closeBtn.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                closeTip();
                focusWithoutScroll(btn);
            });
            var body = document.createElement("div");
            body.textContent = text;
            bubble.appendChild(closeBtn);
            bubble.appendChild(body);
            document.body.appendChild(bubble);
            placeBubble(btn);
            bubble.style.visibility = "visible";
            focusWithoutScroll(btn);
            window.scrollTo(scrollX, scrollY);
        }

        document.addEventListener("mousedown", function (e) {
            var tipBtn = e.target.closest && e.target.closest(".compare-tip");
            if (tipBtn && e.button === 0) {
                // Sticky/overflow table cells scroll the page when the button takes focus.
                e.preventDefault();
            }
            if (!bubble) {
                return;
            }
            if (bubble.contains(e.target)) {
                return;
            }
            if (activeBtn && activeBtn.contains(e.target)) {
                return;
            }
            if (tipBtn) {
                return;
            }
            closeTip();
        });

        document.addEventListener("click", function (e) {
            var tipBtn = e.target.closest && e.target.closest(".compare-tip");
            if (!tipBtn) {
                return;
            }
            e.preventDefault();
            e.stopPropagation();
            openTip(tipBtn);
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && bubble) {
                closeTip();
            }
        });

        window.addEventListener(
            "resize",
            function () {
                if (bubble && activeBtn) {
                    placeBubble(activeBtn);
                }
            },
            { passive: true }
        );

        window.addEventListener(
            "scroll",
            function () {
                if (bubble && activeBtn) {
                    placeBubble(activeBtn);
                }
            },
            { passive: true, capture: true }
        );
    }

    function focusWithoutScrollEl(el) {
        if (!el || typeof el.focus !== "function") {
            return;
        }
        try {
            el.focus({ preventScroll: true });
        } catch (err) {
            var x = window.scrollX;
            var y = window.scrollY;
            el.focus();
            window.scrollTo(x, y);
        }
    }

    function initShotLightbox() {
        var overlay = null;
        var lastFocus = null;

        function closeLightbox() {
            if (overlay && overlay.parentNode) {
                overlay.parentNode.removeChild(overlay);
            }
            overlay = null;
            document.documentElement.classList.remove("shot-lightbox-open");
            if (lastFocus) {
                focusWithoutScrollEl(lastFocus);
            }
            lastFocus = null;
        }

        function openLightbox(img, trigger) {
            closeLightbox();
            lastFocus = trigger || img;
            var scrollX = window.scrollX;
            var scrollY = window.scrollY;
            overlay = document.createElement("div");
            overlay.className = "shot-lightbox";
            overlay.setAttribute("role", "dialog");
            overlay.setAttribute("aria-modal", "true");
            overlay.setAttribute("aria-label", img.getAttribute("alt") || "Screenshot");
            var closeBtn = document.createElement("button");
            closeBtn.type = "button";
            closeBtn.className = "shot-lightbox-close";
            closeBtn.setAttribute("aria-label", "Close screenshot");
            closeBtn.textContent = "\u00d7";
            var figure = document.createElement("figure");
            figure.className = "shot-lightbox-figure";
            var big = document.createElement("img");
            var lightboxBase = img.getAttribute("data-lightbox-screenshot");
            var theme = window.SylosTheme && window.SylosTheme.get ? window.SylosTheme.get() : "obsidian";
            if (lightboxBase && window.SylosTheme && window.SylosTheme.screenshotSrc) {
                big.src = window.SylosTheme.screenshotSrc(lightboxBase, theme);
            } else {
                big.src = img.currentSrc || img.src;
            }
            big.alt = img.getAttribute("alt") || "";
            figure.appendChild(big);
            overlay.appendChild(closeBtn);
            overlay.appendChild(figure);
            overlay.addEventListener("click", function (e) {
                if (e.target === overlay || e.target === closeBtn) {
                    closeLightbox();
                }
            });
            document.body.appendChild(overlay);
            document.documentElement.classList.add("shot-lightbox-open");
            focusWithoutScrollEl(closeBtn);
            window.scrollTo(scrollX, scrollY);
        }

        document.addEventListener("click", function (e) {
            var btn = e.target.closest && e.target.closest(".shot-zoom");
            if (!btn) {
                return;
            }
            var img = btn.querySelector("img");
            if (!img) {
                return;
            }
            e.preventDefault();
            openLightbox(img, btn);
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && overlay) {
                closeLightbox();
            }
        });
    }

    function initCompareMobile() {
        var sourceTable = document.querySelector(".compare-table");
        var list = document.querySelector(".compare-mobile-list");
        var select = document.getElementById("compare-vs");
        if (!sourceTable || !list || !select) {
            return;
        }

        function cellInner(cell) {
            var wrap = document.createElement("div");
            wrap.className = "compare-mobile-val-body";
            Array.prototype.forEach.call(cell.childNodes, function (node) {
                wrap.appendChild(node.cloneNode(true));
            });
            return wrap;
        }

        function render() {
            var col = parseInt(select.value, 10);
            if (!col || col < 2) {
                col = 2;
            }
            var headCells = sourceTable.querySelectorAll("thead th");
            var otherLabel = "Other";
            if (headCells[col]) {
                otherLabel = headCells[col].innerText.replace(/\s+/g, " ").trim();
            }
            list.innerHTML = "";
            sourceTable.querySelectorAll("tbody tr").forEach(function (row) {
                var cells = row.children;
                if (cells.length <= col) {
                    return;
                }
                var article = document.createElement("article");
                article.className = "compare-mobile-row";

                var feature = document.createElement("div");
                feature.className = "compare-mobile-feature";
                Array.prototype.forEach.call(cells[0].childNodes, function (node) {
                    feature.appendChild(node.cloneNode(true));
                });
                article.appendChild(feature);

                var vals = document.createElement("div");
                vals.className = "compare-mobile-vals";

                var sylos = document.createElement("div");
                sylos.className = "compare-mobile-val compare-mobile-val--sylos";
                var sylosLabel = document.createElement("span");
                sylosLabel.className = "compare-mobile-val-label";
                sylosLabel.textContent = "Sylos";
                sylos.appendChild(sylosLabel);
                sylos.appendChild(cellInner(cells[1]));
                vals.appendChild(sylos);

                var other = document.createElement("div");
                other.className = "compare-mobile-val compare-mobile-val--other";
                var otherName = document.createElement("span");
                otherName.className = "compare-mobile-val-label";
                otherName.textContent = otherLabel;
                other.appendChild(otherName);
                other.appendChild(cellInner(cells[col]));
                vals.appendChild(other);

                article.appendChild(vals);
                list.appendChild(article);
            });
        }

        select.addEventListener("change", render);
        render();
    }

    function initFaqSmooth() {
        document.querySelectorAll("details.faq-item").forEach(function (details) {
            var panel = details.querySelector(".faq-item-panel");
            if (!panel) {
                return;
            }
            var summary = details.querySelector("summary");
            if (!summary) {
                return;
            }
            summary.addEventListener("click", function (e) {
                if (!details.open) {
                    return;
                }
                e.preventDefault();
                panel.style.gridTemplateRows = "0fr";
                var done = false;
                function finish() {
                    if (done) {
                        return;
                    }
                    done = true;
                    panel.removeEventListener("transitionend", onEnd);
                    details.removeAttribute("open");
                    panel.style.gridTemplateRows = "";
                }
                function onEnd(ev) {
                    if (ev.target !== panel || ev.propertyName !== "grid-template-rows") {
                        return;
                    }
                    finish();
                }
                panel.addEventListener("transitionend", onEnd);
                window.setTimeout(finish, 320);
            });
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        injectChrome();
        populateConfigLinks();
        populateExternalIcons();
        initDrawer();
        initCompareTips();
        initFaqSmooth();
        initShotLightbox();
        initCompareMobile();
        if (window.SylosTheme && typeof window.SylosTheme.refreshControls === "function") {
            window.SylosTheme.refreshControls();
        }
    });
})();
