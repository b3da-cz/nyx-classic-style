// ==UserScript==
// @name         Nyx.cz – Classic Style Toggle
// @namespace    https://nyx.cz/
// @version      1.4.0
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
  const TOGGLE_BTN_ID = 'nyx-classic-toggle-btn';
  const TOGGLE_GUEST_ID = 'nyx-classic-toggle-item';
  const SIDEBAR_NEW_POSTS_ID = 'nyx-classic-new-posts-item';
  const JUMP_UNREAD_ID = 'nyx-classic-jump-unread';
  const TABS_RIGHT_ID = 'nyx-classic-tabs-right';
  const TOPBAR_USER_ID = 'nyx-classic-topbar-user';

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
html.nyx-classic {
  margin: 0 !important;
  padding: 0 !important;
}

html.nyx-classic body {
  margin: 0 !important;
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
    margin: 0 !important;
    padding: 0 0 15px var(--classic-sidebar-w) !important;
    max-width: none !important;
    width: auto !important;
    min-height: 100vh;
    box-sizing: border-box !important;
  }

  /* Override page-capped & any centering/gutter so content sits right next to menu */
  html.nyx-classic body.page-capped {
    --page-max: none !important;
    --page-right: 0px !important;
    --page-w: 100% !important;
  }

  html.nyx-classic body.page-capped.chat-open {
    --page-right: calc(var(--chat-w) + var(--sp-4)) !important;
  }

  html.nyx-classic .page,
  html.nyx-classic body > .page,
  html.nyx-classic body.page-capped .page {
    max-width: none !important;
    width: auto !important;
    margin: 0 !important;
    margin-inline: 0 !important;
    padding: 0 !important;
    padding-inline: 0 !important;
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

  /* Hide mobile "rozbalit" button in desktop sidebar */
  html.nyx-classic body > .menubar > .menubar-item.menubar-more {
    display: none !important;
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

  /* Account button: full username on 1 line, no open/closed arrow icon */
  html.nyx-classic body > .menubar .menubar-account {
    display: block !important;
    width: 100% !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    justify-content: flex-end !important;
    gap: 3px !important;
    width: 100% !important;
    box-sizing: border-box !important;
    padding: 4px 4px !important;
    font-size: 11px !important;
    color: #d0eb6a !important;
    border: 1px solid transparent !important;
    border-radius: 0 !important;
    background: transparent !important;
    overflow: hidden !important;
  }

  /* Remove open/closed chevron arrow in usermenu toggle */
  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle > .icon-entypo {
    display: none !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle .status-dot {
    width: 6px !important;
    height: 6px !important;
    flex: none !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle .avatar {
    width: 14px !important;
    height: 18px !important;
    flex: none !important;
    object-fit: cover;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle > .btn-label {
    position: static !important;
    width: auto !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    clip-path: none !important;
    overflow: visible !important;
    text-overflow: clip !important;
    white-space: nowrap !important;
    max-width: none !important;
    flex: 0 0 auto !important;
    line-height: 1.2 !important;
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

  /* Sidebar +X indicator above usermenu when first post is scrolled out of view */
  html.nyx-classic body > .menubar > #${SIDEBAR_NEW_POSTS_ID} {
    display: none !important;
    padding: 3px 5px 5px 5px !important;
    box-sizing: border-box !important;
  }

  html.nyx-classic body > .menubar > #${SIDEBAR_NEW_POSTS_ID}.is-visible {
    display: block !important;
  }

  html.nyx-classic body > .menubar > #${SIDEBAR_NEW_POSTS_ID} > button {
    display: block !important;
    width: 100% !important;
    padding: 3px 5px !important;
    text-align: center !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: #ffffff !important;
    background: #b60f0f !important;
    border: 1px solid #b60f0f !important;
    border-radius: 0 !important;
    cursor: pointer !important;
  }

  html.nyx-classic body > .menubar > #${SIDEBAR_NEW_POSTS_ID} > button:hover {
    background: #cf1414 !important;
    border-color: #d0eb6a !important;
    color: #ffffff !important;
  }
}

/* Always hide sidebar +X outside classic desktop mode */
#${SIDEBAR_NEW_POSTS_ID} {
  display: none;
}

/* ==========================================================================
   4. Topbar & Sub-navigation Tabs (classic menu.l2)
   ========================================================================== */
html.nyx-classic .page > .topbar,
html.nyx-classic .page > .topbar:has(> .topbar-end) {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-end !important;
  gap: 8px !important;
  margin: 0 !important;
  margin-inline: 0 !important;
  padding: 3px 5px !important;
  min-height: 26px !important;
  background: #151515 !important;
  border: 0 !important;
  border-radius: 0 !important;
}

/* Collapse empty topbar when search + online counter are merged into sledované/historie tabs */
html.nyx-classic body:not(.ws-lost) .page > .topbar.nyx-topbar-merged:not(:has(.topbar-mail:not(:empty))) {
  display: none !important;
}

html.nyx-classic .page > .topbar > .topbar-mail {
  margin-right: auto !important;
}

html.nyx-classic .page > .topbar > .topbar-search {
  margin-left: auto !important;
  flex: 0 1 240px !important;
  max-width: 260px !important;
  min-width: 140px !important;
}

