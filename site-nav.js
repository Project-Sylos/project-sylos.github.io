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
        var nextLabel = theme === "quartz" ? "Dark" : "Light";
        var nextFull = theme === "quartz" ? "Switch to dark theme" : "Switch to light theme";
        var nextIcon = theme === "quartz" ? "☾" : "☀";
        var pressed = theme === "quartz" ? "true" : "false";

        var themeBtn =
            '<button type="button" class="theme-toggle" data-theme-toggle aria-label="' +
            nextFull +
            '" title="' +
            nextFull +
            '" aria-pressed="' +
            pressed +
            '">' +
            '  <span class="theme-toggle-icon" data-theme-toggle-icon aria-hidden="true">' +
            nextIcon +
            "</span>" +
            '  <span class="theme-toggle-label" data-theme-toggle-label>' +
            nextLabel +
            "</span>" +
            "</button>";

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
            '#faq" class="site-drawer-link">FAQ</a>' +
            '      <a href="' +
            blogHref +
            '" class="site-drawer-link">Blog</a>' +
            '      <a href="" data-link="github" target="_blank" rel="noopener noreferrer" class="site-drawer-link">Source</a>' +
            '      <a href="' +
            homeHref +
            '#community" class="site-drawer-link">Community</a>' +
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

    document.addEventListener("DOMContentLoaded", function () {
        injectChrome();
        populateConfigLinks();
        populateExternalIcons();
        initDrawer();
        if (window.SylosTheme && typeof window.SylosTheme.refreshControls === "function") {
            window.SylosTheme.refreshControls();
        }
    });
})();
