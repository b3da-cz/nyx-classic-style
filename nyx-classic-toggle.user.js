// ==UserScript==
// @name         Nyx.cz – Classic Style Toggle
// @namespace    https://nyx.cz/
// @version      1.0.0
// @description  1-click přepínač mezi novým Nyxem (Catppuccin / jakýkoli skin) a přesným původním tmavým stylem s levým menu.
// @match        https://nyx.cz/*
// @match        https://*.nyx.cz/*
// @run-at       document-start
// @grant        GM_registerMenuCommand
// ==/UserScript==

(() => {
  'use strict';

  const STORAGE_KEY = 'nyx_classic_mode';
  const ROOT_CLASS = 'nyx-classic';
  const STYLE_ID = 'nyx-classic-style';
  const TOGGLE_ID = 'nyx-classic-toggle-item';

  // Exact classic Nyx CSS extracted from old nc.css + old.png, mapped to the new DOM.
  // Scoped strictly under `html.nyx-classic` so toggling OFF leaves new Nyx 100% untouched.
  const CLASSIC_CSS = `
/* ==========================================================================
   1. Classic Design Tokens (overrides Catppuccin / Payne / Dark / skin-auto)
   ========================================================================== */
html.nyx-classic {
  color-scheme: dark !important;

  --font-sans: Verdana, Arial, sans-serif;
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;

  --fs-xs: 10px;
  --fs-sm: 11px;
  --fs-base: 12px;
  --fs-md: 12px;
  --fs-lg: 13px;
  --fs-xl: 15px;
  --lh: 1.4;
  --lh-prose: 1.4;
  --fw-regular: 400;
  --fw-medium: 400;
  --fw-semibold: 700;

  --sp-1: 3px;
  --sp-2: 5px;
  --sp-3: 8px;
  --sp-4: 10px;
  --sp-5: 15px;
  --sp-6: 20px;

  --r-sm: 0px;
  --r: 3px;
  --r-md: 3px;
  --r-lg: 0px;
  --r-pill: 3px;

  --ctl-sm: 20px;
  --ctl: 24px;
  --ctl-lg: 28px;
  --topbar-h: 30px;
  --tabs-h: 24px;

  --heading-weight: 700;
  --menu-indicator-height: 0px;
  --post-gap: 0px;

  --color-bg: #151515;
  --color-surface: #151515;
  --color-panel: #232526;
  --color-panel-soft: #1c1d1e;
  --color-text: #cccccc;
  --color-text-muted: #707275;
  --color-icon-muted: #707275;

  --color-link: #d0eb6a;
  --color-link-hover: #d0eb6a;
  --color-link-prose: #b60f0f;
  --color-accent: #d0eb6a;
  --color-accent-soft: #333333;
  --color-accent-border: #d0eb6a;

  --color-new: #b60f0f;
  --color-positive: #0e7e17;
  --color-negative: #b60f0f;
  --color-positive-soft: #1a2b1c;
  --color-negative-soft: #2c1515;
  --color-warning: #e0a040;
  --color-warning-soft: #302818;
  --color-focus: rgba(208, 235, 106, 0.35);

  --color-border: #333333;
  --color-border-soft: #171819;
  --color-menu-bg: #222222;
  --color-menu-text: #d0eb6a;
  --color-menu-hover: #444444;
  --color-menu-active: #444444;
  --color-menu-indicator: #d0eb6a;
  --color-block-header-bg: #232526;
  --color-block-header-text: #707275;
  --color-bar-bg: #151515;

  --color-input-bg: #2f2f2f;
  --color-input-border: #555555;
  --color-btn-bg: #363636;
  --color-btn-border: #555555;
  --color-btn-hover: #454545;
  --color-chip-bg: #232526;
  --color-hover: rgba(255, 255, 255, 0.04);
  --color-reminder: #3b3b3b;

  --color-map-bg: #0c0f10;
  --color-heat-1: #3e3f46;
  --color-heat-2: #484952;
  --color-heat-3: #52525f;
  --color-heat-4: #5c5c6b;
  --color-heat-5: #666677;
  --color-thumb-up: #b60f0f;
  --color-thumb-down: #b60f0f;
  --color-thumb-up-soft: transparent;
  --color-mobile-surface: #151515;

  --shadow-pop: 2px 2px 15px rgba(0, 0, 0, 0.4);
}

/* ==========================================================================
   2. Base Typography, Backgrounds & Strip New Skin Decorations
   ========================================================================== */
html.nyx-classic body {
  background-color: #151515 !important;
  color: #cccccc !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  line-height: 1.4 !important;
}

/* Kill Catppuccin paw prints, Payne gradient/vignette, Dark vignette & cat ears */
html.nyx-classic body::before,
html.nyx-classic body::after,
html.nyx-classic :is(#discussion-main, .layout-main) > .block:first-child > .block-header::after {
  display: none !important;
  content: none !important;
  background: none !important;
}

/* Kill seasonal Christmas mark in tabs */
html.nyx-classic .tab-season,
html.nyx-classic .season-mark {
  display: none !important;
}

/* Kill card / bar drop shadows from Catppuccin & Payne */
html.nyx-classic :where(.block, .card:not(.prose *), .front-band, .topics-tile, .create-tile, .page > .topbar, .page > .tabs) {
  box-shadow: none !important;
}

html.nyx-classic a {
  color: #d0eb6a;
  text-decoration: none;
}

html.nyx-classic .avatar,
html.nyx-classic .post-avatar .avatar {
  border-radius: 0 !important;
}

/* ==========================================================================
   3. Desktop Layout: Classic Left Vertical Sidebar & Full-Width Page
   ========================================================================== */
@media (min-width: 640px) {
  html.nyx-classic {
    --menubar-h: 0px;
    --classic-sidebar-w: 82px;
  }

  html.nyx-classic body {
    padding-left: var(--classic-sidebar-w) !important;
    padding-top: 0 !important;
    min-height: 100vh;
    box-sizing: border-box;
  }

  /* Override page-capped so content uses full viewport width like old Nyx */
  html.nyx-classic body.page-capped {
    --page-right: 0px !important;
    --page-w: 100% !important;
  }

  html.nyx-classic body.page-capped.chat-open {
    --page-right: calc(var(--chat-w) + var(--sp-4)) !important;
  }

  html.nyx-classic .page-capped .page {
    max-width: none !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
  }

  html.nyx-classic body.chat-open .page > :is(.alerts, .layout, .topbar, .tabs) {
    margin-right: calc(var(--chat-w) + var(--sp-4)) !important;
  }

  /* Fixed Left Vertical Menubar (matches old.png) */
  html.nyx-classic body > .menubar {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    bottom: 0 !important;
    width: var(--classic-sidebar-w) !important;
    height: 100vh !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
    justify-content: flex-start !important;
    padding: 4px 0 !important;
    margin: 0 !important;
    box-sizing: border-box !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    background: #222222 !important;
    background-image: none !important;
    border-right: 1px solid #151515 !important;
    z-index: 1001 !important;
    scrollbar-width: thin;
  }

  html.nyx-classic body > .menubar > .menubar-item {
    display: block !important;
    flex: 0 0 auto !important;
    width: 100% !important;
    margin: 0 !important;
    text-align: right !important;
    font-size: 11px !important;
    line-height: 1.4 !important;
  }

  html.nyx-classic body > .menubar > .menubar-item > a,
  html.nyx-classic body > .menubar > .menubar-item > button {
    display: block !important;
    width: 100% !important;
    box-sizing: border-box !important;
    padding: 3px 6px !important;
    text-align: right !important;
    color: #d0eb6a !important;
    font-size: 11px !important;
    font-weight: 400 !important;
    line-height: 1.4 !important;
    background: transparent !important;
    border: 1px solid transparent !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    transition: none !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  /* Hide icons in desktop left sidebar, always show labels */
  html.nyx-classic body > .menubar > .menubar-item > a > .icon-entypo,
  html.nyx-classic body > .menubar > .menubar-item > button > .icon-entypo {
    display: none !important;
  }

  html.nyx-classic body > .menubar > .menubar-item > :is(a, button) > b {
    position: static !important;
    width: auto !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow: visible !important;
    clip-path: none !important;
    font-weight: 400 !important;
    display: inline !important;
  }

  html.nyx-classic body > .menubar > .menubar-item.active > a,
  html.nyx-classic body > .menubar > .menubar-item > a:hover,
  html.nyx-classic body > .menubar > .menubar-item > button:hover {
    background: #444444 !important;
    border: 1px solid #d0eb6a !important;
    box-shadow: none !important;
    color: #d0eb6a !important;
  }

  /* Unread mail badge in sidebar */
  html.nyx-classic body > .menubar .menubar-item.mail > a > .badge {
    display: inline !important;
    margin-left: 3px !important;
    padding: 0 3px !important;
    background: #b60f0f !important;
    color: #ffffff !important;
    border-radius: 2px !important;
    font-size: 10px !important;
  }

  html.nyx-classic body > .menubar > .menubar-spacer {
    flex: 1 1 auto !important;
    min-height: 8px;
  }

  /* Account button & dropdown opening cleanly to the right of sidebar */
  html.nyx-classic body > .menubar .menubar-account {
    display: block !important;
    width: 100% !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle {
    display: flex !important;
    align-items: center !important;
    justify-content: flex-end !important;
    gap: 4px !important;
    width: 100% !important;
    box-sizing: border-box !important;
    padding: 4px 6px !important;
    font-size: 11px !important;
    color: #d0eb6a !important;
    border: 1px solid transparent !important;
    border-radius: 0 !important;
    background: transparent !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle .avatar {
    width: 16px !important;
    height: 20px !important;
    object-fit: cover;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle > .btn-label {
    position: static !important;
    width: auto !important;
    height: auto !important;
    margin: 0 !important;
    clip-path: none !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    max-width: 52px;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle:hover,
  html.nyx-classic body > .menubar .menubar-account.shown > .dropdown-toggle {
    background: #444444 !important;
    border: 1px solid #d0eb6a !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-menu {
    position: fixed !important;
    left: var(--classic-sidebar-w) !important;
    right: auto !important;
    top: auto !important;
    bottom: 6px !important;
    border: 1px solid #333333 !important;
    border-radius: 0 !important;
    background: #151515 !important;
    box-shadow: 2px 2px 15px rgba(0, 0, 0, 0.5) !important;
    z-index: 1002 !important;
  }

  /* Guest login/register buttons in left sidebar */
  html.nyx-classic body > .menubar > .menubar-guest {
    display: flex !important;
    flex-direction: column !important;
    gap: 4px !important;
    padding: 4px !important;
  }

  html.nyx-classic body > .menubar > .menubar-guest > .btn {
    width: 100% !important;
    padding: 3px 4px !important;
    font-size: 11px !important;
  }

  /* Pinned new-posts toast respects left sidebar */
  html.nyx-classic body.page-capped #new-posts.pinned,
  html.nyx-classic #new-posts.pinned {
    left: calc(var(--classic-sidebar-w) + 10px) !important;
  }
}

/* ==========================================================================
   4. Topbar & Sub-navigation Tabs (classic menu.l2)
   ========================================================================== */
html.nyx-classic .page > .topbar {
  margin-inline: 0 !important;
  padding: 5px 10px !important;
  min-height: 28px !important;
  background: #151515 !important;
  border: 0 !important;
  border-radius: 0 !important;
}

html.nyx-classic .topbar-search {
  margin-left: auto;
  max-width: 300px;
}

html.nyx-classic .topbar-search .form-control {
  height: 22px !important;
  padding: 2px 6px !important;
  font-size: 11px !important;
  background: #2f2f2f !important;
  border: 1px solid #555555 !important;
  border-radius: 3px !important;
}

html.nyx-classic .page > .tabs {
  margin: 0 10px 10px 10px !important;
  padding: 0 !important;
  height: auto !important;
  min-height: 22px !important;
  background: #222222 !important;
  border: 0 !important;
  border-radius: 0 !important;
}

html.nyx-classic .tab {
  min-height: 0 !important;
  margin-left: 1px;
}

html.nyx-classic .tab:first-child {
  margin-left: 0;
}

html.nyx-classic .tab .icon-entypo {
  display: none !important;
}

html.nyx-classic .tab a,
html.nyx-classic .tab label {
  padding: 3px 6px !important;
  min-width: 65px;
  justify-content: flex-end;
  font-size: 11px !important;
  font-weight: 400 !important;
  color: #d0eb6a !important;
  border: 1px solid transparent !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  transition: none !important;
}

html.nyx-classic .tab.active a,
html.nyx-classic .tab a:hover,
html.nyx-classic .tab label:hover {
  background: #444444 !important;
  border: 1px solid #d0eb6a !important;
  box-shadow: none !important;
  color: #d0eb6a !important;
}

/* ==========================================================================
   5. Page Container, Blocks, Headers & Layouts
   ========================================================================== */
html.nyx-classic .layout {
  padding: 0 10px 15px 10px !important;
  gap: 10px !important;
}

html.nyx-classic .block {
  background: #151515 !important;
  border: 1px solid #333333 !important;
  border-radius: 0 !important;
}

html.nyx-classic .block-header {
  padding: 6px 8px !important;
  background: #232526 !important;
  color: #707275 !important;
  border-bottom: 1px solid #333333 !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  border-radius: 0 !important;
}

html.nyx-classic .block-header a {
  color: #707275 !important;
}

html.nyx-classic .block-header a:hover {
  color: #d0eb6a !important;
}

/* Toolbar / filter bar block (matches old.png #232526 box) */
html.nyx-classic .block:has(> .toolbar),
html.nyx-classic .block:has(> form > .toolbar),
html.nyx-classic .filter-bar {
  background: #232526 !important;
  border: 1px solid #333333 !important;
  border-radius: 0 !important;
}

html.nyx-classic .toolbar {
  padding: 5px 8px !important;
  gap: 6px 10px !important;
  background: #232526 !important;
}

html.nyx-classic .toolbar-sticky {
  background: #232526 !important;
  border-bottom: 1px solid #333333 !important;
  border-radius: 0 !important;
}

/* ==========================================================================
   6. Classic Gradient Buttons, Segmented Controls & Form Inputs
   ========================================================================== */
html.nyx-classic .btn,
html.nyx-classic button.btn {
  height: auto !important;
  min-height: 22px !important;
  padding: 3px 6px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 11px !important;
  font-weight: 400 !important;
  line-height: 1.4 !important;
  color: #cccccc !important;
  background: linear-gradient(0deg, #313131, #454545) !important;
  border: 1px solid #555555 !important;
  border-radius: 3px !important;
  box-shadow: none !important;
}

html.nyx-classic .btn:hover:where(:not(:disabled):not(.disabled)) {
  background: linear-gradient(0deg, #3a3a3a, #4f4f4f) !important;
  color: #ffffff !important;
}

html.nyx-classic .btn.active,
html.nyx-classic .btn:active,
html.nyx-classic .btn:has(> input:checked) {
  background: linear-gradient(180deg, #313131, #454545) !important;
  border-color: #555555 !important;
  color: #ffffff !important;
  box-shadow: inset 1px 1px 1px 0 rgba(0, 0, 0, 0.25) !important;
}

html.nyx-classic .btn-primary {
  background: linear-gradient(0deg, #313131, #454545) !important;
  border-color: #d0eb6a !important;
  color: #d0eb6a !important;
}

html.nyx-classic .btn-danger {
  background: linear-gradient(0deg, #3a1919, #522222) !important;
  border-color: #b60f0f !important;
  color: #cccccc !important;
}

html.nyx-classic .btn-group > :is(.btn, .form-control):not(:first-child),
html.nyx-classic .segmented > :is(.btn, .form-control):not(:first-child) {
  border-top-left-radius: 0 !important;
  border-bottom-left-radius: 0 !important;
}

html.nyx-classic .btn-group > :is(.btn, .form-control):not(:last-child),
html.nyx-classic .segmented > :is(.btn, .form-control):not(:last-child) {
  border-top-right-radius: 0 !important;
  border-bottom-right-radius: 0 !important;
}

html.nyx-classic .form-control,
html.nyx-classic textarea.form-control,
html.nyx-classic select.form-control {
  padding: 3px 5px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 11px !important;
  color: #cccccc !important;
  background-color: #2f2f2f !important;
  border: 1px solid #555555 !important;
  border-radius: 3px !important;
  box-shadow: inset 2px 5px 5px 1px rgba(0, 0, 0, 0.05) !important;
}

html.nyx-classic textarea.form-control {
  font-size: 12px !important;
}

html.nyx-classic .form-control:focus {
  background-color: #3b3b3b !important;
  border-color: #777777 !important;
  outline: none !important;
}

html.nyx-classic input[type="checkbox"],
html.nyx-classic input[type="radio"] {
  border-radius: 2px !important;
  accent-color: #d0eb6a;
}

html.nyx-classic input[type="radio"] {
  border-radius: 50% !important;
}

/* ==========================================================================
   7. Bookmarks / History / Discussion Lists (matches old.png)
   ========================================================================== */
html.nyx-classic .block:has(> .list),
html.nyx-classic .block:has(> form > .list) {
  border-color: transparent !important;
  background: #151515 !important;
}

html.nyx-classic .list-group {
  padding: 6px 8px !important;
  background: #232526 !important;
  color: #cccccc !important;
  border-top: 1px solid #171819 !important;
  border-bottom: 1px solid #171819 !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}

html.nyx-classic .list-item {
  min-height: 24px !important;
  padding: 2px 6px !important;
  column-gap: 6px !important;
  background: #151515;
}

html.nyx-classic .list-item + .list-item {
  border-top: 1px solid #0d0d0d !important;
}

html.nyx-classic .list-item:hover {
  background: #1d1d1d !important;
  background-image: none !important;
}

html.nyx-classic .list-name {
  color: #d0eb6a !important;
  font-size: 12px !important;
  line-height: 1.4 !important;
}

/* Inline counts right next to discussion title (matches old.png: "5 NOVÝCH | 🔗") */
html.nyx-classic .list-inline-meta .list-item :is(.counts, .list-meta),
html.nyx-classic .list-item > .counts {
  margin-left: 0 !important;
  padding-left: 2px !important;
  border-left: 0 !important;
  gap: 5px !important;
  font-size: 11px !important;
}

html.nyx-classic .counts .count-new {
  color: #b60f0f !important;
  font-weight: 400 !important;
  text-transform: uppercase !important;
  letter-spacing: 0 !important;
}

html.nyx-classic .counts .count-links,
html.nyx-classic .counts .count-images {
  color: #d0eb6a !important;
}

html.nyx-classic .counts .count-links .icon-entypo,
html.nyx-classic .counts .count-images .icon-entypo {
  color: #d0eb6a !important;
}

html.nyx-classic .counts .count-links::before,
html.nyx-classic .counts .count-images::before,
html.nyx-classic .counts .count-replies::before {
  content: "| ";
  color: #444b2a;
  margin-right: 2px;
}

html.nyx-classic .counts > :first-child::before {
  content: none !important;
}

/* ==========================================================================
   8. Classic Posts (.post → old .w / .wi / .wh / .wc)
   ========================================================================== */
html.nyx-classic .block:has(> .posts-container) {
  background: transparent !important;
  border: 0 !important;
}

html.nyx-classic .posts-container {
  padding: 0 !important;
}

html.nyx-classic .post {
  display: grid !important;
  grid-template-columns: 40px minmax(0, 1fr) !important;
  column-gap: 0 !important;
  padding: 0 !important;
  min-height: 50px !important;
  background: #151515 !important;
  border: 1px solid #333333 !important;
  box-shadow: none !important;
}

@media (min-width: 640px) {
  html.nyx-classic .posts-container > .post,
  html.nyx-classic .posts-container > .post + .post {
    margin-top: 0 !important;
    margin-bottom: 12px !important;
    border-top: 1px solid #333333 !important;
  }
}

@media (max-width: 639.98px) {
  html.nyx-classic .post + .post {
    border-top: 1px solid #333333 !important;
  }
}

html.nyx-classic .post-avatar {
  grid-row: span 2 !important;
  background: #232526 !important;
  border-right: 1px solid #171819 !important;
  padding: 0 !important;
}

html.nyx-classic .post-avatar .avatar {
  width: 40px !important;
  height: 50px !important;
  display: block;
}

html.nyx-classic .post-header {
  background: #232526 !important;
  padding: 2px 5px !important;
  min-height: 20px !important;
  line-height: 20px !important;
  column-gap: 6px !important;
}

html.nyx-classic .post-author {
  color: #d0eb6a !important;
  font-weight: 700 !important;
  font-size: 12px !important;
}

html.nyx-classic .post-time {
  color: #cccccc !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 11px !important;
  font-weight: 700 !important;
}

html.nyx-classic .post.new {
  box-shadow: none !important;
}

html.nyx-classic .post.new .post-time,
html.nyx-classic .post.new .post-time a {
  color: #b60f0f !important;
}

html.nyx-classic .post-body {
  padding: 5px 6px !important;
  background: #151515 !important;
  font-size: 12px !important;
  line-height: 1.4 !important;
}

html.nyx-classic .prose a {
  color: #b60f0f !important;
}

html.nyx-classic .prose a:hover {
  text-decoration: underline;
}

html.nyx-classic .prose blockquote {
  border-left: 5px solid #333333 !important;
  padding-left: 7px !important;
  margin-left: 5px !important;
  color: #cccccc !important;
}

/* Classic Post Heat Header Backgrounds (.wr1..wr5) */
html.nyx-classic .post.heat-1 .post-header { background: #3e3f46 !important; }
html.nyx-classic .post.heat-2 .post-header { background: #484952 !important; }
html.nyx-classic .post.heat-3 .post-header { background: #52525f !important; }
html.nyx-classic .post.heat-4 .post-header { background: #5c5c6b !important; }
html.nyx-classic .post.heat-5 .post-header { background: #666677 !important; }

html.nyx-classic .post.selected .post-header { background: #222222 !important; }
html.nyx-classic .post.selected,
html.nyx-classic .post.selected .post-body { background: #333333 !important; outline: none !important; }

html.nyx-classic .post.reminder .post-header,
html.nyx-classic .post.preview .post-header { background: #484c4e !important; }
html.nyx-classic .post.reminder .post-body,
html.nyx-classic .post.preview .post-body { background: #3b3b3b !important; }

html.nyx-classic .post.replied .post-header { background: #343739 !important; }
html.nyx-classic .post.replied .post-body { background: #272727 !important; }

html.nyx-classic .post.rated-positive .up,
html.nyx-classic .post.rated-negative .down {
  background: transparent !important;
  box-shadow: none !important;
  color: #b60f0f !important;
}

/* ==========================================================================
   9. Dropdowns, Modals, Chat, Tables & Frontpage Tiles
   ========================================================================== */
html.nyx-classic .dropdown-menu,
html.nyx-classic dialog.modal {
  background: #151515 !important;
  border: 1px solid #333333 !important;
  border-radius: 0 !important;
}

html.nyx-classic .chat-window {
  background: #151515 !important;
  border: 1px solid #333333 !important;
  border-radius: 0 !important;
  box-shadow: 2px 2px 15px rgba(0, 0, 0, 0.4) !important;
}

html.nyx-classic .chat-header {
  background: #232526 !important;
  padding: 4px 6px !important;
  margin: -5px -5px 4px -5px !important;
  border-bottom: 1px solid #333333 !important;
}

html.nyx-classic .chat-message {
  border-radius: 0 !important;
}

html.nyx-classic .topics-tile,
html.nyx-classic .card,
html.nyx-classic .front-band {
  background: #151515 !important;
  border: 1px solid #333333 !important;
  border-radius: 0 !important;
}

html.nyx-classic .topics-tile:hover {
  border-color: #d0eb6a !important;
}

html.nyx-classic .badge {
  border-radius: 2px !important;
}

html.nyx-classic .badge-new {
  background: #b60f0f !important;
  color: #ffffff !important;
}

/* ==========================================================================
   10. Toggle Button Subtle Styling (native in both New and Classic modes)
   ========================================================================== */
#${TOGGLE_ID} > button {
  opacity: 0.78;
}
#${TOGGLE_ID} > button:hover {
  opacity: 1;
}
html.nyx-classic #${TOGGLE_ID} {
  margin-top: 6px !important;
  border-top: 1px solid #333333 !important;
  padding-top: 4px !important;
}
`;

  function isClassicEnabled() {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  function setClassicEnabled(enabled) {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
    } catch {
      // ignore storage errors (e.g. strict private mode)
    }
    applyState(enabled);
  }

  function ensureStyleElement() {
    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = CLASSIC_CSS;
      (document.head || document.documentElement).appendChild(style);
    }
    return style;
  }

  function updateToggleLabel(enabled) {
    const btn = document.querySelector(`#${TOGGLE_ID} > button`);
    if (!btn) return;
    const label = btn.querySelector('b');
    if (label) {
      label.textContent = enabled ? 'nový styl' : 'classic';
    }
    btn.title = enabled
      ? 'Přepnout zpět na nový Nyx (Alt+Shift+N)'
      : 'Přepnout do původního stylu Nyxu (Alt+Shift+N)';
    btn.setAttribute('aria-pressed', String(enabled));
  }

  function applyState(enabled) {
    ensureStyleElement();
    document.documentElement.classList.toggle(ROOT_CLASS, enabled);
    updateToggleLabel(enabled);
  }

  function toggleClassic() {
    setClassicEnabled(!document.documentElement.classList.contains(ROOT_CLASS));
  }

  function injectToggleButton() {
    if (document.getElementById(TOGGLE_ID)) return;
    const menubar = document.querySelector('body > menu.menubar');
    if (!menubar) return;

    const li = document.createElement('li');
    li.id = TOGGLE_ID;
    li.className = 'menubar-item';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = `<span class="icon-entypo icon-window" aria-hidden="true"></span><b></b>`;
    btn.addEventListener('click', toggleClassic);

    li.appendChild(btn);

    // Insert cleanly right before account dropdown (or guest buttons / end)
    const accountItem = menubar.querySelector('.menubar-item:has(.menubar-account)');
    const guestItem = menubar.querySelector('.menubar-guest');
    if (accountItem) {
      menubar.insertBefore(li, accountItem);
    } else if (guestItem) {
      menubar.insertBefore(li, guestItem);
    } else {
      menubar.appendChild(li);
    }

    updateToggleLabel(isClassicEnabled());
  }

  // 1. Apply immediately at document-start (prevents FOUC!)
  applyState(isClassicEnabled());

  // 2. Move <style> to end of <head> once DOM is ready so it always wins cascade
  //    and inject the 1-click toggle button into .menubar
  const onReady = () => {
    const style = ensureStyleElement();
    if (document.head && style.parentNode !== document.head) {
      document.head.appendChild(style);
    } else if (document.head) {
      document.head.appendChild(style); // ensure last child in <head>
    }
    injectToggleButton();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }

  // 3. Keyboard shortcut: Alt + Shift + N
  window.addEventListener('keydown', (e) => {
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyN') {
      e.preventDefault();
      toggleClassic();
    }
  });

  // 4. Sync state across open tabs
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      applyState(e.newValue === '1');
    }
  });

  // 5. Optional Violentmonkey/Tampermonkey menu command
  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('Přepnout Classic / Nový Nyx (Alt+Shift+N)', toggleClassic);
  }
})();