html.nyx-classic .page > .topbar > .topbar-mail ~ .topbar-search {
  margin-left: 0 !important;
}

html.nyx-classic .page > .topbar > .topbar-end {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  flex: none !important;
}

html.nyx-classic .topbar-search .form-control {
  height: 22px !important;
  padding: 2px 6px !important;
  font-size: 11px !important;
  background: #2f2f2f !important;
  border: 1px solid #555555 !important;
  border-radius: 3px !important;
}

/* Single-line logged-in user icon + bold nick + thin clock in discussion topbar */
#${TOPBAR_USER_ID} {
  display: none;
}

html.nyx-classic #${TOPBAR_USER_ID} {
  display: inline-flex !important;
  align-items: center !important;
  gap: 5px !important;
  flex: none !important;
  white-space: nowrap !important;
  line-height: 1 !important;
  margin-left: 4px !important;
  padding-left: 8px !important;
  border-left: 1px solid #333333 !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  color: #cccccc !important;
}

html.nyx-classic #${TOPBAR_USER_ID} .nyx-topbar-avatar {
  width: 16px !important;
  height: 20px !important;
  display: block !important;
  flex: none !important;
  object-fit: cover !important;
  border-radius: 0 !important;
}

html.nyx-classic #${TOPBAR_USER_ID} .nyx-topbar-nick {
  font-weight: 700 !important;
  color: #cccccc !important;
}

html.nyx-classic #${TOPBAR_USER_ID} .nyx-topbar-clock {
  font-weight: 300 !important;
  color: #cccccc !important;
  font-variant-numeric: tabular-nums !important;
}

html.nyx-classic .page > .tabs {
  margin: 0 5px 6px 5px !important;
  padding: 0 !important;
  height: auto !important;
  min-height: 22px !important;
  align-items: center !important;
  background: #222222 !important;
  border: 0 !important;
  border-radius: 0 !important;
}

html.nyx-classic .page > .topbar.nyx-topbar-merged + .tabs {
  margin-top: 4px !important;
}

@media (min-width: 640px) {
  html.nyx-classic .page > .tabs {
    overflow: visible !important;
  }
}

/* Search + online counter moved into sledované/historie tabs row */
#${TABS_RIGHT_ID} {
  display: none;
}

html.nyx-classic #${TABS_RIGHT_ID} {
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  margin-left: auto !important;
  padding: 1px 4px 1px 8px !important;
  flex: 0 1 auto !important;
  min-width: 0 !important;
}

html.nyx-classic #${TABS_RIGHT_ID} .topbar-search {
  position: relative !important;
  margin-left: 0 !important;
  flex: 0 1 220px !important;
  width: 220px !important;
  max-width: 260px !important;
  min-width: 120px !important;
}

html.nyx-classic #${TABS_RIGHT_ID} .topbar-search .form-control {
  height: 20px !important;
  padding: 1px 5px !important;
  font-size: 11px !important;
}

html.nyx-classic #${TABS_RIGHT_ID} .topbar-end {
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
  flex: none !important;
}

html.nyx-classic #${TABS_RIGHT_ID} .dropdown {
  position: relative !important;
}

html.nyx-classic #${TABS_RIGHT_ID} .dropdown-menu {
  position: absolute !important;
  top: 100% !important;
  right: 0 !important;
  left: auto !important;
  z-index: 1002 !important;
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
   5. Page Container, Blocks, Headers & Layouts (tight margin next to menu)
   ========================================================================== */
html.nyx-classic .layout {
  margin: 0 !important;
  padding: 0 5px 12px 5px !important;
  gap: 6px !important;
}

html.nyx-classic .layout-main,
html.nyx-classic #discussion-main {
  margin: 0 !important;
  padding: 0 !important;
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
   8. Classic New-Posts Bar (inline strip above first post, NEVER fixed)
   ========================================================================== */
html.nyx-classic .new-posts-slot {
  display: block !important;
  min-height: 0 !important;
  margin: 8px 0 12px 0 !important;
  padding: 0 !important;
}

html.nyx-classic #new-posts,
html.nyx-classic #new-posts.pinned,
html.nyx-classic body.page-capped #new-posts.pinned {
  position: static !important;
  top: auto !important;
  left: auto !important;
  right: auto !important;
  bottom: auto !important;
  z-index: auto !important;
  display: flex !important;
  flex-wrap: nowrap !important;
  align-items: stretch !important;
  gap: 0 !important;
  width: 100% !important;
  max-width: none !important;
  min-height: 50px !important;
  margin: 0 !important;
  padding: 0 !important;
  background: #232526 !important;
  border: 1px solid #333333 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  cursor: pointer !important;
  box-sizing: border-box !important;
}

html.nyx-classic #new-posts:hover:where(:not(:disabled)) {
  background: #2b2d2f !important;
}

/* Red +X rectangle on left, exact same 40x50 size as post avatars */
html.nyx-classic #new-posts .new-posts-title {
  display: flex !important;
  align-items: stretch !important;
  flex: none !important;
  gap: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
}

html.nyx-classic #new-posts [data-new-posts-label] {
  display: none !important;
}

