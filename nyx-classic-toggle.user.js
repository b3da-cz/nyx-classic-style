// ==UserScript==
// @name         Nyx.cz – Classic Style Toggle
// @namespace    https://nyx.cz/
// @version      1.6.5
// @description  Přepínač mezi novým Nyxem a původním layoutem (menu vlevo / nahoře) + dropdown všech palet včetně Custom editoru.
// @match        https://nyx.cz/*
// @match        https://*.nyx.cz/*
// @run-at       document-start
// @grant        GM_registerMenuCommand
// ==/UserScript==

(() => {
  'use strict';

  const STORAGE_KEY = 'nyx_classic_mode';
  const PALETTE_KEY = 'nyx_classic_palette';
  const LAST_PALETTE_KEY = 'nyx_classic_last_palette';
  const CUSTOM_PALETTE_KEY = 'nyx_classic_custom_palette';
  const MENU_LEFT_KEY = 'nyx_classic_menu_left';
  const CLUB_NAMES_KEY = 'nyx_classic_club_names';
  const ROOT_CLASS = 'nyx-classic';
  const MENU_TOP_CLASS = 'nyx-menu-top';
  const STYLE_ID = 'nyx-classic-style';
  const CUSTOM_STYLE_ID = 'nyx-classic-custom-style';
  const CUSTOM_DIALOG_ID = 'nyx-classic-custom-dialog';
  const PALETTE_MENU_ID = 'nyx-classic-palette-menu';
  const MENU_POS_BTN_ID = 'nyx-classic-menu-pos-btn';
  const TOGGLE_BTN_ID = 'nyx-classic-toggle-btn';
  const TOGGLE_GUEST_ID = 'nyx-classic-toggle-item';
  const SIDEBAR_NEW_POSTS_ID = 'nyx-classic-new-posts-item';
  const JUMP_UNREAD_ID = 'nyx-classic-jump-unread';
  const TABS_RIGHT_ID = 'nyx-classic-tabs-right';
  const MENUBAR_RIGHT_ID = 'nyx-classic-menubar-right';
  const TOPBAR_USER_ID = 'nyx-classic-topbar-user';

  // Complete palette definitions (exact archived dark & greymatter + all live Nyx skins)
  const PALETTES = {
    dark: {
      label: 'Dark',
      group: 'classic',
      scheme: 'dark',
      bg: '#151515',
      surface: '#151515',
      panel: '#232526',
      panelHover: '#2b2d2f',
      hover: '#1d1d1d',
      text: '#cccccc',
      muted: '#707275',
      link: '#d0eb6a',
      linkProse: '#b60f0f',
      newColor: '#b60f0f',
      newText: '#ffffff',
      positive: '#0e7e17',
      negative: '#b60f0f',
      border: '#333333',
      borderSoft: '#171819',
      rowDivider: '#0d0d0d',
      sep: '#444b2a',
      menuBg: '#222222',
      menuText: '#d0eb6a',
      menuActive: '#444444',
      menuBorder: '#d0eb6a',
      blockHdBg: '#232526',
      blockHdText: '#707275',
      inputBg: '#2f2f2f',
      inputFocus: '#3b3b3b',
      inputBorder: '#555555',
      btnTop: '#454545',
      btnBot: '#313131',
      btnTopHover: '#4f4f4f',
      btnBotHover: '#3a3a3a',
      btnBorder: '#555555',
      btnText: '#cccccc',
      btnActiveText: '#ffffff',
      notifBadgeBg: '#d0eb6a',
      notifBadgeText: '#000000',
      heat: ['#3e3f46', '#484952', '#52525f', '#5c5c6b', '#666677'],
      selectedHd: '#222222',
      selectedBg: '#333333',
      reminderHd: '#484c4e',
      reminderBg: '#3b3b3b',
      repliedHd: '#343739',
      repliedBg: '#272727',
    },
    greymatter: {
      label: 'Greymatter',
      group: 'classic',
      scheme: 'light',
      bg: '#b6c0c0',
      surface: '#b6c0c0',
      panel: '#a8b4b4',
      panelHover: '#9eaaaa',
      hover: '#adb8b8',
      text: '#000000',
      muted: '#394648',
      link: '#3b4f41',
      linkProse: '#b60f0f',
      newColor: '#b60f0f',
      newText: '#ffffff',
      positive: '#0e7e17',
      negative: '#b60f0f',
      border: '#7f9191',
      borderSoft: '#96a5a5',
      rowDivider: '#a4b0b0',
      sep: '#5f6f66',
      menuBg: '#656d6f',
      menuText: '#ffffff',
      menuActive: '#4e5658',
      menuBorder: '#e1e6e0',
      blockHdBg: '#656d6f',
      blockHdText: '#ffffff',
      inputBg: '#d1d8d8',
      inputFocus: '#dde3e3',
      inputBorder: '#7f9191',
      btnTop: '#dbe1e1',
      btnBot: '#c4cdcd',
      btnTopHover: '#e4e9e9',
      btnBotHover: '#ced6d6',
      btnBorder: '#7f9191',
      btnText: '#111111',
      btnActiveText: '#000000',
      notifBadgeBg: '#b60f0f',
      notifBadgeText: '#ffffff',
      heat: ['#c7cfcd', '#ced5d2', '#d4dbd6', '#dbe0db', '#e1e6e0'],
      selectedHd: '#c4cecc',
      selectedBg: '#e1e6e0',
      reminderHd: '#cfd7d7',
      reminderBg: '#dfe4e4',
      repliedHd: '#b9c4c4',
      repliedBg: '#c5cfcf',
    },
    forest: {
      label: 'Forest',
      group: 'classic',
      scheme: 'light',
      bg: '#b8b992',
      surface: '#b8b992',
      panel: '#c8c790',
      panelHover: '#bfbe87',
      hover: '#c2c291',
      text: '#000000',
      muted: '#3b4f41',
      link: '#3b4f41',
      linkProse: '#910a0c',
      newColor: '#9b1916',
      newText: '#ffffff',
      positive: '#23602b',
      negative: '#972627',
      border: '#858b61',
      borderSoft: '#858b61',
      rowDivider: '#9ea27b',
      sep: '#5a6349',
      menuBg: '#617e6a',
      menuText: '#ffffff',
      menuActive: '#4c6754',
      menuBorder: '#e4ece6',
      blockHdBg: '#617e6a',
      blockHdText: '#ffffff',
      inputBg: '#d0d0a8',
      inputFocus: '#dcdcb8',
      inputBorder: '#858b61',
      btnTop: '#d4d3a4',
      btnBot: '#bebe8d',
      btnTopHover: '#deddb0',
      btnBotHover: '#c8c796',
      btnBorder: '#858b61',
      btnText: '#000000',
      btnActiveText: '#000000',
      notifBadgeBg: '#9b1916',
      notifBadgeText: '#ffffff',
      heat: ['#c8c996', '#d0d19e', '#d7d8a8', '#dfe0b2', '#e7e8be'],
      selectedHd: '#c9ca96',
      selectedBg: '#d6d6a6',
      reminderHd: '#d1cf9a',
      reminderBg: '#dddba8',
      repliedHd: '#c2c38e',
      repliedBg: '#cccd9a',
    },
    office: {
      label: 'Office',
      group: 'classic',
      scheme: 'light',
      bg: '#f6f7f8',
      surface: '#ffffff',
      panel: '#f1f3f4',
      panelHover: '#e6e9ec',
      hover: '#f6f8fa',
      text: '#1f2328',
      muted: '#59636e',
      link: '#0b57d0',
      linkProse: '#0b57d0',
      newColor: '#b3261e',
      newText: '#ffffff',
      positive: '#146c43',
      negative: '#b3261e',
      border: '#d0d7de',
      borderSoft: '#e6e9ed',
      rowDivider: '#ebedf0',
      sep: '#9aa5b1',
      menuBg: '#eceff1',
      menuText: '#1f2328',
      menuActive: '#dce7fa',
      menuBorder: '#0b57d0',
      blockHdBg: '#f1f3f4',
      blockHdText: '#1f2328',
      inputBg: '#ffffff',
      inputFocus: '#ffffff',
      inputBorder: '#b6bec7',
      btnTop: '#ffffff',
      btnBot: '#edf0f3',
      btnTopHover: '#f8f9fa',
      btnBotHover: '#e4e8ec',
      btnBorder: '#c4cbd3',
      btnText: '#1f2328',
      btnActiveText: '#000000',
      notifBadgeBg: '#b3261e',
      notifBadgeText: '#ffffff',
      heat: ['#edf3ef', '#e3eee7', '#d8e7de', '#cce0d4', '#bed8c9'],
      selectedHd: '#e1ecfd',
      selectedBg: '#eff5fe',
      reminderHd: '#f5f2df',
      reminderBg: '#fafaf0',
      repliedHd: '#eaeef2',
      repliedBg: '#f6f8fa',
    },
    catppuccin: {
      label: 'Catppuccin',
      group: 'modern',
      scheme: 'dark',
      bg: '#181825',
      surface: '#1e1e2e',
      panel: '#26263a',
      panelHover: '#313244',
      hover: '#242436',
      text: '#cdd6f4',
      muted: '#989eb7',
      link: '#89b4fa',
      linkProse: '#fab387',
      newColor: '#f38ba8',
      newText: '#181825',
      positive: '#a6e3a1',
      negative: '#eba0ac',
      border: '#363749',
      borderSoft: '#2a2b3c',
      rowDivider: '#232334',
      sep: '#585b70',
      menuBg: '#11111b',
      menuText: '#cdd6f4',
      menuActive: '#2d2f3c',
      menuBorder: '#cba6f7',
      blockHdBg: '#313244',
      blockHdText: '#cdd6f4',
      inputBg: '#161622',
      inputFocus: '#222234',
      inputBorder: '#45475a',
      btnTop: '#35364a',
      btnBot: '#29293a',
      btnTopHover: '#3f4158',
      btnBotHover: '#333446',
      btnBorder: '#45475a',
      btnText: '#cdd6f4',
      btnActiveText: '#ffffff',
      notifBadgeBg: '#cba6f7',
      notifBadgeText: '#11111b',
      heat: ['#2c323a', '#343d44', '#3d494d', '#475657', '#526564'],
      selectedHd: '#38324c',
      selectedBg: '#2b2840',
      reminderHd: '#3c3732',
      reminderBg: '#34322f',
      repliedHd: '#2e2d44',
      repliedBg: '#252538',
    },
    gruvbox: {
      label: 'Gruvbox',
      group: 'modern',
      scheme: 'dark',
      bg: '#1d2021',
      surface: '#282828',
      panel: '#32302f',
      panelHover: '#3c3836',
      hover: '#302e2d',
      text: '#e6d7b0',
      muted: '#b0a08b',
      link: '#87a99c',
      linkProse: '#e78a4e',
      newColor: '#ff7a66',
      newText: '#1d2021',
      positive: '#b8bb26',
      negative: '#fc7a71',
      border: '#45403d',
      borderSoft: '#373433',
      rowDivider: '#2e2c2b',
      sep: '#665c54',
      menuBg: '#3c3836',
      menuText: '#ebdbb2',
      menuActive: '#565049',
      menuBorder: '#fabd2f',
      blockHdBg: '#3c3836',
      blockHdText: '#ebdbb2',
      inputBg: '#1d2021',
      inputFocus: '#2a2827',
      inputBorder: '#5a524c',
      btnTop: '#423e3b',
      btnBot: '#333230',
      btnTopHover: '#4d4844',
      btnBotHover: '#3f3d38',
      btnBorder: '#5a524c',
      btnText: '#ebdbb2',
      btnActiveText: '#fbf1c7',
      notifBadgeBg: '#fabd2f',
      notifBadgeText: '#1d2021',
      heat: ['#383828', '#424228', '#4d4d29', '#58582a', '#65652d'],
      selectedHd: '#483f2e',
      selectedBg: '#3a3428',
      reminderHd: '#353e3c',
      reminderBg: '#2b3231',
      repliedHd: '#3c3935',
      repliedBg: '#312f2d',
    },
    onedark: {
      label: 'One Dark',
      group: 'modern',
      scheme: 'dark',
      bg: '#21252b',
      surface: '#282c34',
      panel: '#2e333c',
      panelHover: '#353b45',
      hover: '#2d323b',
      text: '#bfc6d2',
      muted: '#9da5b4',
      link: '#61afef',
      linkProse: '#ec878c',
      newColor: '#f27c84',
      newText: '#1b1e23',
      positive: '#98c379',
      negative: '#f27c84',
      border: '#3b414d',
      borderSoft: '#323741',
      rowDivider: '#2e333b',
      sep: '#5c6370',
      menuBg: '#1b1e23',
      menuText: '#c5ccd8',
      menuActive: '#35383e',
      menuBorder: '#61afef',
      blockHdBg: '#333944',
      blockHdText: '#d0d6e0',
      inputBg: '#1d2026',
      inputFocus: '#262a32',
      inputBorder: '#4b5263',
      btnTop: '#3c414b',
      btnBot: '#31353d',
      btnTopHover: '#464c58',
      btnBotHover: '#3a3e47',
      btnBorder: '#4b5263',
      btnText: '#cfd6e2',
      btnActiveText: '#ffffff',
      notifBadgeBg: '#61afef',
      notifBadgeText: '#1b1e23',
      heat: ['#31383a', '#37413f', '#3e4a44', '#46544b', '#506154'],
      selectedHd: '#344154',
      selectedBg: '#2c3544',
      reminderHd: '#3e3b34',
      reminderBg: '#34322c',
      repliedHd: '#343a46',
      repliedBg: '#2d323d',
    },
    synthwave: {
      label: 'Synthwave',
      group: 'modern',
      scheme: 'dark',
      bg: '#1b1526',
      surface: '#241b2f',
      panel: '#2c2139',
      panelHover: '#372a47',
      hover: '#2b2038',
      text: '#dcd7ec',
      muted: '#a39cc4',
      link: '#62d6e8',
      linkProse: '#ff9d8a',
      newColor: '#f97e72',
      newText: '#150f1e',
      positive: '#72f1b8',
      negative: '#fe6570',
      border: '#3f3257',
      borderSoft: '#322743',
      rowDivider: '#2a2038',
      sep: '#665485',
      menuBg: '#150f1e',
      menuText: '#dcd7ec',
      menuActive: '#332d3d',
      menuBorder: '#ff7edb',
      blockHdBg: '#34294f',
      blockHdText: '#f1ecfb',
      inputBg: '#18111f',
      inputFocus: '#241a30',
      inputBorder: '#54467a',
      btnTop: '#3c314b',
      btnBot: '#2f263a',
      btnTopHover: '#473a59',
      btnBotHover: '#3a3246',
      btnBorder: '#54467a',
      btnText: '#dcd7ec',
      btnActiveText: '#ffffff',
      notifBadgeBg: '#f47ed0',
      notifBadgeText: '#150f1e',
      heat: ['#2c303d', '#323f49', '#394f56', '#426063', '#4c7172'],
      selectedHd: '#452b54',
      selectedBg: '#342242',
      reminderHd: '#403335',
      reminderBg: '#352b2c',
      repliedHd: '#342748',
      repliedBg: '#2b213b',
    },
    payne: {
      label: 'Payne',
      group: 'modern',
      scheme: 'light',
      bg: '#d3d8dd',
      surface: '#f1f3f4',
      panel: '#e4e8ec',
      panelHover: '#d9dfe4',
      hover: '#e7ebee',
      text: '#1f2a33',
      muted: '#4f5d68',
      link: '#004275',
      linkProse: '#914a28',
      newColor: '#a93a29',
      newText: '#ffffff',
      positive: '#367254',
      negative: '#a43e2f',
      border: '#afb9c2',
      borderSoft: '#c5ccd3',
      rowDivider: '#dfe3e7',
      sep: '#7c8a96',
      menuBg: '#536878',
      menuText: '#ffffff',
      menuActive: '#647a8b',
      menuBorder: '#f0d4b0',
      blockHdBg: '#536878',
      blockHdText: '#ffffff',
      inputBg: '#f5f6f7',
      inputFocus: '#ffffff',
      inputBorder: '#bfc9d2',
      btnTop: '#f3f5f7',
      btnBot: '#dde2e7',
      btnTopHover: '#ffffff',
      btnBotHover: '#e5e9ed',
      btnBorder: '#aeb8c2',
      btnText: '#1f2a33',
      btnActiveText: '#000000',
      notifBadgeBg: '#a93a29',
      notifBadgeText: '#ffffff',
      heat: ['#dde7e4', '#d1e0db', '#c3d7d0', '#b4cec5', '#a5c4b9'],
      selectedHd: '#d8e3ec',
      selectedBg: '#e6eef5',
      reminderHd: '#e1dbd7',
      reminderBg: '#ece7e3',
      repliedHd: '#dfe4e9',
      repliedBg: '#eaedf0',
    },
    linen: {
      label: 'Linen',
      group: 'modern',
      scheme: 'light',
      bg: '#d3d0c9',
      surface: '#e7e5e0',
      panel: '#dbd8d1',
      panelHover: '#d1cdc4',
      hover: '#dfdcd5',
      text: '#241f1b',
      muted: '#5b554e',
      link: '#0f616f',
      linkProse: '#934019',
      newColor: '#a83724',
      newText: '#ffffff',
      positive: '#427225',
      negative: '#a83724',
      border: '#b9b4aa',
      borderSoft: '#ccc8bf',
      rowDivider: '#d8d4cc',
      sep: '#8c857b',
      menuBg: '#514c46',
      menuText: '#ffffff',
      menuActive: '#69635c',
      menuBorder: '#d9b98c',
      blockHdBg: '#514c46',
      blockHdText: '#ffffff',
      inputBg: '#ecebe9',
      inputFocus: '#f5f4f2',
      inputBorder: '#c9c4ba',
      btnTop: '#f0eee9',
      btnBot: '#dad6ce',
      btnTopHover: '#f7f5f1',
      btnBotHover: '#e2dfd8',
      btnBorder: '#b9b4aa',
      btnText: '#241f1b',
      btnActiveText: '#000000',
      notifBadgeBg: '#a83724',
      notifBadgeText: '#ffffff',
      heat: ['#d6dbcd', '#ccd4bf', '#c0ccb0', '#b4c4a0', '#a7bb90'],
      selectedHd: '#d2dbdc',
      selectedBg: '#e0e6e7',
      reminderHd: '#e1d7c9',
      reminderBg: '#e7dfd4',
      repliedHd: '#d8d4cc',
      repliedBg: '#e2dfd8',
    },
    dawn: {
      label: 'Dawn',
      group: 'modern',
      scheme: 'light',
      bg: '#eadccb',
      surface: '#ffffff',
      panel: '#f6efe9',
      panelHover: '#ede3d9',
      hover: '#f8f2ec',
      text: '#575279',
      muted: '#615d79',
      link: '#6e5885',
      linkProse: '#994a48',
      newColor: '#a3546b',
      newText: '#ffffff',
      positive: '#407e89',
      negative: '#a3546b',
      border: '#c4bfc2',
      borderSoft: '#d8d2d3',
      rowDivider: '#ece4dc',
      sep: '#9d95a6',
      menuBg: '#286983',
      menuText: '#faf4ed',
      menuActive: '#357d99',
      menuBorder: '#f2c9c6',
      blockHdBg: '#286983',
      blockHdText: '#faf4ed',
      inputBg: '#f9f4ef',
      inputFocus: '#ffffff',
      inputBorder: '#cecacd',
      btnTop: '#ffffff',
      btnBot: '#efe6dd',
      btnTopHover: '#fdfaf7',
      btnBotHover: '#e8ddd2',
      btnBorder: '#c4bfc2',
      btnText: '#575279',
      btnActiveText: '#312e47',
      notifBadgeBg: '#a3546b',
      notifBadgeText: '#ffffff',
      heat: ['#eaf1f2', '#dde8ea', '#cfe0e3', '#c0d7db', '#b0ced4'],
      selectedHd: '#e5eef2',
      selectedBg: '#f2f7f9',
      reminderHd: '#f6eadb',
      reminderBg: '#fdf5eb',
      repliedHd: '#efe7e0',
      repliedBg: '#f9f4ef',
    },
  };

  const PALETTE_ORDER = [
    'dark',
    'greymatter',
    'forest',
    'office',
    'catppuccin',
    'gruvbox',
    'onedark',
    'synthwave',
    'payne',
    'linen',
    'dawn',
  ];

  const CUSTOM_FIELDS = [
    { key: 'bg', label: 'Pozadí stránky' },
    { key: 'surface', label: 'Pozadí příspěvků' },
    { key: 'panel', label: 'Hlavičky a panely' },
    { key: 'text', label: 'Text' },
    { key: 'muted', label: 'Tlumený text' },
    { key: 'link', label: 'Odkazy a nicky' },
    { key: 'linkProse', label: 'Odkazy v textu' },
    { key: 'newColor', label: 'Nové / upozornění' },
    { key: 'border', label: 'Rámečky' },
    { key: 'menuBg', label: 'Menu pozadí' },
    { key: 'menuText', label: 'Menu text' },
    { key: 'menuActive', label: 'Menu aktivní' },
    { key: 'menuBorder', label: 'Menu aktivní okraj' },
  ];

  function normalizeHex(val, fallback) {
    if (typeof val !== 'string') return fallback;
    const s = val.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(s)) {
      return ('#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3]).toLowerCase();
    }
    return fallback;
  }

  function hexToRgb(hex) {
    const h = normalizeHex(hex, '#000000').slice(1);
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  }

  function mixHex(hexA, hexB, weightB) {
    const [r1, g1, b1] = hexToRgb(hexA);
    const [r2, g2, b2] = hexToRgb(hexB);
    const w = Math.max(0, Math.min(1, weightB));
    const ch = (a, b) => Math.round(a * (1 - w) + b * w).toString(16).padStart(2, '0');
    return `#${ch(r1, r2)}${ch(g1, g2)}${ch(b1, b2)}`;
  }

  function isDarkHex(hex) {
    const [r, g, b] = hexToRgb(hex);
    return 0.299 * r + 0.587 * g + 0.114 * b < 145;
  }

  function extractCoreColors(palette) {
    const p = palette || PALETTES.dark;
    const core = { scheme: p.scheme === 'light' ? 'light' : 'dark' };
    CUSTOM_FIELDS.forEach(({ key }) => {
      core[key] = normalizeHex(p[key], PALETTES.dark[key]);
    });
    return core;
  }

  function deriveFullPalette(coreInput) {
    const c = extractCoreColors(coreInput);
    const isDark = c.scheme === 'dark';
    const notifBadgeBg = isDark ? c.link : c.newColor;
    const heatTarget = isDark ? mixHex(c.panel, '#8888aa', 0.45) : mixHex(c.panel, '#ffffff', 0.65);

    return {
      label: 'Custom',
      group: 'custom',
      scheme: c.scheme,
      bg: c.bg,
      surface: c.surface,
      panel: c.panel,
      panelHover: mixHex(c.panel, isDark ? '#ffffff' : '#000000', 0.06),
      hover: mixHex(c.surface, isDark ? '#ffffff' : '#000000', 0.04),
      text: c.text,
      muted: c.muted,
      link: c.link,
      linkProse: c.linkProse,
      newColor: c.newColor,
      newText: isDarkHex(c.newColor) ? '#ffffff' : '#111111',
      positive: isDark ? '#0e7e17' : '#146c43',
      negative: c.newColor,
      border: c.border,
      borderSoft: mixHex(c.border, c.bg, 0.45),
      rowDivider: mixHex(c.surface, isDark ? '#000000' : c.border, 0.35),
      sep: mixHex(c.link, c.surface, 0.55),
      menuBg: c.menuBg,
      menuText: c.menuText,
      menuActive: c.menuActive,
      menuBorder: c.menuBorder,
      blockHdBg: c.panel,
      blockHdText: c.muted,
      inputBg: mixHex(c.surface, '#ffffff', isDark ? 0.1 : 0.55),
      inputFocus: mixHex(c.surface, '#ffffff', isDark ? 0.15 : 0.85),
      inputBorder: mixHex(c.border, c.text, 0.15),
      btnTop: mixHex(c.panel, '#ffffff', isDark ? 0.14 : 0.45),
      btnBot: mixHex(c.panel, isDark ? '#ffffff' : '#000000', isDark ? 0.05 : 0.04),
      btnTopHover: mixHex(c.panel, '#ffffff', isDark ? 0.2 : 0.65),
      btnBotHover: mixHex(c.panel, '#ffffff', isDark ? 0.09 : 0.15),
      btnBorder: mixHex(c.border, c.text, 0.15),
      btnText: c.text,
      btnActiveText: isDark ? '#ffffff' : '#000000',
      notifBadgeBg,
      notifBadgeText: isDarkHex(notifBadgeBg) ? '#ffffff' : '#000000',
      heat: [
        mixHex(c.panel, heatTarget, 0.2),
        mixHex(c.panel, heatTarget, 0.4),
        mixHex(c.panel, heatTarget, 0.6),
        mixHex(c.panel, heatTarget, 0.8),
        heatTarget,
      ],
      selectedHd: mixHex(c.panel, c.menuActive, 0.5),
      selectedBg: mixHex(c.surface, c.border, 0.4),
      reminderHd: mixHex(c.panel, isDark ? '#ffffff' : '#fff8dc', 0.18),
      reminderBg: mixHex(c.surface, isDark ? '#ffffff' : '#fff8dc', 0.14),
      repliedHd: mixHex(c.panel, c.link, 0.08),
      repliedBg: mixHex(c.surface, c.panel, 0.45),
    };
  }

  function formatPaletteRule(selector, p) {
    return `${selector} {
  color-scheme: ${p.scheme} !important;
  --nyx-bg: ${p.bg};
  --nyx-surface: ${p.surface};
  --nyx-panel: ${p.panel};
  --nyx-panel-hover: ${p.panelHover};
  --nyx-hover: ${p.hover};
  --nyx-text: ${p.text};
  --nyx-muted: ${p.muted};
  --nyx-link: ${p.link};
  --nyx-link-prose: ${p.linkProse};
  --nyx-new: ${p.newColor};
  --nyx-new-text: ${p.newText};
  --nyx-positive: ${p.positive};
  --nyx-negative: ${p.negative};
  --nyx-border: ${p.border};
  --nyx-border-soft: ${p.borderSoft};
  --nyx-row-divider: ${p.rowDivider};
  --nyx-sep: ${p.sep};
  --nyx-menu-bg: ${p.menuBg};
  --nyx-menu-text: ${p.menuText};
  --nyx-menu-active: ${p.menuActive};
  --nyx-menu-border: ${p.menuBorder};
  --nyx-block-hd-bg: ${p.blockHdBg};
  --nyx-block-hd-text: ${p.blockHdText};
  --nyx-input-bg: ${p.inputBg};
  --nyx-input-focus: ${p.inputFocus};
  --nyx-input-border: ${p.inputBorder};
  --nyx-btn-top: ${p.btnTop};
  --nyx-btn-bot: ${p.btnBot};
  --nyx-btn-top-hover: ${p.btnTopHover};
  --nyx-btn-bot-hover: ${p.btnBotHover};
  --nyx-btn-border: ${p.btnBorder};
  --nyx-btn-text: ${p.btnText};
  --nyx-btn-active-text: ${p.btnActiveText};
  --nyx-notif-badge-bg: ${p.notifBadgeBg};
  --nyx-notif-badge-text: ${p.notifBadgeText};
  --nyx-heat-1: ${p.heat[0]};
  --nyx-heat-2: ${p.heat[1]};
  --nyx-heat-3: ${p.heat[2]};
  --nyx-heat-4: ${p.heat[3]};
  --nyx-heat-5: ${p.heat[4]};
  --nyx-selected-hd: ${p.selectedHd};
  --nyx-selected-bg: ${p.selectedBg};
  --nyx-reminder-hd: ${p.reminderHd};
  --nyx-reminder-bg: ${p.reminderBg};
  --nyx-replied-hd: ${p.repliedHd};
  --nyx-replied-bg: ${p.repliedBg};

  /* Sync Nyx native CSS tokens so built-in widgets (editor, tooltips, tables) match */
  --color-bg: ${p.bg};
  --color-surface: ${p.surface};
  --color-panel: ${p.panel};
  --color-panel-soft: ${p.hover};
  --color-text: ${p.text};
  --color-text-muted: ${p.muted};
  --color-icon-muted: ${p.muted};
  --color-link: ${p.link};
  --color-link-hover: ${p.link};
  --color-link-prose: ${p.linkProse};
  --color-accent: ${p.link};
  --color-accent-soft: ${p.selectedBg};
  --color-accent-border: ${p.menuBorder};
  --color-new: ${p.newColor};
  --color-positive: ${p.positive};
  --color-negative: ${p.negative};
  --color-border: ${p.border};
  --color-border-soft: ${p.borderSoft};
  --color-menu-bg: ${p.menuBg};
  --color-menu-text: ${p.menuText};
  --color-menu-hover: ${p.menuActive};
  --color-menu-active: ${p.menuActive};
  --color-menu-indicator: ${p.menuBorder};
  --color-block-header-bg: ${p.blockHdBg};
  --color-block-header-text: ${p.blockHdText};
  --color-bar-bg: ${p.bg};
  --color-input-bg: ${p.inputBg};
  --color-input-border: ${p.inputBorder};
  --color-btn-bg: ${p.btnBot};
  --color-btn-border: ${p.btnBorder};
  --color-btn-hover: ${p.btnTopHover};
  --color-chip-bg: ${p.panel};
  --color-reminder: ${p.reminderBg};
  --color-thumb-up: ${p.newColor};
  --color-thumb-down: ${p.newColor};
  --color-thumb-up-soft: transparent;
  --color-mobile-surface: ${p.surface};
}`;
  }

  function buildPaletteVarsCSS() {
    return PALETTE_ORDER.map((id) => {
      const selector =
        id === 'dark'
          ? 'html.nyx-classic, html.nyx-classic[data-nyx-palette="dark"]'
          : `html.nyx-classic[data-nyx-palette="${id}"]`;
      return formatPaletteRule(selector, PALETTES[id]);
    }).join('\n\n');
  }

  // Exact classic Nyx CSS using semantic --nyx-* tokens (100% identical to dark v1.4.1 on default palette).
  // Scoped strictly under `html.nyx-classic` so toggling OFF leaves new Nyx 100% untouched.
  const CLASSIC_CSS = `
/* ==========================================================================
   1. Classic Structural Tokens & All Palette Definitions
   ========================================================================== */
html.nyx-classic {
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
  --shadow-pop: 2px 2px 15px rgba(0, 0, 0, 0.4);
}

${buildPaletteVarsCSS()}

/* ==========================================================================
   2. Base Typography, Backgrounds & Strip New Skin Decorations
   ========================================================================== */
html.nyx-classic {
  margin: 0 !important;
  padding: 0 !important;
}

html.nyx-classic body {
  margin: 0 !important;
  background-color: var(--nyx-bg) !important;
  color: var(--nyx-text) !important;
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
  color: var(--nyx-link);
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
    --classic-sidebar-w: 100px;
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

  /* Fixed Left Vertical Menubar (icons + avatar column on left, labels next, online dot on right) */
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
    background: var(--nyx-menu-bg) !important;
    background-image: none !important;
    border-right: 1px solid var(--nyx-border-soft) !important;
    z-index: 1001 !important;
    scrollbar-width: thin;
  }

  html.nyx-classic body > .menubar > .menubar-item {
    display: block !important;
    flex: 0 0 auto !important;
    width: 100% !important;
    margin: 0 !important;
    text-align: left !important;
    font-size: 11px !important;
    line-height: 1.4 !important;
  }

  /* Hide mobile "rozbalit" button in desktop sidebar */
  html.nyx-classic body > .menubar > .menubar-item.menubar-more {
    display: none !important;
  }

  html.nyx-classic body > .menubar > .menubar-item > a,
  html.nyx-classic body > .menubar > .menubar-item > button {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    justify-content: flex-start !important;
    gap: 5px !important;
    width: 100% !important;
    box-sizing: border-box !important;
    padding: 3px 6px !important;
    text-align: left !important;
    color: var(--nyx-menu-text) !important;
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

  /* Show icons in fixed 16px left column aligned directly above user avatar */
  html.nyx-classic body > .menubar > .menubar-item > a > .icon-entypo,
  html.nyx-classic body > .menubar > .menubar-item > button > .icon-entypo {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 16px !important;
    min-width: 16px !important;
    flex: 0 0 16px !important;
    font-size: 12px !important;
    line-height: 1 !important;
    color: var(--nyx-menu-text) !important;
    opacity: 0.85;
  }

  html.nyx-classic body > .menubar > .menubar-item.active > a > .icon-entypo,
  html.nyx-classic body > .menubar > .menubar-item > a:hover > .icon-entypo,
  html.nyx-classic body > .menubar > .menubar-item > button:hover > .icon-entypo {
    opacity: 1;
  }

  html.nyx-classic body > .menubar > .menubar-item > :is(a, button) > b {
    position: static !important;
    width: auto !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    clip-path: none !important;
    font-weight: 400 !important;
    display: inline !important;
    min-width: 0 !important;
  }

  html.nyx-classic body > .menubar > .menubar-item.active > a,
  html.nyx-classic body > .menubar > .menubar-item > a:hover,
  html.nyx-classic body > .menubar > .menubar-item > button:hover {
    background: var(--nyx-menu-active) !important;
    border: 1px solid var(--nyx-menu-border) !important;
    box-shadow: none !important;
    color: var(--nyx-menu-text) !important;
  }

  /* Unread mail badge right-aligned in sidebar */
  html.nyx-classic body > .menubar .menubar-item.mail > a > .badge {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    margin-left: auto !important;
    padding: 0 3px !important;
    min-width: 14px !important;
    height: 14px !important;
    background: var(--nyx-new) !important;
    color: var(--nyx-new-text) !important;
    border-radius: 2px !important;
    font-size: 10px !important;
    line-height: 1 !important;
    flex: none !important;
  }

  html.nyx-classic body > .menubar > .menubar-spacer {
    flex: 1 1 auto !important;
    min-height: 8px;
  }

  /* Account button: [16x20 avatar] [full username] ... [online status dot on right] */
  html.nyx-classic body > .menubar .menubar-account {
    display: block !important;
    width: 100% !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: center !important;
    justify-content: flex-start !important;
    gap: 5px !important;
    width: 100% !important;
    box-sizing: border-box !important;
    padding: 4px 6px !important;
    font-size: 11px !important;
    color: var(--nyx-menu-text) !important;
    border: 1px solid transparent !important;
    border-radius: 0 !important;
    background: transparent !important;
    overflow: hidden !important;
  }

  /* Remove open/closed chevron arrow in usermenu toggle */
  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle > .icon-entypo {
    display: none !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle .avatar {
    order: 1 !important;
    width: 16px !important;
    height: 20px !important;
    flex: 0 0 16px !important;
    object-fit: cover;
    display: block !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle > .btn-label {
    order: 2 !important;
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

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle .status-dot {
    order: 3 !important;
    margin-left: auto !important;
    width: 6px !important;
    height: 6px !important;
    flex: none !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-toggle:hover,
  html.nyx-classic body > .menubar .menubar-account.shown > .dropdown-toggle {
    background: var(--nyx-menu-active) !important;
    border: 1px solid var(--nyx-menu-border) !important;
  }

  html.nyx-classic body > .menubar .menubar-account > .dropdown-menu {
    position: fixed !important;
    left: var(--classic-sidebar-w) !important;
    right: auto !important;
    top: auto !important;
    bottom: 6px !important;
    border: 1px solid var(--nyx-border) !important;
    border-radius: 0 !important;
    background: var(--nyx-surface) !important;
    box-shadow: 2px 2px 15px rgba(0, 0, 0, 0.35) !important;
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
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 100% !important;
    padding: 3px 5px !important;
    text-align: center !important;
    font-size: 11px !important;
    font-weight: 700 !important;
    color: var(--nyx-new-text) !important;
    background: var(--nyx-new) !important;
    border: 1px solid var(--nyx-new) !important;
    border-radius: 0 !important;
    cursor: pointer !important;
  }

  html.nyx-classic body > .menubar > #${SIDEBAR_NEW_POSTS_ID} > button:hover {
    filter: brightness(1.1);
    border-color: var(--nyx-menu-border) !important;
    color: var(--nyx-new-text) !important;
  }

  /* ========================================================================
     3b. Top-Menu Variant (menu vlevo = OFF → html.nyx-classic.nyx-menu-top)
     Links from left; on right: [global search] [0/xxx online] [user menu]
     ======================================================================== */
  html.nyx-classic.${MENU_TOP_CLASS} {
    --menubar-h: 26px;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body {
    padding-left: 0 !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar {
    position: sticky !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: auto !important;
    width: 100% !important;
    height: auto !important;
    min-height: 26px !important;
    flex-direction: row !important;
    align-items: center !important;
    flex-wrap: nowrap !important;
    padding: 0 4px !important;
    overflow: visible !important;
    border-right: 0 !important;
    border-bottom: 1px solid var(--nyx-border-soft) !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > .menubar-item {
    display: flex !important;
    align-items: center !important;
    width: auto !important;
    text-align: left !important;
    margin-right: 1px !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > .menubar-item.menubar-more {
    display: none !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > .menubar-item > a,
  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > .menubar-item > button {
    width: auto !important;
    padding: 3px 6px !important;
    gap: 3px !important;
    text-align: left !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > .menubar-item > a > .icon-entypo,
  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > .menubar-item > button > .icon-entypo {
    display: none !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar .menubar-item.mail > a > .badge {
    margin-left: 3px !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > .menubar-spacer {
    flex: 1 1 auto !important;
    min-height: 0 !important;
    min-width: 8px !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > #${SIDEBAR_NEW_POSTS_ID} {
    padding: 0 4px 0 0 !important;
    width: auto !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > #${SIDEBAR_NEW_POSTS_ID}.is-visible {
    display: flex !important;
    align-items: center !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > #${SIDEBAR_NEW_POSTS_ID} > button {
    width: auto !important;
    padding: 2px 6px !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > #${MENUBAR_RIGHT_ID} {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex: 0 1 auto !important;
    margin-right: 4px !important;
    min-width: 0 !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} #${MENUBAR_RIGHT_ID} .topbar-search {
    position: relative !important;
    margin: 0 !important;
    flex: 0 1 200px !important;
    width: 200px !important;
    max-width: 240px !important;
    min-width: 90px !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} #${MENUBAR_RIGHT_ID} .topbar-search .form-control {
    height: 20px !important;
    padding: 1px 5px !important;
    font-size: 11px !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} #${MENUBAR_RIGHT_ID} .topbar-end {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    flex: none !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} #${MENUBAR_RIGHT_ID} .topbar-friends .dropdown-toggle {
    color: var(--nyx-menu-text) !important;
    background: transparent !important;
    border-color: transparent !important;
    padding: 2px 5px !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} #${MENUBAR_RIGHT_ID} .dropdown {
    position: relative !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} #${MENUBAR_RIGHT_ID} .dropdown-menu {
    position: absolute !important;
    top: 100% !important;
    right: 0 !important;
    left: auto !important;
    z-index: 1005 !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar .menubar-account {
    width: auto !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar .menubar-account > .dropdown-toggle {
    width: auto !important;
    padding: 2px 6px !important;
    gap: 4px !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar .menubar-account > .dropdown-toggle .status-dot {
    margin-left: 2px !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar .menubar-account > .dropdown-menu {
    position: fixed !important;
    top: 26px !important;
    right: 4px !important;
    left: auto !important;
    bottom: auto !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > .menubar-guest {
    flex-direction: row !important;
    padding: 2px 0 !important;
  }

  html.nyx-classic.${MENU_TOP_CLASS} body > .menubar > .menubar-guest > .btn {
    width: auto !important;
    padding: 2px 6px !important;
  }
}

/* Always hide sidebar +X & menubar-right holder outside their active modes */
#${SIDEBAR_NEW_POSTS_ID},
#${MENUBAR_RIGHT_ID} {
  display: none;
}

/* ==========================================================================
   4. Topbar & Sub-navigation Tabs (classic menu.l2)
   ========================================================================== */
html.nyx-classic .page > .topbar,
html.nyx-classic .page > .topbar:has(> .topbar-end) {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  gap: 8px !important;
  margin: 0 !important;
  margin-inline: 0 !important;
  padding: 3px 5px !important;
  min-height: 26px !important;
  background: var(--nyx-bg) !important;
  border: 0 !important;
  border-radius: 0 !important;
}

/* Collapse empty topbar when search + online counter are merged elsewhere */
html.nyx-classic body:not(.ws-lost) .page > .topbar.nyx-topbar-merged:not(:has(.topbar-mail:not(:empty))):not(:has(#${TOPBAR_USER_ID})) {
  display: none !important;
}

html.nyx-classic .page > .topbar > #${TOPBAR_USER_ID} {
  order: 0 !important;
}

html.nyx-classic .page > .topbar > .topbar-mail {
  order: 1 !important;
  margin: 0 !important;
  padding: 0 !important;
  background: transparent !important;
  border: 0 !important;
  border-radius: 0 !important;
  text-decoration: none !important;
}

html.nyx-classic .page > .topbar:has(> #${TOPBAR_USER_ID}) > .topbar-mail:not(:empty) {
  padding-left: 8px !important;
  border-left: 1px solid var(--nyx-border) !important;
}

/* Unread mail indicator: count (top) + envelope (bottom) stacked into exact 20x25 box matching avatar */
html.nyx-classic .topbar-mail-parts {
  display: inline-grid !important;
  grid-template-columns: 20px 20px auto !important;
  grid-template-rows: 13px 12px !important;
  column-gap: 4px !important;
  row-gap: 0 !important;
  align-items: center !important;
  justify-items: center !important;
  height: 25px !important;
}

html.nyx-classic .topbar-mail-parts > .badge {
  grid-column: 1 !important;
  grid-row: 1 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 20px !important;
  height: 13px !important;
  min-width: 20px !important;
  padding: 0 !important;
  margin: 0 !important;
  border-radius: 0 !important;
  background: var(--nyx-new) !important;
  color: var(--nyx-new-text) !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 10px !important;
  font-weight: 700 !important;
  letter-spacing: -0.02em !important;
  line-height: 1 !important;
  overflow: hidden !important;
  box-sizing: border-box !important;
}

html.nyx-classic .topbar-mail-parts > .icon-entypo.icon-mail {
  grid-column: 1 !important;
  grid-row: 2 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 20px !important;
  height: 12px !important;
  min-width: 20px !important;
  min-height: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  background: var(--nyx-panel) !important;
  color: var(--nyx-text) !important;
  font-size: 10px !important;
  line-height: 1 !important;
  box-sizing: border-box !important;
}

html.nyx-classic .topbar-mail-parts > .avatar {
  grid-column: 2 !important;
  grid-row: 1 / span 2 !important;
  width: 20px !important;
  height: 25px !important;
  display: block !important;
  flex: none !important;
  object-fit: cover !important;
  border-radius: 0 !important;
  margin: 0 !important;
}

html.nyx-classic .topbar-mail-parts > .topbar-mail-nick {
  grid-column: 3 !important;
  grid-row: 1 / span 2 !important;
  justify-self: start !important;
  align-self: center !important;
  padding-left: 2px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  color: var(--nyx-text) !important;
}

html.nyx-classic .page > .topbar > .topbar-mail:hover .topbar-mail-nick {
  color: var(--nyx-link) !important;
  text-decoration: underline !important;
}

html.nyx-classic .page > .topbar > .topbar-search {
  order: 2 !important;
  margin-left: auto !important;
  flex: 0 1 240px !important;
  max-width: 260px !important;
  min-width: 140px !important;
}

html.nyx-classic .page > .topbar > .topbar-end {
  order: 3 !important;
  display: flex !important;
  align-items: center !important;
  gap: 8px !important;
  flex: none !important;
}

html.nyx-classic .page > .topbar:not(:has(> .topbar-search)) > .topbar-end {
  margin-left: auto !important;
}

html.nyx-classic .topbar-search .form-control {
  height: 22px !important;
  padding: 2px 6px !important;
  font-size: 11px !important;
  background: var(--nyx-input-bg) !important;
  border: 1px solid var(--nyx-input-border) !important;
  border-radius: 3px !important;
}

/* Single-line logged-in user icon + bold nick + thin load-time clock at left start of discussion topbar */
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
  margin: 0 !important;
  padding: 0 !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  color: var(--nyx-text) !important;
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
  color: var(--nyx-text) !important;
}

html.nyx-classic #${TOPBAR_USER_ID} .nyx-topbar-clock {
  font-weight: 300 !important;
  color: var(--nyx-text) !important;
  font-variant-numeric: tabular-nums !important;
}

html.nyx-classic .page > .tabs {
  margin: 0 5px 6px 5px !important;
  padding: 0 !important;
  height: auto !important;
  min-height: 22px !important;
  align-items: center !important;
  background: var(--nyx-menu-bg) !important;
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

html.nyx-classic #${TABS_RIGHT_ID} .topbar-friends .dropdown-toggle {
  color: var(--nyx-menu-text) !important;
  background: transparent !important;
  border-color: transparent !important;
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
  color: var(--nyx-menu-text) !important;
  border: 1px solid transparent !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  transition: none !important;
}

html.nyx-classic .tab.active a,
html.nyx-classic .tab a:hover,
html.nyx-classic .tab label:hover {
  background: var(--nyx-menu-active) !important;
  border: 1px solid var(--nyx-menu-border) !important;
  box-shadow: none !important;
  color: var(--nyx-menu-text) !important;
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
  background: var(--nyx-surface) !important;
  border: 1px solid var(--nyx-border) !important;
  border-radius: 0 !important;
}

html.nyx-classic .block-header {
  padding: 6px 8px !important;
  background: var(--nyx-block-hd-bg) !important;
  color: var(--nyx-block-hd-text) !important;
  border-bottom: 1px solid var(--nyx-border) !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  border-radius: 0 !important;
}

html.nyx-classic .block-header a {
  color: var(--nyx-block-hd-text) !important;
}

html.nyx-classic .block-header a:hover {
  color: var(--nyx-link) !important;
}

/* Toolbar / filter bar block */
html.nyx-classic .block:has(> .toolbar),
html.nyx-classic .block:has(> form > .toolbar),
html.nyx-classic .filter-bar {
  background: var(--nyx-panel) !important;
  border: 1px solid var(--nyx-border) !important;
  border-radius: 0 !important;
}

html.nyx-classic .toolbar {
  padding: 5px 8px !important;
  gap: 6px 10px !important;
  background: var(--nyx-panel) !important;
}

html.nyx-classic .toolbar-sticky {
  background: var(--nyx-panel) !important;
  border-bottom: 1px solid var(--nyx-border) !important;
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
  color: var(--nyx-btn-text) !important;
  background: linear-gradient(0deg, var(--nyx-btn-bot), var(--nyx-btn-top)) !important;
  border: 1px solid var(--nyx-btn-border) !important;
  border-radius: 3px !important;
  box-shadow: none !important;
}

html.nyx-classic .btn:hover:where(:not(:disabled):not(.disabled)) {
  background: linear-gradient(0deg, var(--nyx-btn-bot-hover), var(--nyx-btn-top-hover)) !important;
  color: var(--nyx-btn-active-text) !important;
}

html.nyx-classic .btn.active,
html.nyx-classic .btn:active,
html.nyx-classic .btn:has(> input:checked) {
  background: linear-gradient(180deg, var(--nyx-btn-bot), var(--nyx-btn-top)) !important;
  border-color: var(--nyx-btn-border) !important;
  color: var(--nyx-btn-active-text) !important;
  box-shadow: inset 1px 1px 1px 0 rgba(0, 0, 0, 0.2) !important;
}

html.nyx-classic .btn-primary {
  background: linear-gradient(0deg, var(--nyx-btn-bot), var(--nyx-btn-top)) !important;
  border-color: var(--nyx-link) !important;
  color: var(--nyx-link) !important;
}

html.nyx-classic .btn-danger {
  background: linear-gradient(0deg, var(--nyx-btn-bot), var(--nyx-btn-top)) !important;
  border-color: var(--nyx-negative) !important;
  color: var(--nyx-negative) !important;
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
  color: var(--nyx-text) !important;
  background-color: var(--nyx-input-bg) !important;
  border: 1px solid var(--nyx-input-border) !important;
  border-radius: 3px !important;
  box-shadow: inset 2px 5px 5px 1px rgba(0, 0, 0, 0.05) !important;
}

html.nyx-classic textarea.form-control {
  font-size: 12px !important;
}

html.nyx-classic .form-control:focus {
  background-color: var(--nyx-input-focus) !important;
  border-color: var(--nyx-link) !important;
  outline: none !important;
}

html.nyx-classic input[type="checkbox"],
html.nyx-classic input[type="radio"] {
  border-radius: 2px !important;
  accent-color: var(--nyx-link);
}

html.nyx-classic input[type="radio"] {
  border-radius: 50% !important;
}

/* ==========================================================================
   7. Bookmarks / History / Discussion Lists
   ========================================================================== */
html.nyx-classic .block:has(> .list),
html.nyx-classic .block:has(> form > .list) {
  border-color: transparent !important;
  background: var(--nyx-surface) !important;
}

html.nyx-classic .list-group {
  padding: 6px 8px !important;
  background: var(--nyx-panel) !important;
  color: var(--nyx-text) !important;
  border-top: 1px solid var(--nyx-border-soft) !important;
  border-bottom: 1px solid var(--nyx-border-soft) !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}

html.nyx-classic .list-item {
  min-height: 24px !important;
  padding: 2px 6px !important;
  column-gap: 6px !important;
  background: var(--nyx-surface);
}

html.nyx-classic .list-item + .list-item {
  border-top: 1px solid var(--nyx-row-divider) !important;
}

html.nyx-classic .list-item:hover {
  background: var(--nyx-hover) !important;
  background-image: none !important;
}

html.nyx-classic .list-item.friend,
html.nyx-classic .list-item.selected {
  background: var(--nyx-selected-bg) !important;
}

html.nyx-classic .list-item.friend:hover,
html.nyx-classic .list-item.selected:hover {
  background: color-mix(in srgb, var(--nyx-selected-bg) 90%, var(--nyx-text) 10%) !important;
  background-image: none !important;
}

/* Event attendees list (#attendee-list): classic border, friend highlight & entypo icons */
html.nyx-classic #attendee-list {
  border-color: var(--nyx-border) !important;
}

html.nyx-classic #attendee-list .list-item {
  min-height: 29px !important;
  padding: 2px 6px 2px 3px !important;
}

html.nyx-classic #attendee-list .list-name {
  font-size: 11px !important;
}

html.nyx-classic #attendee-list .list-meta[data-nyx-attendance] {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin-left: auto !important;
  padding-left: 6px !important;
  font-size: 0 !important;
  line-height: 1 !important;
  color: transparent !important;
}

html.nyx-classic #attendee-list .list-meta[data-nyx-attendance]::before {
  display: inline-block !important;
  min-width: 16px !important;
  text-align: center !important;
  font-family: entypo-nyx !important;
  font-size: 13px !important;
  font-weight: 400 !important;
  line-height: 1 !important;
  color: var(--nyx-link) !important;
}

html.nyx-classic #attendee-list .list-meta[data-nyx-attendance="going"]::before {
  content: "\\e811" !important;
}

html.nyx-classic #attendee-list .list-meta[data-nyx-attendance="interested"]::before {
  content: "\\e81a" !important;
  opacity: 0.55 !important;
}

html.nyx-classic .list-name {
  color: var(--nyx-link) !important;
  font-size: 12px !important;
  line-height: 1.4 !important;
}

/* Inline counts right next to discussion title ("5 NOVÝCH | 🔗") */
html.nyx-classic .list-inline-meta .list-item :is(.counts, .list-meta),
html.nyx-classic .list-item > .counts {
  margin-left: 0 !important;
  padding-left: 2px !important;
  border-left: 0 !important;
  gap: 5px !important;
  font-size: 11px !important;
}

html.nyx-classic .counts .count-new {
  color: var(--nyx-new) !important;
  font-weight: 400 !important;
  text-transform: uppercase !important;
  letter-spacing: 0 !important;
}

html.nyx-classic .counts .count-links,
html.nyx-classic .counts .count-images {
  color: var(--nyx-link) !important;
}

html.nyx-classic .counts .count-links .icon-entypo,
html.nyx-classic .counts .count-images .icon-entypo {
  color: var(--nyx-link) !important;
}

html.nyx-classic .counts .count-links::before,
html.nyx-classic .counts .count-images::before,
html.nyx-classic .counts .count-replies::before {
  content: "| ";
  color: var(--nyx-sep);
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
  background: var(--nyx-panel) !important;
  border: 1px solid var(--nyx-border) !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  cursor: pointer !important;
  box-sizing: border-box !important;
}

html.nyx-classic #new-posts:hover:where(:not(:disabled)) {
  background: var(--nyx-panel-hover) !important;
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
  background: var(--nyx-new) !important;
  color: var(--nyx-new-text) !important;
  border-radius: 0 !important;
  border-right: 1px solid var(--nyx-border-soft) !important;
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
   9. Classic Posts (.post → old .w / .wi / .wh / .wc)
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
  background: var(--nyx-surface) !important;
  border: 1px solid var(--nyx-border) !important;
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
    border-top: 1px solid var(--nyx-border) !important;
  }
}

@media (max-width: 639.98px) {
  html.nyx-classic .post + .post {
    border-top: 1px solid var(--nyx-border) !important;
  }
}

html.nyx-classic .post-avatar {
  grid-row: span 2 !important;
  background: var(--nyx-panel) !important;
  border-right: 1px solid var(--nyx-border-soft) !important;
  padding: 0 !important;
}

html.nyx-classic .post-avatar .avatar {
  width: 40px !important;
  height: 50px !important;
  display: block;
}

/* Uniform 12px Verdana header: author (link bold), time (text bold), activity (400), +X & replies (link bold) */
html.nyx-classic .post-header {
  background: var(--nyx-panel) !important;
  padding: 1px 5px !important;
  min-height: 20px !important;
  line-height: 20px !important;
  column-gap: 6px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
}

html.nyx-classic .post-author {
  color: var(--nyx-link) !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-weight: 700 !important;
  font-size: 12px !important;
}

html.nyx-classic .post-time,
html.nyx-classic .post-time > a {
  color: var(--nyx-text) !important;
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
  color: var(--nyx-new) !important;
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
  color: var(--nyx-muted) !important;
  line-height: 20px !important;
  height: auto !important;
}

html.nyx-classic .post-presence > .activity > .activity-text {
  padding-right: 0 !important;
}

html.nyx-classic .post-presence > .activity > .status-dot {
  margin-top: 6px !important;
}

/* Right-side post header actions: +X rating, "X odpovědí", icons – all 12px Verdana bold link color */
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
  color: var(--nyx-link) !important;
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
  color: var(--nyx-link) !important;
  background: transparent !important;
  border-radius: 0 !important;
  padding: 0 3px !important;
  height: 20px !important;
  line-height: 20px !important;
}

html.nyx-classic .post-actions > .rating:hover,
html.nyx-classic .post-actions > .replies:hover {
  color: var(--nyx-link) !important;
  text-decoration: underline !important;
}

/* Rating list (thumbs-up bar inside post body) */
html.nyx-classic .rating-list {
  background: var(--nyx-panel) !important;
  border-radius: 0 !important;
  border-bottom: 1px solid var(--nyx-row-divider) !important;
  padding: 4px 6px !important;
  margin: -5px -6px 5px -6px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
}

html.nyx-classic .post-body {
  padding: 5px 6px !important;
  background: var(--nyx-surface) !important;
  color: var(--nyx-text) !important;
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
  color: var(--nyx-text) !important;
}

/* Regular content links inside prose (low specificity via :where so wrappers & mentions always win) */
html.nyx-classic .prose a:where(:not(.r):not(.rm):not([data-post-link])) {
  color: var(--nyx-link-prose) !important;
}

html.nyx-classic .prose a:where(:not(.r):not(.rm):not([data-post-link])):hover {
  text-decoration: underline;
}

/* Clickable post wrappers in /last, friends & notifications render as normal post text */
html.nyx-classic .post-titled .prose > a,
html.nyx-classic .post-friend .prose > a,
html.nyx-classic .toast-post .post-body > .prose > a,
html.nyx-classic .prose a[data-post-link] {
  color: var(--nyx-text) !important;
  font-weight: 400 !important;
  text-decoration: none !important;
}

html.nyx-classic .post-titled .prose > a:hover,
html.nyx-classic .post-friend .prose > a:hover,
html.nyx-classic .toast-post .post-body > .prose > a:hover,
html.nyx-classic .prose a[data-post-link]:hover {
  color: var(--nyx-text) !important;
  text-decoration: none !important;
}

html.nyx-classic .post-title {
  color: var(--nyx-link) !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
  margin-bottom: 3px !important;
}

/* Reply mentions (e.g. QWWERTY:) match old Nyx: bold link color */
html.nyx-classic .prose a.r,
html.nyx-classic .prose a.rm {
  color: var(--nyx-link) !important;
  font-weight: 700 !important;
  text-decoration: none !important;
}

html.nyx-classic .prose a.r:hover,
html.nyx-classic .prose a.rm:hover {
  color: var(--nyx-link) !important;
  text-decoration: underline !important;
}

html.nyx-classic .prose blockquote {
  border-left: 5px solid var(--nyx-border) !important;
  padding-left: 7px !important;
  margin-left: 5px !important;
  color: var(--nyx-text) !important;
}

/* Classic Post Heat Header Backgrounds (.wr1..wr5) */
html.nyx-classic .post.heat-1 .post-header { background: var(--nyx-heat-1) !important; }
html.nyx-classic .post.heat-2 .post-header { background: var(--nyx-heat-2) !important; }
html.nyx-classic .post.heat-3 .post-header { background: var(--nyx-heat-3) !important; }
html.nyx-classic .post.heat-4 .post-header { background: var(--nyx-heat-4) !important; }
html.nyx-classic .post.heat-5 .post-header { background: var(--nyx-heat-5) !important; }

html.nyx-classic .post.selected .post-header { background: var(--nyx-selected-hd) !important; }
html.nyx-classic .post.selected,
html.nyx-classic .post.selected .post-body { background: var(--nyx-selected-bg) !important; outline: none !important; }

html.nyx-classic .post.reminder .post-header,
html.nyx-classic .post.preview .post-header { background: var(--nyx-reminder-hd) !important; }
html.nyx-classic .post.reminder .post-body,
html.nyx-classic .post.preview .post-body { background: var(--nyx-reminder-bg) !important; }

html.nyx-classic .post.replied .post-header { background: var(--nyx-replied-hd) !important; }
html.nyx-classic .post.replied .post-body { background: var(--nyx-replied-bg) !important; }

html.nyx-classic .post.rated-positive .up,
html.nyx-classic .post.rated-negative .down {
  background: transparent !important;
  box-shadow: none !important;
  color: var(--nyx-new) !important;
}

/* ==========================================================================
   10. Classic Bottom-Right Notifications (collapsed & expanded popup)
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
  background: var(--nyx-surface) !important;
  border-top: 1px solid var(--nyx-border) !important;
  border-left: 1px solid var(--nyx-border) !important;
  border-radius: 0 !important;
  color: var(--nyx-link) !important;
  text-decoration: none !important;
}

html.nyx-classic .topbar-notifications:hover {
  background: var(--nyx-panel) !important;
}

html.nyx-classic .topbar-notifications .icon-entypo {
  color: var(--nyx-link) !important;
  font-size: 14px !important;
}

html.nyx-classic .topbar-notifications .badge {
  position: absolute !important;
  top: -8px !important;
  right: 16px !important;
  min-width: 15px !important;
  height: auto !important;
  padding: 2px 4px !important;
  background: var(--nyx-notif-badge-bg) !important;
  color: var(--nyx-notif-badge-text) !important;
  border-radius: 12px !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 10px !important;
  font-weight: 700 !important;
  line-height: 1.1 !important;
  text-align: center !important;
}

/* Expanded notification popup right above the bottom-right icon */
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
  background: var(--nyx-surface) !important;
  border: 1px solid var(--nyx-border) !important;
  border-radius: 0 !important;
  box-shadow: 2px 2px 15px rgba(0, 0, 0, 0.35) !important;
  color: var(--nyx-text) !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
}

html.nyx-classic .toast-post .notification {
  padding: 0 !important;
}

.nyx-toast-club {
  display: none;
}

html.nyx-classic .toast-post .post {
  display: grid !important;
  grid-template-columns: auto minmax(0, 1fr) !important;
  grid-template-rows: auto auto !important;
  align-items: stretch !important;
  min-height: 0 !important;
  border: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
  background: var(--nyx-surface) !important;
}

html.nyx-classic .toast-post .post > .post-avatar {
  grid-column: 1 !important;
  grid-row: 1 !important;
  display: flex !important;
  align-items: center !important;
  padding: 2px 0 2px 5px !important;
  background: var(--nyx-panel) !important;
  border-right: 0 !important;
}

html.nyx-classic .toast-post .post > .post-avatar .avatar {
  width: 16px !important;
  height: 20px !important;
  display: block !important;
  flex: none !important;
  object-fit: cover !important;
  border-radius: 0 !important;
}

html.nyx-classic .toast-post .post > .post-header {
  grid-column: 2 !important;
  grid-row: 1 !important;
  display: flex !important;
  flex-wrap: nowrap !important;
  align-items: center !important;
  column-gap: 5px !important;
  min-width: 0 !important;
  min-height: 24px !important;
  padding: 2px 5px !important;
  line-height: 20px !important;
  overflow: hidden !important;
}

html.nyx-classic .toast-post .post > .post-header > .post-check {
  display: none !important;
}

html.nyx-classic .toast-post .post > .post-header > .post-author,
html.nyx-classic .toast-post .post > .post-header > .post-time {
  flex: none !important;
  white-space: nowrap !important;
}

html.nyx-classic .toast-post .post > .post-header > .nyx-toast-club {
  display: inline-block !important;
  flex: 1 1 auto !important;
  min-width: 0 !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 11px !important;
  font-weight: 400 !important;
  color: var(--nyx-muted) !important;
  text-decoration: none !important;
}

html.nyx-classic .toast-post .post > .post-header > .nyx-toast-club:empty {
  display: none !important;
}

html.nyx-classic .toast-post .post > .post-header > .nyx-toast-club:hover {
  color: var(--nyx-link) !important;
  text-decoration: underline !important;
}

html.nyx-classic .toast-post .post > .post-header > .post-actions {
  flex: none !important;
  margin-left: auto !important;
}

html.nyx-classic .toast-post .post-titled .post-avatar,
html.nyx-classic .toast-post .post-titled .post-header {
  display: none !important;
}

html.nyx-classic .toast-post .post-body {
  grid-column: 1 / -1 !important;
  grid-row: 2 !important;
  padding: 5px 6px !important;
  background: transparent !important;
  --toast-post-max: 12em;
}

html.nyx-classic .toast-post .post-body > .prose::after {
  background: linear-gradient(transparent, var(--nyx-surface)) !important;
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
  border-top: 1px solid var(--nyx-border-soft) !important;
  border-radius: 0 !important;
  color: var(--nyx-link) !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  line-height: 1.4 !important;
  text-decoration: none !important;
}

html.nyx-classic .toast-post .notification-replies .notification-group > a.reply:hover {
  background: var(--nyx-hover) !important;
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
  color: var(--nyx-link) !important;
  font-size: 12px !important;
  font-weight: 400 !important;
}

html.nyx-classic .toast-post .notification-thumbs {
  border-top: 1px solid var(--nyx-border-soft) !important;
  padding-top: 4px !important;
}

html.nyx-classic .toast-post .notification-thumbs > .icon-pill {
  position: static !important;
  background: transparent !important;
  color: var(--nyx-link) !important;
  padding: 0 !important;
  margin-right: 4px !important;
}

/* ==========================================================================
   11. Dropdowns, Modals, Chat, Tables & Frontpage Tiles
   ========================================================================== */
html.nyx-classic .dropdown-menu,
html.nyx-classic dialog.modal {
  background: var(--nyx-surface) !important;
  border: 1px solid var(--nyx-border) !important;
  border-radius: 0 !important;
}

html.nyx-classic .chat-window {
  background: var(--nyx-surface) !important;
  border: 1px solid var(--nyx-border) !important;
  border-radius: 0 !important;
  box-shadow: 2px 2px 15px rgba(0, 0, 0, 0.35) !important;
}

html.nyx-classic .chat-header {
  background: var(--nyx-panel) !important;
  padding: 4px 6px !important;
  margin: -5px -5px 4px -5px !important;
  border-bottom: 1px solid var(--nyx-border) !important;
}

html.nyx-classic .chat-message {
  border-radius: 0 !important;
}

html.nyx-classic .topics-tile,
html.nyx-classic .card,
html.nyx-classic .front-band {
  background: var(--nyx-surface) !important;
  border: 1px solid var(--nyx-border) !important;
  border-radius: 0 !important;
}

html.nyx-classic .topics-tile:hover {
  border-color: var(--nyx-link) !important;
}

html.nyx-classic .badge {
  border-radius: 2px !important;
}

html.nyx-classic .badge-new {
  background: var(--nyx-new) !important;
  color: var(--nyx-new-text) !important;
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
  background: var(--nyx-panel) !important;
  color: var(--nyx-link) !important;
  border: 1px solid var(--nyx-link) !important;
  border-radius: 0 !important;
  box-shadow: 2px 2px 12px rgba(0, 0, 0, 0.4) !important;
  font-family: Verdana, Arial, sans-serif !important;
  font-size: 12px !important;
  font-weight: 700 !important;
}

html.nyx-classic #${JUMP_UNREAD_ID}:hover {
  background: var(--nyx-panel-hover) !important;
  color: var(--nyx-link) !important;
}

html.nyx-classic #${JUMP_UNREAD_ID} .nyx-jump-count {
  background: var(--nyx-new) !important;
  color: var(--nyx-new-text) !important;
  border-radius: 0 !important;
  padding: 1px 4px !important;
  font-size: 11px !important;
}

/* ==========================================================================
   13. Palette Selector Dropdown inside Usermenu (works in New & Classic)
   ========================================================================== */
#${PALETTE_MENU_ID} {
  position: relative;
}

#${PALETTE_MENU_ID} > .nyx-palette-trigger {
  justify-content: flex-start;
}

#${PALETTE_MENU_ID} .nyx-palette-current {
  margin-left: auto;
  font-size: 11px;
  color: var(--color-text-muted);
  opacity: 0.9;
}

#${PALETTE_MENU_ID} .nyx-palette-caret {
  margin-left: 4px;
  font-size: 10px;
  color: var(--color-icon-muted);
  transition: transform 120ms ease;
}

#${PALETTE_MENU_ID}.is-open .nyx-palette-caret {
  transform: rotate(90deg);
}

#${PALETTE_MENU_ID} .nyx-palette-list {
  display: none;
  margin: 2px 6px 4px 6px;
  padding: 4px 0;
  max-height: 280px;
  overflow-y: auto;
  background: var(--color-panel-soft, rgba(128, 128, 128, 0.08));
  border: 1px solid var(--color-border);
  border-radius: var(--r-sm, 4px);
}

#${PALETTE_MENU_ID}.is-open .nyx-palette-list {
  display: block;
}

.nyx-palette-list .nyx-palette-group {
  padding: 4px 10px 2px 10px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.nyx-palette-list .nyx-palette-group + .nyx-palette-opt {
  margin-top: 1px;
}

.nyx-palette-list .nyx-palette-opt {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  box-sizing: border-box;
  padding: 4px 10px;
  background: transparent;
  border: 0;
  color: var(--color-text);
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}

.nyx-palette-list .nyx-palette-opt:hover {
  background: var(--color-hover, rgba(255, 255, 255, 0.08));
}

.nyx-palette-list .nyx-palette-opt.is-active {
  font-weight: 700;
  color: var(--color-link);
}

.nyx-palette-list .nyx-palette-check {
  width: 12px;
  flex: none;
  text-align: center;
  font-size: 11px;
}

.nyx-palette-list .nyx-palette-swatches {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-left: auto;
  flex: none;
}

.nyx-palette-list .nyx-palette-swatch {
  width: 10px;
  height: 10px;
  border: 1px solid rgba(128, 128, 128, 0.45);
  box-sizing: border-box;
}

/* Custom palette row: pencil button immediately before clickable swatches */
.nyx-palette-list .nyx-palette-custom-row {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 0 10px 0 0;
}

.nyx-palette-list .nyx-palette-custom-row .nyx-palette-custom-select {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 4px 4px 10px;
  background: transparent;
  border: 0;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.nyx-palette-list .nyx-palette-edit-trigger {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  padding: 3px 2px 3px 5px;
  background: transparent;
  border: 0;
  color: var(--color-icon-muted);
  cursor: pointer;
}

.nyx-palette-list .nyx-palette-edit-trigger:hover {
  color: var(--color-link);
}

.nyx-palette-list .nyx-palette-edit-trigger .icon-entypo {
  font-size: 11px;
  line-height: 1;
}

.nyx-palette-list .nyx-palette-edit-trigger .nyx-palette-swatches {
  margin-left: 0;
}

/* Menu vlevo toggle row in usermenu */
#${MENU_POS_BTN_ID} .nyx-menu-pos-state {
  margin-left: auto;
  padding: 1px 5px;
  font-size: 10px;
  font-weight: 700;
  border: 1px solid var(--color-border);
  border-radius: 2px;
  color: var(--color-text-muted);
}

#${MENU_POS_BTN_ID}[aria-checked="true"] .nyx-menu-pos-state {
  color: var(--color-link);
  border-color: var(--color-link);
}

#${TOGGLE_GUEST_ID} .nyx-palette-list > #${MENU_POS_BTN_ID} {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  box-sizing: border-box;
  margin-top: 4px;
  padding: 6px 10px 4px 10px;
  background: transparent;
  border: 0;
  border-top: 1px solid var(--color-border);
  color: var(--color-text);
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}

#${TOGGLE_GUEST_ID} .nyx-palette-list > #${MENU_POS_BTN_ID}:hover {
  background: var(--color-hover, rgba(255, 255, 255, 0.08));
}

/* Guest fallback palette dropdown in menubar */
#${TOGGLE_GUEST_ID} {
  position: relative;
}

#${TOGGLE_GUEST_ID} .nyx-palette-list {
  display: none;
  position: fixed;
  top: 38px;
  right: 8px;
  width: 225px;
  z-index: 1005;
  padding: 4px 0;
  max-height: 320px;
  overflow-y: auto;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-pop);
}

#${TOGGLE_GUEST_ID}.is-open .nyx-palette-list {
  display: block;
}

html.nyx-classic #${TOGGLE_GUEST_ID} .nyx-palette-list {
  top: auto;
  right: auto;
  left: var(--classic-sidebar-w);
  bottom: 6px;
}

html.nyx-classic.${MENU_TOP_CLASS} #${TOGGLE_GUEST_ID} .nyx-palette-list {
  top: 28px;
  right: 6px;
  left: auto;
  bottom: auto;
}

/* ==========================================================================
   14. Custom Palette Editor Dialog
   ========================================================================== */
#${CUSTOM_DIALOG_ID} {
  padding: 0;
  width: 540px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 24px);
  background: var(--color-surface, #151515);
  color: var(--color-text, #cccccc);
  border: 1px solid var(--color-border, #333333);
  border-radius: var(--r-lg, 0px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.55);
  font-family: var(--font-sans, Verdana, Arial, sans-serif);
  font-size: 12px;
}

#${CUSTOM_DIALOG_ID}::backdrop {
  background: rgba(0, 0, 0, 0.45);
}

#${CUSTOM_DIALOG_ID} .nyx-cd-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  background: var(--color-panel, #232526);
  border-bottom: 1px solid var(--color-border, #333333);
  font-weight: 700;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-close {
  background: transparent;
  border: 0;
  color: var(--color-text-muted, #999999);
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  padding: 0 4px;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-close:hover {
  color: var(--color-text, #ffffff);
}

#${CUSTOM_DIALOG_ID} .nyx-cd-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--color-border-soft, #222222);
  font-size: 11px;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-toolbar label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
  white-space: nowrap;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-toolbar label > span {
  flex: none;
  white-space: nowrap;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-toolbar select.form-control {
  width: auto !important;
  flex: none;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 14px;
  padding: 10px 12px;
  max-height: 55vh;
  overflow-y: auto;
}

@media (max-width: 520px) {
  #${CUSTOM_DIALOG_ID} .nyx-cd-grid {
    grid-template-columns: 1fr;
  }
}

#${CUSTOM_DIALOG_ID} .nyx-cd-field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-field-label {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 11px;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-inputs {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
}

#${CUSTOM_DIALOG_ID} input[type="color"] {
  width: 24px;
  height: 22px;
  padding: 1px;
  border: 1px solid var(--color-border);
  background: transparent;
  cursor: pointer;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-hex {
  width: 68px;
  height: 22px;
  padding: 1px 4px;
  font-family: var(--font-mono, monospace);
  font-size: 11px;
  box-sizing: border-box;
}

#${CUSTOM_DIALOG_ID} .nyx-cd-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 8px 12px;
  background: var(--color-panel, #232526);
  border-top: 1px solid var(--color-border, #333333);
}
`;

  let pendingLoadAction = null; // { mode: 'scroll-unread' } | { mode: 'preserve', scrollY: number }
  let pendingLoadTimer = null;
  let firstPostVisible = true;
  let firstPostObserver = null;
  let observedFirstPost = null;

  function isPresetPalette(id) {
    return !!id && Object.prototype.hasOwnProperty.call(PALETTES, id);
  }

  function isValidPalette(id) {
    return id === 'off' || id === 'custom' || isPresetPalette(id);
  }

  function getSavedCustomCore() {
    try {
      const raw = localStorage.getItem(CUSTOM_PALETTE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return extractCoreColors(parsed);
    } catch {
      return null;
    }
  }

  function saveCustomCore(core) {
    const clean = extractCoreColors(core);
    try {
      localStorage.setItem(CUSTOM_PALETTE_KEY, JSON.stringify(clean));
    } catch {
      // ignore storage errors
    }
    return clean;
  }

  function getActivePalette() {
    try {
      const saved = localStorage.getItem(PALETTE_KEY);
      if (saved === 'off') return 'off';
      if (saved === 'custom') return 'custom';
      if (isPresetPalette(saved)) return saved;
      // Backward compatibility with v1.0–v1.4 nyx_classic_mode
      return localStorage.getItem(STORAGE_KEY) === '1' ? 'dark' : 'off';
    } catch {
      return 'off';
    }
  }

  function getLastPalette() {
    try {
      const last = localStorage.getItem(LAST_PALETTE_KEY);
      if (last === 'custom' || isPresetPalette(last)) return last;
    } catch {
      // ignore
    }
    return 'dark';
  }

  function getMenuLeft() {
    try {
      const val = localStorage.getItem(MENU_LEFT_KEY);
      return val === null ? true : val !== '0';
    } catch {
      return true;
    }
  }

  function setMenuLeft(isLeft) {
    try {
      localStorage.setItem(MENU_LEFT_KEY, isLeft ? '1' : '0');
    } catch {
      // ignore
    }
    applyMenuPosition(isLeft);
  }

  function getSourcePaletteForCustom() {
    const active = getActivePalette();
    if (isPresetPalette(active)) return PALETTES[active];
    const last = getLastPalette();
    if (isPresetPalette(last)) return PALETTES[last];
    return PALETTES.dark;
  }

  function getCustomPalette(overrideCore) {
    const core = overrideCore || getSavedCustomCore() || extractCoreColors(getSourcePaletteForCustom());
    return deriveFullPalette(core);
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

  function syncCustomPaletteStyle(overrideCore) {
    let style = document.getElementById(CUSTOM_STYLE_ID);
    const palette = getCustomPalette(overrideCore);
    const css = formatPaletteRule('html.nyx-classic[data-nyx-palette="custom"]', palette);
    if (!style) {
      style = document.createElement('style');
      style.id = CUSTOM_STYLE_ID;
      const base = ensureStyleElement();
      if (base && base.parentNode) {
        base.insertAdjacentElement('afterend', style);
      } else {
        (document.head || document.documentElement).appendChild(style);
      }
    }
    if (style.textContent !== css) {
      style.textContent = css;
    }
    return palette;
  }

  function setActivePalette(paletteId) {
    const valid = isValidPalette(paletteId) ? paletteId : 'off';
    try {
      localStorage.setItem(PALETTE_KEY, valid);
      localStorage.setItem(STORAGE_KEY, valid === 'off' ? '0' : '1');
      if (valid !== 'off') {
        localStorage.setItem(LAST_PALETTE_KEY, valid);
      }
    } catch {
      // ignore storage errors
    }
    applyPalette(valid);
  }

  function updateCustomSwatchesUI(overrideCore) {
    const p = getCustomPalette(overrideCore);
    document.querySelectorAll('.nyx-palette-custom-row .nyx-palette-swatches').forEach((wrap) => {
      const swatches = wrap.querySelectorAll('.nyx-palette-swatch');
      const colors = [p.bg, p.menuBg, p.link];
      swatches.forEach((el, idx) => {
        if (colors[idx]) el.style.background = colors[idx];
      });
    });
  }

  function updateMenuPositionUI(isLeft) {
    const btn = document.getElementById(MENU_POS_BTN_ID);
    if (!btn) return;
    btn.setAttribute('aria-checked', String(isLeft));
    const state = btn.querySelector('.nyx-menu-pos-state');
    if (state) state.textContent = isLeft ? 'ZAP' : 'VYP';
  }

  function updatePaletteMenuUI(paletteId) {
    const isClassic = paletteId !== 'off';
    const labelText =
      paletteId === 'custom'
        ? 'Custom'
        : isPresetPalette(paletteId)
          ? PALETTES[paletteId].label
          : null;

    const trigger = document.getElementById(TOGGLE_BTN_ID);
    if (trigger) {
      const label = trigger.querySelector('.nyx-toggle-label');
      const current = trigger.querySelector('.nyx-palette-current');
      if (label) label.textContent = 'classic styl';
      if (current) current.textContent = labelText || 'vypnuto';
      trigger.title = 'Vybrat klasické téma / přepnout na nový Nyx (Alt+Shift+N)';
    }

    const guestBtn = document.querySelector(`#${TOGGLE_GUEST_ID} > button`);
    if (guestBtn) {
      const b = guestBtn.querySelector('b');
      if (b) b.textContent = labelText ? labelText.toLowerCase() : 'classic';
    }

    document.querySelectorAll('.nyx-palette-opt').forEach((opt) => {
      const active = opt.dataset.palette === paletteId;
      opt.classList.toggle('is-active', active);
      opt.setAttribute('aria-checked', String(active));
      const check = opt.querySelector('.nyx-palette-check');
      if (check) check.textContent = active ? '✓' : '';
    });

    updateCustomSwatchesUI();
    updateMenuPositionUI(getMenuLeft());
    void isClassic;
  }

  // Ensure full username fits on 1 line in the vertical left sidebar (shrinks font if needed)
  function fitAccountUsername() {
    const toggle = document.querySelector('body > .menubar .menubar-account > .dropdown-toggle');
    if (!toggle) return;
    const label = toggle.querySelector('.btn-label');
    if (!label) return;

    label.style.fontSize = '';
    toggle.style.gap = '';

    if (!document.documentElement.classList.contains(ROOT_CLASS)) return;
    if (document.documentElement.classList.contains(MENU_TOP_CLASS)) return;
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

  function applyMenuPosition(isLeft) {
    const enabled = document.documentElement.classList.contains(ROOT_CLASS);
    document.documentElement.classList.toggle(MENU_TOP_CLASS, enabled && !isLeft);
    updateMenuPositionUI(isLeft);
    if (document.body) {
      requestAnimationFrame(() => {
        fitAccountUsername();
        syncTopbarLayout();
        syncSidebarNewPosts();
      });
    }
  }

  function applyPalette(paletteId) {
    ensureStyleElement();
    if (paletteId === 'custom' || getSavedCustomCore()) {
      syncCustomPaletteStyle();
    }
    const enabled = paletteId !== 'off' && isValidPalette(paletteId);
    document.documentElement.classList.toggle(ROOT_CLASS, enabled);
    document.documentElement.classList.toggle(MENU_TOP_CLASS, enabled && !getMenuLeft());
    if (enabled) {
      document.documentElement.dataset.nyxPalette = paletteId;
    } else {
      delete document.documentElement.dataset.nyxPalette;
    }
    updatePaletteMenuUI(enabled ? paletteId : 'off');
    if (document.body) {
      requestAnimationFrame(() => {
        fitAccountUsername();
        syncTopbarLayout();
        syncSidebarNewPosts();
      });
    }
  }

  function closeAccountDropdown() {
    const accountDropdown = document.querySelector('body > .menubar .menubar-account.shown');
    if (accountDropdown) {
      accountDropdown.classList.remove('shown');
      const toggle = accountDropdown.querySelector('.dropdown-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
    const menu = document.getElementById(PALETTE_MENU_ID) || document.getElementById(TOGGLE_GUEST_ID);
    if (menu) {
      menu.classList.remove('is-open');
      const trig = menu.querySelector('[aria-expanded]');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    }
  }

  function toggleClassicShortcut() {
    const current = getActivePalette();
    closeAccountDropdown();
    setActivePalette(current === 'off' ? getLastPalette() : 'off');
  }

  function selectCustomPalette() {
    const existing = getSavedCustomCore();
    if (!existing) {
      // First time switching to custom: copy colors from previous palette and open editor dialog
      const initialCore = extractCoreColors(getSourcePaletteForCustom());
      closeAccountDropdown();
      openCustomPaletteDialog(initialCore, true);
      return;
    }
    closeAccountDropdown();
    setActivePalette('custom');
  }

  function openCustomPaletteDialog(seedCore, isFirstSetup = false) {
    const existingDialog = document.getElementById(CUSTOM_DIALOG_ID);
    if (existingDialog) existingDialog.remove();

    const prevPaletteId = getActivePalette();
    const prevSavedCustom = getSavedCustomCore();
    let draft = extractCoreColors(
      seedCore || prevSavedCustom || getSourcePaletteForCustom()
    );

    // Live-preview custom palette while editing
    syncCustomPaletteStyle(draft);
    document.documentElement.classList.add(ROOT_CLASS);
    document.documentElement.classList.toggle(MENU_TOP_CLASS, !getMenuLeft());
    document.documentElement.dataset.nyxPalette = 'custom';
    updateCustomSwatchesUI(draft);

    const dialog = document.createElement('dialog');
    dialog.id = CUSTOM_DIALOG_ID;

    const presetOptions = PALETTE_ORDER.map(
      (id) => `<option value="${id}">${PALETTES[id].label}</option>`
    ).join('');

    const fieldsHtml = CUSTOM_FIELDS.map(
      ({ key, label }) => `
        <div class="nyx-cd-field">
          <span class="nyx-cd-field-label" title="${label}">${label}</span>
          <span class="nyx-cd-inputs">
            <input type="color" data-field="${key}" value="${draft[key]}" aria-label="${label}" />
            <input type="text" class="form-control nyx-cd-hex" data-hex="${key}" value="${draft[key]}" maxlength="7" spellcheck="false" />
          </span>
        </div>`
    ).join('');

    dialog.innerHTML = `
      <div class="nyx-cd-head">
        <span>Vlastní barvy (Custom paleta)</span>
        <button type="button" class="nyx-cd-close" aria-label="Zavřít">&times;</button>
      </div>
      <div class="nyx-cd-toolbar">
        <label>
          <span>Režim:</span>
          <select class="form-control" data-scheme>
            <option value="dark"${draft.scheme === 'dark' ? ' selected' : ''}>Tmavý</option>
            <option value="light"${draft.scheme === 'light' ? ' selected' : ''}>Světlý</option>
          </select>
        </label>
        <label>
          <span>Zkopírovat z:</span>
          <select class="form-control" data-copy-preset>
            <option value="">— vybrat paletu —</option>
            ${presetOptions}
          </select>
        </label>
      </div>
      <div class="nyx-cd-grid">${fieldsHtml}</div>
      <div class="nyx-cd-foot">
        <button type="button" class="btn" data-cancel>Zrušit</button>
        <button type="button" class="btn btn-primary" data-save>Uložit</button>
      </div>
    `;

    let saved = false;

    const applyLiveDraft = () => {
      syncCustomPaletteStyle(draft);
      updateCustomSwatchesUI(draft);
    };

    const syncInputsFromDraft = () => {
      const schemeSel = dialog.querySelector('[data-scheme]');
      if (schemeSel) schemeSel.value = draft.scheme;
      CUSTOM_FIELDS.forEach(({ key }) => {
        const picker = dialog.querySelector(`input[data-field="${key}"]`);
        const hex = dialog.querySelector(`input[data-hex="${key}"]`);
        if (picker) picker.value = draft[key];
        if (hex) hex.value = draft[key];
      });
    };

    const revertAndClose = () => {
      if (!saved) {
        if (prevSavedCustom) {
          syncCustomPaletteStyle(prevSavedCustom);
        } else {
          const st = document.getElementById(CUSTOM_STYLE_ID);
          if (st) st.remove();
        }
        applyPalette(prevPaletteId);
      }
      if (dialog.open) dialog.close();
      dialog.remove();
    };

    dialog.addEventListener('input', (e) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      if (t.matches('input[data-field]')) {
        const key = t.dataset.field;
        const val = normalizeHex(t.value, draft[key]);
        draft[key] = val;
        const hexInput = dialog.querySelector(`input[data-hex="${key}"]`);
        if (hexInput && hexInput.value.toLowerCase() !== val) hexInput.value = val;
        applyLiveDraft();
      } else if (t.matches('input[data-hex]')) {
        const key = t.dataset.hex;
        const cleaned = normalizeHex(t.value, null);
        if (cleaned) {
          draft[key] = cleaned;
          const picker = dialog.querySelector(`input[data-field="${key}"]`);
          if (picker) picker.value = cleaned;
          applyLiveDraft();
        }
      }
    });

    dialog.addEventListener('change', (e) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      if (t.matches('[data-scheme]')) {
        draft.scheme = t.value === 'light' ? 'light' : 'dark';
        applyLiveDraft();
      } else if (t.matches('[data-copy-preset]')) {
        const presetId = t.value;
        if (isPresetPalette(presetId)) {
          draft = extractCoreColors(PALETTES[presetId]);
          syncInputsFromDraft();
          applyLiveDraft();
        }
        t.value = '';
      }
    });

    dialog.querySelector('.nyx-cd-close').addEventListener('click', revertAndClose);
    dialog.querySelector('[data-cancel]').addEventListener('click', revertAndClose);
    dialog.querySelector('[data-save]').addEventListener('click', () => {
      saved = true;
      saveCustomCore(draft);
      syncCustomPaletteStyle(draft);
      setActivePalette('custom');
      if (dialog.open) dialog.close();
      dialog.remove();
    });

    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      revertAndClose();
    });

    // Clicking backdrop closes & reverts
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) revertAndClose();
    });

    document.body.appendChild(dialog);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    void isFirstSetup;
  }

  function buildPaletteListElement() {
    const list = document.createElement('div');
    list.className = 'nyx-palette-list';
    list.setAttribute('role', 'menu');

    const makeOption = (id, label, swatches) => {
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'nyx-palette-opt';
      opt.dataset.palette = id;
      opt.setAttribute('role', 'menuitemradio');

      const swHtml = swatches
        ? `<span class="nyx-palette-swatches">${swatches
            .map((c) => `<span class="nyx-palette-swatch" style="background:${c}"></span>`)
            .join('')}</span>`
        : '';

      opt.innerHTML =
        `<span class="nyx-palette-check" aria-hidden="true"></span>` +
        `<span>${label}</span>` +
        swHtml;

      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAccountDropdown();
        setActivePalette(id);
      });
      return opt;
    };

    const makeCustomOption = () => {
      const row = document.createElement('div');
      row.className = 'nyx-palette-opt nyx-palette-custom-row';
      row.dataset.palette = 'custom';
      row.setAttribute('role', 'menuitemradio');

      const selectBtn = document.createElement('button');
      selectBtn.type = 'button';
      selectBtn.className = 'nyx-palette-custom-select';
      selectBtn.innerHTML =
        '<span class="nyx-palette-check" aria-hidden="true"></span>' +
        '<span>Custom</span>';
      selectBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectCustomPalette();
      });

      const p = getCustomPalette();
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'nyx-palette-edit-trigger';
      editBtn.title = 'Upravit vlastní barvy';
      editBtn.innerHTML =
        '<span class="icon-entypo icon-pencil" aria-hidden="true"></span>' +
        `<span class="nyx-palette-swatches">` +
        `<span class="nyx-palette-swatch" style="background:${p.bg}"></span>` +
        `<span class="nyx-palette-swatch" style="background:${p.menuBg}"></span>` +
        `<span class="nyx-palette-swatch" style="background:${p.link}"></span>` +
        `</span>`;
      editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAccountDropdown();
        openCustomPaletteDialog(getSavedCustomCore() || extractCoreColors(getSourcePaletteForCustom()));
      });

      row.appendChild(selectBtn);
      row.appendChild(editBtn);
      return row;
    };

    const makeGroup = (title) => {
      const g = document.createElement('div');
      g.className = 'nyx-palette-group';
      g.textContent = title;
      return g;
    };

    // 1. Native New Nyx (Classic OFF)
    list.appendChild(makeOption('off', 'Nový Nyx (vypnuto)', null));

    // 2. Classic Nyx palettes
    list.appendChild(makeGroup('Klasické palety'));
    PALETTE_ORDER.filter((id) => PALETTES[id].group === 'classic').forEach((id) => {
      const p = PALETTES[id];
      list.appendChild(makeOption(id, p.label, [p.bg, p.menuBg, p.link]));
    });

    // 3. Modern Nyx palettes in classic layout
    list.appendChild(makeGroup('Moderní palety'));
    PALETTE_ORDER.filter((id) => PALETTES[id].group === 'modern').forEach((id) => {
      const p = PALETTES[id];
      list.appendChild(makeOption(id, p.label, [p.bg, p.menuBg, p.link]));
    });

    // 4. Custom palette row (pencil + clickable swatches on same line)
    list.appendChild(makeGroup('Vlastní'));
    list.appendChild(makeCustomOption());

    return list;
  }

  function buildMenuPositionButton() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = MENU_POS_BTN_ID;
    btn.className = 'dropdown-item';
    btn.setAttribute('role', 'menuitemcheckbox');
    btn.title = 'Přepnout polohu menu v klasickém režimu (vlevo / nahoře)';
    btn.innerHTML =
      '<span class="icon-entypo icon-list" aria-hidden="true"></span>' +
      '<span>menu vlevo</span>' +
      '<span class="nyx-menu-pos-state"></span>';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuLeft(!getMenuLeft());
    });
    return btn;
  }

  // Place palette dropdown + "menu vlevo" toggle inside usermenu between "nastavení" and "soubory"
  function injectPaletteDropdown() {
    if (document.getElementById(PALETTE_MENU_ID) || document.getElementById(TOGGLE_GUEST_ID)) {
      return;
    }

    const dropdownMenu = document.querySelector('body > .menubar .menubar-account > .dropdown-menu');
    if (dropdownMenu) {
      const wrap = document.createElement('div');
      wrap.id = PALETTE_MENU_ID;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.id = TOGGLE_BTN_ID;
      trigger.className = 'dropdown-item nyx-palette-trigger';
      trigger.setAttribute('aria-expanded', 'false');
      trigger.innerHTML =
        '<span class="icon-entypo icon-window" aria-hidden="true"></span>' +
        '<span class="nyx-toggle-label">classic styl</span>' +
        '<span class="nyx-palette-current"></span>' +
        '<span class="nyx-palette-caret" aria-hidden="true">▸</span>';

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = wrap.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(open));
      });

      wrap.appendChild(trigger);
      wrap.appendChild(buildPaletteListElement());

      const menuPosBtn = buildMenuPositionButton();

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
        settingsItem.insertAdjacentElement('afterend', wrap);
        wrap.insertAdjacentElement('afterend', menuPosBtn);
      } else if (filesItem && filesItem.parentNode === dropdownMenu) {
        filesItem.insertAdjacentElement('beforebegin', wrap);
        filesItem.insertAdjacentElement('beforebegin', menuPosBtn);
      } else {
        dropdownMenu.appendChild(wrap);
        dropdownMenu.appendChild(menuPosBtn);
      }

      updatePaletteMenuUI(getActivePalette());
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
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span class="icon-entypo icon-window" aria-hidden="true"></span><b></b>';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = li.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });

    const list = buildPaletteListElement();
    const posBtn = buildMenuPositionButton();
    list.appendChild(posBtn);

    li.appendChild(btn);
    li.appendChild(list);

    document.addEventListener('click', (e) => {
      if (!li.contains(e.target)) {
        li.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    const guestItem = menubar.querySelector('.menubar-guest');
    if (guestItem) {
      menubar.insertBefore(li, guestItem);
    } else {
      menubar.appendChild(li);
    }

    updatePaletteMenuUI(getActivePalette());
  }

  function getScrollTopOffset() {
    const isTopBar =
      document.documentElement.classList.contains(ROOT_CLASS) &&
      document.documentElement.classList.contains(MENU_TOP_CLASS) &&
      window.innerWidth >= 640;
    return isTopBar ? 32 : 8;
  }

  // Sidebar / topbar +X indicator when first post is not visible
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

    const menubarRight = document.getElementById(MENUBAR_RIGHT_ID);
    const accountItem = menubar.querySelector('.menubar-item:has(.menubar-account)');
    const guestItem = menubar.querySelector('.menubar-guest');
    if (menubarRight) {
      menubar.insertBefore(li, menubarRight);
    } else if (accountItem) {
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
          const top = Math.max(0, window.scrollY + rect.top - getScrollTopOffset());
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

  function tagAttendeeList() {
    const list = document.getElementById('attendee-list');
    if (!list) return;

    list.querySelectorAll('.list-item > .list-meta').forEach((meta) => {
      const raw = (meta.textContent || '').trim();
      const lower = raw.toLowerCase();
      let type = '';
      if (lower === 'půjde' || lower === 'going') {
        type = 'going';
      } else if (lower === 'zajímá' || lower === 'interested') {
        type = 'interested';
      }
      if (type) {
        if (meta.dataset.nyxAttendance !== type) {
          meta.dataset.nyxAttendance = type;
        }
        if (!meta.title) meta.title = raw;
      } else if (meta.dataset.nyxAttendance) {
        delete meta.dataset.nyxAttendance;
      }
    });
  }

  function initDiscussionObserver() {
    const main =
      document.getElementById('discussion-main') ||
      document.querySelector('.posts-container')?.parentElement;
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
    tagAttendeeList();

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
      tagAttendeeList();
    });

    observer.observe(main, { childList: true, subtree: true, characterData: true });
  }

  function formatTimeHHMMSS(date) {
    const h = String(date.getHours()).padStart(2, '0');
    const m = String(date.getMinutes()).padStart(2, '0');
    const s = String(date.getSeconds()).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  const PAGE_LOAD_TIME = formatTimeHHMMSS(new Date());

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
      clockSpan.textContent = PAGE_LOAD_TIME;
      info.appendChild(clockSpan);

      topbar.prepend(info);
    }
    return info;
  }

  function syncTopbarLayout() {
    const topbar = document.querySelector('.page > .topbar');
    if (!topbar) return;

    const menubar = document.querySelector('body > menu.menubar');
    const tabs = document.querySelector('.page > menu.tabs');
    const isClassicDesktop =
      document.documentElement.classList.contains(ROOT_CLASS) && window.innerWidth >= 640;
    const isMenuTop = isClassicDesktop && document.documentElement.classList.contains(MENU_TOP_CLASS);
    const shouldMergeIntoMenubar = isMenuTop && !!menubar;
    const shouldMergeIntoTabs = isClassicDesktop && !isMenuTop && !!tabs && isBookmarksListPage();

    const search =
      topbar.querySelector(':scope > .topbar-search') ||
      document.querySelector(`#${TABS_RIGHT_ID} > .topbar-search`) ||
      document.querySelector(`#${MENUBAR_RIGHT_ID} > .topbar-search`);
    const end =
      topbar.querySelector(':scope > .topbar-end') ||
      document.querySelector(`#${TABS_RIGHT_ID} > .topbar-end`) ||
      document.querySelector(`#${MENUBAR_RIGHT_ID} > .topbar-end`);

    const tabsHolder = document.getElementById(TABS_RIGHT_ID);
    const menubarHolder = document.getElementById(MENUBAR_RIGHT_ID);

    if (shouldMergeIntoMenubar) {
      let holder = menubarHolder;
      if (!holder) {
        holder = document.createElement('li');
        holder.id = MENUBAR_RIGHT_ID;
        const accountItem = menubar.querySelector('.menubar-item:has(.menubar-account)');
        const guestItem = menubar.querySelector('.menubar-guest');
        if (accountItem) {
          menubar.insertBefore(holder, accountItem);
        } else if (guestItem) {
          menubar.insertBefore(holder, guestItem);
        } else {
          menubar.appendChild(holder);
        }
      }
      // Order on right of top menubar: [global search] [0/xxx online] [user menu]
      if (search && search.parentElement !== holder) holder.appendChild(search);
      if (end && end.parentElement !== holder) holder.appendChild(end);
      if (tabsHolder) tabsHolder.remove();
      topbar.classList.add('nyx-topbar-merged');

      if (document.body && document.body.classList.contains('l-discussion')) {
        ensureTopbarUserInfo(topbar);
      } else {
        const existingInfo = document.getElementById(TOPBAR_USER_ID);
        if (existingInfo) existingInfo.remove();
      }
    } else if (shouldMergeIntoTabs) {
      let holder = tabsHolder;
      if (!holder) {
        holder = document.createElement('li');
        holder.id = TABS_RIGHT_ID;
        tabs.appendChild(holder);
      }
      if (search && search.parentElement !== holder) holder.appendChild(search);
      if (end && end.parentElement !== holder) holder.appendChild(end);
      if (menubarHolder) menubarHolder.remove();
      topbar.classList.add('nyx-topbar-merged');

      const existingInfo = document.getElementById(TOPBAR_USER_ID);
      if (existingInfo) existingInfo.remove();
    } else {
      if (search && search.parentElement !== topbar) topbar.appendChild(search);
      if (end && end.parentElement !== topbar) topbar.appendChild(end);
      if (tabsHolder) tabsHolder.remove();
      if (menubarHolder) menubarHolder.remove();
      topbar.classList.remove('nyx-topbar-merged');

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

    const target = unread[unread.length - 1];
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
          const top = Math.max(0, window.scrollY + rect.top - getScrollTopOffset());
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

  // ==========================================================================
  // Toast notifications: club-name cache + read-only /content/home fallback
  // ==========================================================================
  const MAX_CLUB_CACHE = 600;
  let clubNamesCache = null;
  const clubNameInflight = new Map();

  function loadClubNamesCache(forceReload = false) {
    if (clubNamesCache && !forceReload) return clubNamesCache;
    try {
      const raw = localStorage.getItem(CLUB_NAMES_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      clubNamesCache = parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      clubNamesCache = {};
    }
    return clubNamesCache;
  }

  function persistClubNamesCache() {
    if (!clubNamesCache) return;
    const keys = Object.keys(clubNamesCache);
    if (keys.length > MAX_CLUB_CACHE) {
      keys.slice(0, keys.length - MAX_CLUB_CACHE).forEach((k) => {
        delete clubNamesCache[k];
      });
    }
    try {
      localStorage.setItem(CLUB_NAMES_KEY, JSON.stringify(clubNamesCache));
    } catch {
      // ignore storage quota errors
    }
  }

  function isValidClubName(name) {
    if (!name) return false;
    const clean = name.trim();
    if (!clean) return false;
    const lower = clean.toLowerCase();
    if (lower.startsWith('[nyx]') || lower.startsWith('nyx.cz ·') || lower === 'úvodní stránka') {
      return false;
    }
    return true;
  }

  function setClubNameCached(id, name, deferSave = false) {
    if (!id || !isValidClubName(name)) return false;
    const cache = loadClubNamesCache();
    const clean = name.trim();
    const changed = cache[id] !== clean;
    // Keep recency order
    if (Object.prototype.hasOwnProperty.call(cache, id)) {
      delete cache[id];
    }
    cache[id] = clean;
    if (changed && !deferSave) {
      persistClubNamesCache();
    }
    return changed;
  }

  function harvestClubNamesFromDOM(root = document) {
    let dirty = false;

    // 1. Current discussion page title
    const loc = typeof window !== 'undefined' && window.location ? window.location.pathname : '';
    const pageMatch = /^\/discussion\/(\d+)(?:\/|$)/.exec(loc || '');
    if (pageMatch) {
      const id = pageMatch[1];
      const titleEl = document.querySelector('.block-header .block-header-title');
      const title = (titleEl && titleEl.textContent) || document.title || '';
      if (setClubNameCached(id, title, true)) dirty = true;
    }

    // 2. Bookmarks, history, topics, /last, search & event cards
    const links = root.querySelectorAll(
      'a.post-title[href], .list-name a[href], a.list-name[href], .card-header a[href]'
    );
    links.forEach((a) => {
      const href = a.getAttribute('href') || '';
      const m = /^\/discussion\/(\d+)(?:[?#]|$)/.exec(href);
      if (!m) return;
      if (setClubNameCached(m[1], a.textContent || '', true)) dirty = true;
    });

    if (dirty) persistClubNamesCache();
  }

  function decodeHtmlEntities(str) {
    const ta = document.createElement('textarea');
    ta.innerHTML = str;
    return ta.value;
  }

  function getCachedClubName(discussionId) {
    const cache = loadClubNamesCache();
    if (cache[discussionId]) return cache[discussionId];
    // Refresh once from localStorage in case another tab harvested it
    const fresh = loadClubNamesCache(true);
    return fresh[discussionId] || null;
  }

  function resolveClubName(discussionId) {
    if (!discussionId) return Promise.resolve(null);
    const cached = getCachedClubName(discussionId);
    if (cached) return Promise.resolve(cached);

    if (clubNameInflight.has(discussionId)) {
      return clubNameInflight.get(discussionId);
    }

    if (typeof fetch !== 'function') return Promise.resolve(null);

    // Read-only nástěnka (/content/home) returns <title> without marking posts as read
    const promise = fetch(`/discussion/${discussionId}/content/home`, {
      credentials: 'same-origin',
    })
      .then((res) => (res.ok ? res.text() : ''))
      .then((html) => {
        const m = /<title>([\s\S]*?)<\/title>/i.exec(html);
        if (!m) return null;
        const decoded = decodeHtmlEntities(m[1]).trim();
        if (!isValidClubName(decoded)) return null;
        setClubNameCached(discussionId, decoded);
        return decoded;
      })
      .catch(() => null)
      .finally(() => {
        clubNameInflight.delete(discussionId);
      });

    clubNameInflight.set(discussionId, promise);
    return promise;
  }

  function extractToastDiscussionId(toastEl) {
    const candidates = [
      toastEl.querySelector('.post-time > a[href]'),
      toastEl.querySelector('.post-body .prose a[data-post-link][href]'),
      toastEl.querySelector('.notification-replies a.reply[href]'),
      toastEl.querySelector('a[href*="/discussion/"]'),
    ];
    for (const el of candidates) {
      if (!el) continue;
      const href = el.getAttribute('href') || '';
      const m = /\/discussion\/(\d+)(?:\/|$)/.exec(href);
      if (m) return m[1];
    }
    return null;
  }

  function enhanceToastPost(toastEl) {
    if (!toastEl) return;
    const post = toastEl.querySelector('.post:not(.post-titled)');
    if (!post) return;

    const header = post.querySelector(':scope > .post-header') || post.querySelector('.post-header');
    if (!header || header.querySelector('.nyx-toast-club')) return;

    const discussionId = extractToastDiscussionId(toastEl);
    if (!discussionId) return;

    const clubLink = document.createElement('a');
    clubLink.className = 'nyx-toast-club';
    clubLink.href = `/discussion/${discussionId}`;

    const timeEl = header.querySelector('.post-time');
    const authorEl = header.querySelector('.post-author');
    if (timeEl) {
      timeEl.insertAdjacentElement('afterend', clubLink);
    } else if (authorEl) {
      authorEl.insertAdjacentElement('afterend', clubLink);
    } else {
      header.prepend(clubLink);
    }

    const immediate = getCachedClubName(discussionId);
    if (immediate) {
      clubLink.textContent = immediate;
      clubLink.title = immediate;
      return;
    }

    resolveClubName(discussionId).then((name) => {
      if (!name || !clubLink.isConnected) return;
      clubLink.textContent = name;
      clubLink.title = name;
    });
  }

  function scanToasts(root = document) {
    if (root.matches && root.matches('.toast-post')) {
      enhanceToastPost(root);
    }
    if (root.querySelectorAll) {
      root.querySelectorAll('.toast-post').forEach(enhanceToastPost);
    }
  }

  function initToastObserver() {
    if (!document.body || typeof MutationObserver === 'undefined') return;
    scanToasts(document);

    let observedContainer = null;
    let containerObserver = null;

    const attachToContainer = (container) => {
      if (!container || container === observedContainer) return;
      if (containerObserver) containerObserver.disconnect();
      observedContainer = container;
      scanToasts(container);
      containerObserver = new MutationObserver((mutations) => {
        mutations.forEach((mut) => {
          mut.addedNodes.forEach((node) => {
            if (node.nodeType === 1) scanToasts(node);
          });
        });
      });
      containerObserver.observe(container, { childList: true, subtree: true });
    };

    const existing = document.getElementById('alert-container');
    if (existing) attachToContainer(existing);

    const bodyObserver = new MutationObserver((mutations) => {
      mutations.forEach((mut) => {
        mut.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.id === 'alert-container' || node.classList?.contains('toasts')) {
            attachToContainer(node);
          } else {
            const inner = node.querySelector && node.querySelector('#alert-container, .toast-post');
            if (inner) {
              if (inner.id === 'alert-container') attachToContainer(inner);
              else scanToasts(node);
            }
          }
        });
      });
    });
    bodyObserver.observe(document.body, { childList: true });
  }

  // 1. Apply immediately at document-start (prevents FOUC!)
  applyPalette(getActivePalette());

  // 2. Finalize DOM setup once ready
  const onReady = () => {
    const style = ensureStyleElement();
    if (document.head) {
      document.head.appendChild(style);
      const customStyle = document.getElementById(CUSTOM_STYLE_ID);
      if (customStyle) document.head.appendChild(customStyle);
    }
    injectPaletteDropdown();
    fitAccountUsername();
    syncTopbarLayout();
    tagAttendeeList();
    harvestClubNamesFromDOM();
    initToastObserver();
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

  // 3. Keyboard shortcut: Alt + Shift + N (toggle New Nyx ↔ last active classic palette)
  window.addEventListener('keydown', (e) => {
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyN') {
      e.preventDefault();
      toggleClassicShortcut();
    }
  });

  // 4. Sync state across open tabs
  window.addEventListener('storage', (e) => {
    if (
      e.key === PALETTE_KEY ||
      e.key === STORAGE_KEY ||
      e.key === CUSTOM_PALETTE_KEY ||
      e.key === MENU_LEFT_KEY
    ) {
      applyPalette(getActivePalette());
    }
  });

  // 5. Optional Violentmonkey/Tampermonkey menu command
  if (typeof GM_registerMenuCommand === 'function') {
    GM_registerMenuCommand('Přepnout Classic / Nový Nyx (Alt+Shift+N)', toggleClassicShortcut);
  }
})();