html.nyx-classic #new-posts .badge,
html.nyx-classic #new-posts .badge-new {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 40px !important;
  height: 50px !important;
  min-width: 40px !important;
  padding: 0 !important;
  margin: 0 !important;
  background: #b60f0f !important;
  color: #ffffff !important;
  border-radius: 0 !important;
  border-right: 1px solid #171819 !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 13px !important;
  font-weight: 700 !important;
  line-height: 1 !important;
  box-sizing: border-box !important;
}

/* Row of new-post author avatars immediately to the right of +X */
html.nyx-classic #new-posts .avatar-list,
html.nyx-classic #new-posts.pinned .avatar-list,
html.nyx-classic body.chat-open:not(.page-capped) #new-posts.pinned .avatar-list {
  display: flex !important;
  flex-wrap: nowrap !important;
  align-items: stretch !important;
  gap: 2px !important;
  flex: 1 1 auto !important;
  min-width: 0 !important;
  overflow: hidden !important;
  padding: 0 2px !important;
  margin: 0 !important;
}

html.nyx-classic #new-posts .avatar-list .avatar,
html.nyx-classic #new-posts.pinned .avatar-list .avatar,
html.nyx-classic #new-posts.pinned .avatar:nth-last-child(n+5) {
  display: block !important;
  width: 40px !important;
  height: 50px !important;
  flex: none !important;
  border-radius: 0 !important;
  object-fit: cover !important;
  margin: 0 !important;
}

/* Right-aligned "Načíst" button */
html.nyx-classic #new-posts .new-posts-action,
html.nyx-classic #new-posts.pinned .new-posts-action {
  margin-left: auto !important;
  margin-right: 8px !important;
  align-self: center !important;
  flex: none !important;
  height: auto !important;
  padding: 4px 10px !important;
  font-size: 11px !important;
}

html.nyx-classic #new-posts .new-posts-action .icon-up-bold,
html.nyx-classic #new-posts.pinned .new-posts-action .icon-up-bold {
  display: none !important;
}

/* ==========================================================================
   9. Classic Posts (.post → old .w / .wi / .wh / .wc, matches img_5.png)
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
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  line-height: 1.4 !important;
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

/* Uniform 12px Verdana header: author (#d0eb6a bold), time (#ccc bold), activity (400), +X & replies (#d0eb6a bold) */
html.nyx-classic .post-header {
  background: #232526 !important;
  padding: 1px 5px !important;
  min-height: 20px !important;
  line-height: 20px !important;
  column-gap: 6px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
}

html.nyx-classic .post-author {
  color: #d0eb6a !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-weight: 700 !important;
  font-size: 12px !important;
}

html.nyx-classic .post-time,
html.nyx-classic .post-time > a {
  color: #cccccc !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  letter-spacing: 0 !important;
}

html.nyx-classic .post.new {
  box-shadow: none !important;
}

html.nyx-classic .post.new .post-time,
html.nyx-classic .post.new .post-time > a {
  color: #b60f0f !important;
}

/* Strip pill chrome from activity/presence in header; keep clean 12px Verdana regular */
html.nyx-classic .post-presence,
html.nyx-classic .post-presence > .activity,
html.nyx-classic .post-presence > .activity > .activity-text,
html.nyx-classic .post-header .activity {
  background: transparent !important;
  border-radius: 0 !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 400 !important;
  color: #707275 !important;
  line-height: 20px !important;
  height: auto !important;
}

html.nyx-classic .post-presence > .activity > .activity-text {
  padding-right: 0 !important;
}

html.nyx-classic .post-presence > .activity > .status-dot {
  margin-top: 6px !important;
}

/* Right-side post header actions: +X rating, "X odpovědí", icons – all 12px Verdana bold #d0eb6a */
html.nyx-classic .post-actions {
  gap: 3px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
}

html.nyx-classic .post-actions > a:where(:not(.btn)) {
  min-width: 18px !important;
  height: 20px !important;
  padding: 0 2px !important;
  border-radius: 0 !important;
  color: #d0eb6a !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  line-height: 20px !important;
}

html.nyx-classic .post-actions > .rating,
html.nyx-classic .post-actions > .replies,
html.nyx-classic .post:is(.heat-1, .heat-2, .heat-3, .heat-4, .heat-5) .post-actions > .rating {
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  letter-spacing: 0 !important;
  color: #d0eb6a !important;
  background: transparent !important;
  border-radius: 0 !important;
  padding: 0 3px !important;
  height: 20px !important;
  line-height: 20px !important;
}

html.nyx-classic .post-actions > .rating:hover,
html.nyx-classic .post-actions > .replies:hover {
  color: #d0eb6a !important;
  text-decoration: underline !important;
}

/* Rating list (thumbs-up bar inside post body) */
html.nyx-classic .rating-list {
  background: #232526 !important;
  border-radius: 0 !important;
  border-bottom: 1px solid #0d0d0d !important;
  padding: 4px 6px !important;
  margin: -5px -6px 5px -6px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
}

html.nyx-classic .post-body {
  padding: 5px 6px !important;
  background: #151515 !important;
  color: #cccccc !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 400 !important;
  line-height: 1.4 !important;
}

html.nyx-classic .prose {
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 400 !important;
  line-height: 1.4 !important;
  color: #cccccc !important;
}

/* Regular content links inside prose (low specificity via :where so wrappers & mentions always win) */
html.nyx-classic .prose a:where(:not(.r):not(.rm):not([data-post-link])) {
  color: #b60f0f !important;
}

html.nyx-classic .prose a:where(:not(.r):not(.rm):not([data-post-link])):hover {
  text-decoration: underline;
}

/* Clickable post wrappers in /last, friends & notifications render as normal post text (fixes img_7.png) */
html.nyx-classic .post-titled .prose > a,
html.nyx-classic .post-friend .prose > a,
html.nyx-classic .toast-post .post-body > .prose > a,
html.nyx-classic .prose a[data-post-link] {
  color: #cccccc !important;
  font-weight: 400 !important;
  text-decoration: none !important;
}

html.nyx-classic .post-titled .prose > a:hover,
html.nyx-classic .post-friend .prose > a:hover,
html.nyx-classic .toast-post .post-body > .prose > a:hover,
html.nyx-classic .prose a[data-post-link]:hover {
  color: #cccccc !important;
  text-decoration: none !important;
}

html.nyx-classic .post-title {
  color: #d0eb6a !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  margin-bottom: 3px !important;
}

/* Reply mentions (e.g. QWWERTY:) match old Nyx: bold #d0eb6a, NOT red */
html.nyx-classic .prose a.r,
html.nyx-classic .prose a.rm {
  color: #d0eb6a !important;
  font-weight: 700 !important;
  text-decoration: none !important;
}

html.nyx-classic .prose a.r:hover,
html.nyx-classic .prose a.rm:hover {
  color: #d0eb6a !important;
  text-decoration: underline !important;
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
   10. Classic Bottom-Right Notifications (collapsed img_5.png & popup img_2.png)
   ========================================================================== */
html.nyx-classic .topbar-notifications {
  position: fixed !important;
  right: 0 !important;
  bottom: 0 !important;
  z-index: 1001 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 5px 6px !important;
  margin: 0 !important;
  background: #151515 !important;
  border-top: 1px solid #333333 !important;
  border-left: 1px solid #333333 !important;
  border-radius: 0 !important;
  color: #d0eb6a !important;
  text-decoration: none !important;
}

html.nyx-classic .topbar-notifications:hover {
  background: #2b2b2b !important;
}

html.nyx-classic .topbar-notifications .icon-entypo {
  color: #d0eb6a !important;
  font-size: 14px !important;
}

html.nyx-classic .topbar-notifications .badge {
  position: absolute !important;
  top: -8px !important;
  right: 16px !important;
  min-width: 15px !important;
  height: auto !important;
  padding: 2px 4px !important;
  background: #d0eb6a !important;
  color: #000000 !important;
  border-radius: 12px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 10px !important;
  font-weight: 700 !important;
  line-height: 1.1 !important;
  text-align: center !important;
}

/* Expanded notification popup right above the bottom-right icon (matches img_2.png) */
html.nyx-classic #alert-container.toasts,
html.nyx-classic .toasts {
  position: fixed !important;
  right: 6px !important;
  bottom: 32px !important;
  left: auto !important;
  top: auto !important;
  width: 380px !important;
  max-width: calc(100vw - 16px) !important;
  padding: 0 !important;
  gap: 6px !important;
  z-index: 1000 !important;
}

html.nyx-classic body.chat-open #alert-container.toasts,
html.nyx-classic body.chat-open .toasts {
  right: calc(var(--chat-w) + 18px) !important;
}

html.nyx-classic .toast-post {
  background: #151515 !important;
  border: 1px solid #333333 !important;
  border-radius: 0 !important;
  box-shadow: 2px 2px 15px rgba(0, 0, 0, 0.5) !important;
  color: #cccccc !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
}

html.nyx-classic .toast-post .notification {
  padding: 0 !important;
}

html.nyx-classic .toast-post .post {
  display: block !important;
  min-height: 0 !important;
  border: 0 !important;
  margin: 0 !important;
  padding: 5px 6px !important;
  background: #151515 !important;
}

html.nyx-classic .toast-post .post-titled .post-avatar,
html.nyx-classic .toast-post .post-titled .post-header {
  display: none !important;
}

html.nyx-classic .toast-post .post-body {
  padding: 0 !important;
  background: transparent !important;
  --toast-post-max: 12em;
}

html.nyx-classic .toast-post .post-body > .prose::after {
  background: linear-gradient(transparent, #151515) !important;
}

html.nyx-classic .toast-post .notification-replies,
html.nyx-classic .toast-post .notification-thumbs {
  margin: 0 !important;
  padding: 0 6px 4px 6px !important;
  gap: 0 !important;
}

html.nyx-classic .toast-post .notification-group.new {
  background: transparent !important;
  border-radius: 0 !important;
  padding: 0 !important;
}

html.nyx-classic .toast-post .notification-replies .notification-group > a.reply {
  display: flex !important;
  align-items: flex-start !important;
  gap: 5px !important;
  padding: 4px 0 !important;
  border-top: 1px solid #262626 !important;
  border-radius: 0 !important;
  color: #d0eb6a !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  line-height: 1.4 !important;
  text-decoration: none !important;
}

html.nyx-classic .toast-post .notification-replies .notification-group > a.reply:hover {
  background: #1d1d1d !important;
}

html.nyx-classic .toast-post .notification-replies .notification-group > a.reply .avatar,
html.nyx-classic .toast-post .notification-thumbs .avatar {
  width: 20px !important;
  height: 25px !important;
  flex: none !important;
  border-radius: 0 !important;
}

html.nyx-classic .toast-post .notification-replies .text.prose,
html.nyx-classic .toast-post .notification-replies .text.prose a {
  color: #d0eb6a !important;
  font-size: 12px !important;
  font-weight: 400 !important;
}

html.nyx-classic .toast-post .notification-thumbs {
  border-top: 1px solid #262626 !important;
  padding-top: 4px !important;
}

html.nyx-classic .toast-post .notification-thumbs > .icon-pill {
  position: static !important;
  background: transparent !important;
  color: #d0eb6a !important;
  padding: 0 !important;
  margin-right: 4px !important;
}

/* ==========================================================================
   11. Dropdowns, Modals, Chat, Tables & Frontpage Tiles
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
   12. Floating Bottom-Right "Na první nepřečtený" Button (New & Classic)
   ========================================================================== */
#jump-to-new {
  display: none !important;
}

#${JUMP_UNREAD_ID} {
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 1001;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: var(--color-panel, #26263a);
  color: var(--color-text, #cdd6f4);
  border: 1px solid var(--color-accent, #cba6f7);
  border-radius: var(--r, 6px);
  box-shadow: var(--shadow-pop, 2px 2px 15px rgba(0, 0, 0, 0.45));
  font-family: var(--font-sans, sans-serif);
  font-size: var(--fs-sm, 12px);
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
}

#${JUMP_UNREAD_ID}:hover {
  background: var(--color-btn-hover, #333446);
}

#${JUMP_UNREAD_ID} .nyx-jump-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  padding: 1px 5px;
  background: var(--color-new, #b60f0f);
  color: var(--color-surface, #ffffff);
  border-radius: var(--r-pill, 999px);
  font-size: 11px;
  font-weight: 700;
  line-height: 1.2;
}

body.chat-open #${JUMP_UNREAD_ID} {
  right: calc(var(--chat-w, 260px) + 18px) !important;
}

@media (max-width: 639.98px) {
  body.menubar-bottom #${JUMP_UNREAD_ID} {
    bottom: calc(var(--menubar-h, 52px) + 10px);
  }
}

html.nyx-classic #${JUMP_UNREAD_ID} {
  right: 8px !important;
  bottom: 34px !important;
  padding: 5px 8px !important;
  background: #232526 !important;
  color: #d0eb6a !important;
  border: 1px solid #d0eb6a !important;
  border-radius: 0 !important;
  box-shadow: 2px 2px 12px rgba(0, 0, 0, 0.5) !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
}

html.nyx-classic #${JUMP_UNREAD_ID}:hover {
  background: #333333 !important;
  color: #d0eb6a !important;
}

html.nyx-classic #${JUMP_UNREAD_ID} .nyx-jump-count {
  background: #b60f0f !important;
  color: #ffffff !important;
  border-radius: 0 !important;
  padding: 1px 4px !important;
  font-size: 11px !important;
}
`;

  let pendingLoadAction = null; // { mode: 'scroll-unread' } | { mode: 'preserve', scrollY: number }
  let pendingLoadTimer = null;
  let firstPostVisible = true;
  let firstPostObserver = null;
  let observedFirstPost = null;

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
      // ignore storage errors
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
    const btn =
      document.getElementById(TOGGLE_BTN_ID) ||
      document.querySelector(`#${TOGGLE_GUEST_ID} > button`);
    if (!btn) return;
    const label = btn.querySelector('.nyx-toggle-label, b');
    if (label) {
      label.textContent = enabled ? 'nový styl' : 'původní styl';
    }
    btn.title = enabled
      ? 'Přepnout zpět na nový Nyx (Alt+Shift+N)'
      : 'Přepnout do původního stylu Nyxu (Alt+Shift+N)';
    btn.setAttribute('aria-pressed', String(enabled));
  }

  // Ensure full username fits on 1 line in the left sidebar (shrinks font if needed)
  function fitAccountUsername() {
    const toggle = document.querySelector('body > .menubar .menubar-account > .dropdown-toggle');
    if (!toggle) return;
    const label = toggle.querySelector('.btn-label');
    if (!label) return;

    // Reset inline overrides first (also restores native state when Classic is OFF)
    label.style.fontSize = '';
    toggle.style.gap = '';

    if (!document.documentElement.classList.contains(ROOT_CLASS)) return;
    if (window.innerWidth < 640) return;

    let size = 11;
    while (toggle.scrollWidth > toggle.clientWidth && size > 7.5) {
      size -= 0.5;
      label.style.fontSize = `${size}px`;
      if (size <= 9) {
        toggle.style.gap = '2px';
      }
    }
  }

  function applyState(enabled) {
    ensureStyleElement();
    document.documentElement.classList.toggle(ROOT_CLASS, enabled);
    updateToggleLabel(enabled);
    if (document.body) {
      requestAnimationFrame(() => {
        fitAccountUsername();
        syncTopbarLayout();
        syncSidebarNewPosts();
      });
    }
  }

  function toggleClassic() {
    // Close account dropdown cleanly if it was open
    const accountDropdown = document.querySelector('body > .menubar .menubar-account.shown');
    if (accountDropdown) {
      accountDropdown.classList.remove('shown');
      const toggle = accountDropdown.querySelector('.dropdown-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
    setClassicEnabled(!document.documentElement.classList.contains(ROOT_CLASS));
  }

  // Point 3: Place style toggle inside usermenu between "nastavení" and "soubory" with icon
  function injectToggleButton() {
    if (document.getElementById(TOGGLE_BTN_ID) || document.getElementById(TOGGLE_GUEST_ID)) {
      return;
    }

    const dropdownMenu = document.querySelector('body > .menubar .menubar-account > .dropdown-menu');
    if (dropdownMenu) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = TOGGLE_BTN_ID;
      btn.className = 'dropdown-item';
      btn.innerHTML =
        '<span class="icon-entypo icon-window" aria-hidden="true"></span><span class="nyx-toggle-label"></span>';
      btn.addEventListener('click', toggleClassic);

      const items = Array.from(dropdownMenu.querySelectorAll('a.dropdown-item, button.dropdown-item'));
      const settingsItem = items.find(
        (el) =>
          (el.getAttribute('href') || '').includes('/settings') ||
          el.textContent.trim().toLowerCase().startsWith('nastavení')
      );
      const filesItem = items.find(
        (el) =>
          (el.getAttribute('href') || '').includes('/files') ||
          el.textContent.trim().toLowerCase().startsWith('soubory')
      );

      if (settingsItem && settingsItem.parentNode === dropdownMenu) {
        settingsItem.insertAdjacentElement('afterend', btn);
      } else if (filesItem && filesItem.parentNode === dropdownMenu) {
        filesItem.insertAdjacentElement('beforebegin', btn);
      } else {
        dropdownMenu.appendChild(btn);
      }

      updateToggleLabel(isClassicEnabled());
      return;
    }

    // Fallback for logged-out guests (no usermenu present)
    const menubar = document.querySelector('body > menu.menubar');
    if (!menubar) return;

    const li = document.createElement('li');
    li.id = TOGGLE_GUEST_ID;
    li.className = 'menubar-item';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = '<span class="icon-entypo icon-window" aria-hidden="true"></span><b></b>';
    btn.addEventListener('click', toggleClassic);
    li.appendChild(btn);

    const guestItem = menubar.querySelector('.menubar-guest');
    if (guestItem) {
      menubar.insertBefore(li, guestItem);
    } else {
      menubar.appendChild(li);
    }

    updateToggleLabel(isClassicEnabled());
  }

  // Point 4: Sidebar +X indicator above usermenu when first post is not visible
  function ensureSidebarNewPostsItem() {
    let li = document.getElementById(SIDEBAR_NEW_POSTS_ID);
    if (li) return li;

    const menubar = document.querySelector('body > menu.menubar');
    if (!menubar) return null;

    li = document.createElement('li');
    li.id = SIDEBAR_NEW_POSTS_ID;
    li.className = 'menubar-item';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.title = 'Načíst nové příspěvky a přejít na 1. nepřečtený';
    btn.addEventListener('click', () => {
      const nativeBtn = document.getElementById('new-posts');
      if (!nativeBtn) return;
      setPendingLoadAction({ mode: 'scroll-unread' });
      nativeBtn.click();
    });

    li.appendChild(btn);

    const accountItem = menubar.querySelector('.menubar-item:has(.menubar-account)');
    const guestItem = menubar.querySelector('.menubar-guest');
    if (accountItem) {
      menubar.insertBefore(li, accountItem);
    } else if (guestItem) {
      menubar.insertBefore(li, guestItem);
    } else {
      menubar.appendChild(li);
    }
    return li;
  }

  function setPendingLoadAction(action) {
    pendingLoadAction = action;
    if (pendingLoadTimer) clearTimeout(pendingLoadTimer);
    pendingLoadTimer = setTimeout(() => {
      pendingLoadAction = null;
    }, 10000);
  }

  function runPostLoadScroll(action) {
    if (!action) return;
    // Run after Nyx's synchronous cf() scroll handler so we override its pn()-based jump
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (action.mode === 'scroll-unread') {
          const target =
            document.querySelector('.posts-container > .post.new') ||
            document.querySelector('.posts-container > .post');
          if (!target) return;
          const rect = target.getBoundingClientRect();
          const top = Math.max(0, window.scrollY + rect.top - 6);
          window.scrollTo({ top, behavior: 'smooth' });
        } else if (action.mode === 'preserve') {
          window.scrollTo({ top: action.scrollY, behavior: 'instant' });
        }
      });
    });
  }

  function isElementInViewport(el) {
    if (!el) return true;
    const rect = el.getBoundingClientRect();
    return rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
  }

  function observeFirstPost() {
    const firstPost = document.querySelector('.posts-container > .post');
    if (firstPost === observedFirstPost) return;

    if (firstPostObserver) {
      firstPostObserver.disconnect();
      firstPostObserver = null;
    }
    observedFirstPost = firstPost;

    if (!firstPost) {
      firstPostVisible = true;
      return;
    }

    firstPostVisible = isElementInViewport(firstPost);
    if (typeof IntersectionObserver !== 'undefined') {
      firstPostObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          firstPostVisible = entry.isIntersecting;
          syncSidebarNewPosts();
        },
        { threshold: 0 }
      );
      firstPostObserver.observe(firstPost);
    }
  }

  function syncSidebarNewPosts() {
    const newPostsBtn = document.getElementById('new-posts');
    const li = ensureSidebarNewPostsItem();
    if (!li) return;

    const btn = li.querySelector('button');
    if (!btn) return;

    const isClassic = document.documentElement.classList.contains(ROOT_CLASS);
    if (!isClassic || !newPostsBtn) {
      li.classList.remove('is-visible');
      return;
    }

    observeFirstPost();
    const firstPost = document.querySelector('.posts-container > .post');
    const visible = firstPost ? firstPostVisible : isElementInViewport(newPostsBtn);

    const badge = newPostsBtn.querySelector('.badge');
    const text = (badge && badge.textContent.trim()) || '+1';
    if (btn.textContent !== text) {
      btn.textContent = text;
    }

    li.classList.toggle('is-visible', !visible);
  }

  function initDiscussionObserver() {
    const main = document.getElementById('discussion-main') || document.querySelector('.posts-container')?.parentElement;
    if (!main) return;

    // Preserve scroll position when clicking the inline #new-posts bar directly
    main.addEventListener(
      'click',
      (e) => {
        if (!document.documentElement.classList.contains(ROOT_CLASS)) return;
        const btn = e.target && e.target.closest && e.target.closest('#new-posts');
        if (btn && !pendingLoadAction) {
          setPendingLoadAction({ mode: 'preserve', scrollY: window.scrollY });
        }
      },
      true
    );

    observeFirstPost();
    syncSidebarNewPosts();

    const observer = new MutationObserver(() => {
      const hasNewPostsBar = !!document.getElementById('new-posts');
      if (pendingLoadAction && !hasNewPostsBar && document.querySelector('.posts-container > .post.new')) {
        const action = pendingLoadAction;
        pendingLoadAction = null;
        if (pendingLoadTimer) {
          clearTimeout(pendingLoadTimer);
          pendingLoadTimer = null;
        }
        runPostLoadScroll(action);
      }
      observeFirstPost();
      syncSidebarNewPosts();
    });

    observer.observe(main, { childList: true, subtree: true, characterData: true });
  }

  let clockTimer = null;

  function formatTimeHHMMSS(date) {
    const h = String(date.getHours()).padStart(2, '0');
    const m = String(date.getMinutes()).padStart(2, '0');
    const s = String(date.getSeconds()).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  function isBookmarksListPage() {
    if (!document.body) return false;
    if (document.body.classList.contains('l-bookmarks')) return true;
    const tabs = document.querySelector('.page > menu.tabs');
    if (!tabs) return false;
    return !!tabs.querySelector('a[href="/bookmarks"], a[href="/bookmarks/history"]');
  }

  function ensureTopbarUserInfo(topbar) {
    let info = document.getElementById(TOPBAR_USER_ID);
    if (!info) {
      const accountToggle = document.querySelector('body > .menubar .menubar-account > .dropdown-toggle');
      if (!accountToggle) return null;

      const nickEl = accountToggle.querySelector('.btn-label');
      const avatarEl = accountToggle.querySelector('img.avatar');
      const nick = nickEl ? nickEl.textContent.trim() : '';
      if (!nick) return null;

      info = document.createElement('span');
      info.id = TOPBAR_USER_ID;

      if (avatarEl && avatarEl.getAttribute('src')) {
        const img = document.createElement('img');
        img.className = 'nyx-topbar-avatar';
        img.src = avatarEl.getAttribute('src');
        img.alt = nick;
        info.appendChild(img);
      }

      const nickSpan = document.createElement('span');
      nickSpan.className = 'nyx-topbar-nick';
      nickSpan.textContent = nick;
      info.appendChild(nickSpan);

      const clockSpan = document.createElement('span');
      clockSpan.className = 'nyx-topbar-clock';
      clockSpan.textContent = formatTimeHHMMSS(new Date());
      info.appendChild(clockSpan);

      topbar.appendChild(info);
    }

    if (!clockTimer) {
      clockTimer = setInterval(() => {
        const clockSpan = document.querySelector(`#${TOPBAR_USER_ID} .nyx-topbar-clock`);
        if (clockSpan && document.documentElement.classList.contains(ROOT_CLASS)) {
          clockSpan.textContent = formatTimeHHMMSS(new Date());
        }
      }, 1000);
    }
    return info;
  }

  function syncTopbarLayout() {
    const topbar = document.querySelector('.page > .topbar');
    if (!topbar) return;

    const tabs = document.querySelector('.page > menu.tabs');
    const isClassicDesktop =
      document.documentElement.classList.contains(ROOT_CLASS) && window.innerWidth >= 640;
    const shouldMergeIntoTabs = isClassicDesktop && !!tabs && isBookmarksListPage();

    const search =
      topbar.querySelector(':scope > .topbar-search') ||
      document.querySelector(`#${TABS_RIGHT_ID} > .topbar-search`);
    const end =
      topbar.querySelector(':scope > .topbar-end') ||
      document.querySelector(`#${TABS_RIGHT_ID} > .topbar-end`);

    if (shouldMergeIntoTabs) {
      let holder = document.getElementById(TABS_RIGHT_ID);
      if (!holder) {
        holder = document.createElement('li');
        holder.id = TABS_RIGHT_ID;
        tabs.appendChild(holder);
      }
      if (search && search.parentElement !== holder) holder.appendChild(search);
      if (end && end.parentElement !== holder) holder.appendChild(end);
      topbar.classList.add('nyx-topbar-merged');

      const existingInfo = document.getElementById(TOPBAR_USER_ID);
      if (existingInfo) existingInfo.remove();
    } else {
      const holder = document.getElementById(TABS_RIGHT_ID);
      if (search && search.parentElement !== topbar) topbar.appendChild(search);
      if (end && end.parentElement !== topbar) topbar.appendChild(end);
      if (holder) holder.remove();
      topbar.classList.remove('nyx-topbar-merged');

      // On discussions in Classic desktop mode, append single-line user avatar + bold nick + thin HH:MM:SS on right
      if (isClassicDesktop && document.body && document.body.classList.contains('l-discussion')) {
        ensureTopbarUserInfo(topbar);
      } else {
        const existingInfo = document.getElementById(TOPBAR_USER_ID);
        if (existingInfo) existingInfo.remove();
      }
    }
  }

  // Floating fixed bottom-right button when opening a discussion with unread posts
  // Only shown if the 1st unread post is NOT visible in the viewport (re-checked after images load, before scroll)
  function initJumpToFirstUnread() {
    if (!document.body || !document.body.classList.contains('l-discussion')) return;
    if (document.getElementById(JUMP_UNREAD_ID)) return;

    const unread = Array.from(document.querySelectorAll('.posts-container > .post.new'));
    if (unread.length === 0) return;

    const target = unread[unread.length - 1]; // chronologically 1st unread post (oldest .post.new)
    const postsContainer = document.querySelector('.posts-container');

    let btn = null;
    let dismissed = false;
    let userScrolled = false;
    let resizeObserver = null;

    const isTargetVisible = () => {
      if (!target.isConnected) return true;
      const rect = target.getBoundingClientRect();
      return rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
    };

    const cleanup = () => {
      dismissed = true;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', onLayoutCheck);
      window.removeEventListener('resize', onLayoutCheck);
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      if (btn && btn.parentNode) btn.remove();
      btn = null;
    };

    const ensureButton = () => {
      if (btn || dismissed) return;
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = JUMP_UNREAD_ID;
      btn.title = 'Přejít na první nepřečtený příspěvek';
      btn.innerHTML =
        `<span class="icon-entypo icon-down-bold" aria-hidden="true"></span>` +
        `<span>Na první nepřečtený</span>` +
        `<span class="nyx-jump-count">${unread.length}</span>`;

      btn.addEventListener('click', () => {
        if (target.isConnected) {
          const rect = target.getBoundingClientRect();
          const top = Math.max(0, window.scrollY + rect.top - 8);
          window.scrollTo({ top, behavior: 'instant' });
        }
        cleanup();
      });

      document.body.appendChild(btn);
    };

    const onLayoutCheck = () => {
      if (dismissed || userScrolled) return;
      if (!target.isConnected || !target.classList.contains('new')) {
        cleanup();
        return;
      }
      if (isTargetVisible()) {
        if (btn && btn.parentNode) {
          btn.remove();
          btn = null;
        }
      } else {
        ensureButton();
      }
    };

    const onScroll = () => {
      if (dismissed) return;
      if (!target.isConnected || !target.classList.contains('new')) {
        cleanup();
        return;
      }
      if (window.scrollY >= 40) {
        userScrolled = true;
      }
      if (userScrolled && isTargetVisible()) {
        cleanup();
      }
    };

    // Check now, after next frame, after window.load (images/embeds), and on container resize before user scrolls
    onLayoutCheck();
    requestAnimationFrame(onLayoutCheck);
    window.addEventListener('load', onLayoutCheck, { once: true });
    window.addEventListener('resize', onLayoutCheck, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    if (postsContainer && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (!userScrolled) onLayoutCheck();
      });
      resizeObserver.observe(postsContainer);
    }
  }

  // 1. Apply immediately at document-start (prevents FOUC!)
  applyState(isClassicEnabled());

  // 2. Finalize DOM setup once ready
  const onReady = () => {
    const style = ensureStyleElement();
    if (document.head) {
      document.head.appendChild(style); // ensure last child in <head>
    }
    injectToggleButton();
    fitAccountUsername();
    syncTopbarLayout();
    initDiscussionObserver();
    initJumpToFirstUnread();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady, { once: true });
  } else {
    onReady();
  }

  window.addEventListener('resize', () => {
    fitAccountUsername();
    syncTopbarLayout();
    syncSidebarNewPosts();
  });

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
