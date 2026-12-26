# Nyx.cz – Classic Style Toggle

![Version](https://img.shields.io/badge/version-v1.5.0-d0eb6a?style=flat-square&labelColor=232526)
![Status](https://img.shields.io/badge/status-stable-0e7e17?style=flat-square&labelColor=232526)
![Site](https://img.shields.io/badge/site-nyx.cz-b60f0f?style=flat-square&labelColor=232526)
![Palettes](https://img.shields.io/badge/palettes-11%20themes-555555?style=flat-square&labelColor=232526)
![Shortcut](https://img.shields.io/badge/toggle-Alt%2BShift%2BN-444444?style=flat-square&labelColor=232526)

[🇨🇿 Česky](#-česky) · [🇬🇧 English](#-english)

<table>
  <tr>
    <td align="center">
      <a href="./preview-discussion.png">
        <img src="./preview-discussion.png" alt="Diskuze / Discussion preview" width="280" />
      </a><br />
      <sub><a href="./preview-discussion.png"><b>Diskuze / Discussion</b></a></sub>
    </td>
    <td align="center">
      <a href="./preview-history.png">
        <img src="./preview-history.png" alt="Historie / History preview" width="280" />
      </a><br />
      <sub><a href="./preview-history.png"><b>Historie / History</b></a></sub>
    </td>
    <td align="center">
      <a href="./preview-last.png">
        <img src="./preview-last.png" alt="Poslední / Last preview" width="280" />
      </a><br />
      <sub><a href="./preview-last.png"><b>Poslední / Last</b></a></sub>
    </td>
  </tr>
</table>

---

## 🇨🇿 Česky

Přepínač mezi novým vzhledem **nyx.cz** a věrným původním layoutem s levým vertikálním menu + **dropdown výběrem 11 barevných palet** (klasické *Dark, Greymatter, Forest, Office* i moderní *Catppuccin, Gruvbox, One Dark, Synthwave, Payne, Linen, Dawn*). Při vypnutí neaplikuje jediný CSS přepis a nechává nový Nyx 100% netknutý.

### Rychlé použití

#### 1. Přes rozšíření [User JavaScript and CSS](https://chromewebstore.google.com/detail/user-javascript-and-css/nbhcbdghjpllgmfilhnhkllmkecfmpld) *(Chrome / Vivaldi / Brave / Edge)*
1. Nainstaluj rozšíření [User JavaScript and CSS](https://chromewebstore.google.com/detail/user-javascript-and-css/nbhcbdghjpllgmfilhnhkllmkecfmpld).
2. Otevři `https://nyx.cz`, klikni na ikonu rozšíření a zvol **Add new** (URL pravidlo `https://nyx.cz`).
3. Do záložky **JS** vlož celý obsah souboru [`nyx-classic-toggle.user.js`](./nyx-classic-toggle.user.js) *(záložku CSS nech prázdnou – styly i všechny palety jsou součástí skriptu)*.
4. Ulož (**Save**) a obnov stránku.

#### 2. Přes Violentmonkey / Tampermonkey *(doporučeno – bez probliknutí při načtení)*
1. V rozšíření **Violentmonkey** nebo **Tampermonkey** vytvoř nový skript.
2. Vlož obsah [`nyx-classic-toggle.user.js`](./nyx-classic-toggle.user.js) a ulož (`@run-at document-start` zabrání probliknutí fialového skinu).

#### 3. Jen CSS přes Stylus *(bez JS funkcí)*
- Pokud chceš jen samotný tmavý klasický vzhled bez dropdown přepínače a JS vychytávek, vlož [`nyx-classic.user.css`](./nyx-classic.user.css) do **Stylus**.

### Jak přepínat styl a palety
- V **uživatelském menu** klikni na **`classic styl`** (mezi *nastavení* a *soubory*) – rozbalí se **dropdown se všemi 11 paletami** včetně barevných náhledů a volbou **Nový Nyx (vypnuto)**.
- Klávesová zkratka **`Alt + Shift + N`** rychle přepíná mezi novým Nyxem a naposledy vybranou paletou.
- Volba se ukládá do `localStorage` a synchronizuje mezi otevřenými záložkami.

### Základní změny oproti novému stylu
- **Levé vertikální menu:** Fixní `82px` lišta vlevo bez ikon, text doprava, dole celé username na 1 řádku bez rozbalovací šipky.
- **Plná šířka a 11 palet:** Zrušené omezení šířky `page-capped`, odstraněné tlapky v pozadí, kočičí uši, stíny, pill zaoblení i sezónní dekorace; hranaté avatary `40×50`, font `Verdana 12px` a výběr ze všech klasických (*Dark, Greymatter, Forest, Office*) i moderních palet v klasickém layoutu.
- **Příspěvky a `/last`:** Sjednocená typografie `12px` Verdana v hlavičce i těle, čas v barvě textu bold (nové zvýrazněné), zmínky (`a.r`) a `+X` / `odpovědi` v barvě odkazů bold, původní `.heat-1..5` podbarvení hlaviček; na `/last` vypadají příspěvky jako běžný text (ne jako červený odkaz).
- **Horní lišta a globální hledání:** Global search zarovnaný doprava k ukazateli online uživatelů; v seznamu diskuzí (`sledované` / `historie`) jsou oba sloučené přímo do řádku záložek; v diskuzi je vlevo na začátku řádku avatar, tučný nick a čas načtení stránky (`HH:MM:SS`).
- **Nové příspěvky a nepřečtené:** Pruh `#new-posts` sedí přímo nad 1. příspěvkem (`40×50` `+X` + avatary zleva + `Načíst` vpravo); při odscrollování mimo 1. příspěvek se ukáže malé `+X` v menu dole nad usermenu. Při otevření diskuze s nepřečtenými mimo viewport se vpravo dole zobrazí tlačítko **Na první nepřečtený** (okamžitý skok bez animace).
- **Notifikace vpravo dole:** Sbalená ikona s počtem i rozbalené vyskakovací upozornění jsou vrácené do pravého dolního rohu v klasickém stylu.

> Technické poznámky k rozdílům starého a nového Nyxu (CSS/JS/DOM) najdeš v [`nyx.md`](./nyx.md).

---

## 🇬🇧 English

A toggle between the new **nyx.cz** design and a faithful recreation of the classic left-sidebar layout, featuring a **dropdown palette selector with all 11 classic & modern themes** (*Dark, Greymatter, Forest, Office, Catppuccin, Gruvbox, One Dark, Synthwave, Payne, Linen, Dawn*). When turned off, zero overrides are applied and the new Nyx remains 100% untouched.

### Quick Setup

#### 1. Using [User JavaScript and CSS](https://chromewebstore.google.com/detail/user-javascript-and-css/nbhcbdghjpllgmfilhnhkllmkecfmpld) *(Chrome / Vivaldi / Brave / Edge)*
1. Install [User JavaScript and CSS](https://chromewebstore.google.com/detail/user-javascript-and-css/nbhcbdghjpllgmfilhnhkllmkecfmpld).
2. Open `https://nyx.cz`, click the extension icon, and click **Add new** (URL rule `https://nyx.cz`).
3. Paste the full contents of [`nyx-classic-toggle.user.js`](./nyx-classic-toggle.user.js) into the **JS** tab *(leave the CSS tab empty — all styles and palettes are bundled in the script)*.
4. Click **Save** and reload the page.

#### 2. Using Violentmonkey / Tampermonkey *(recommended – zero FOUC on page load)*
1. Create a new userscript in **Violentmonkey** or **Tampermonkey**.
2. Paste [`nyx-classic-toggle.user.js`](./nyx-classic-toggle.user.js) and save (`@run-at document-start` prevents any flash of the default skin).

#### 3. CSS-only via Stylus *(no JS features)*
- If you only want the static classic dark visual theme without the palette dropdown or JS enhancements, load [`nyx-classic.user.css`](./nyx-classic.user.css) into **Stylus**.

### How to Switch Themes
- Open the **user menu** and click **`classic styl`** (between *nastavení* and *soubory*) to open the **dropdown with all 11 palettes** (including color swatches) or **Nový Nyx (vypnuto)**.
- Press **`Alt + Shift + N`** to quickly toggle between New Nyx and your last selected classic palette.
- Your selection is saved in `localStorage` and synced across open tabs.

### Key Changes vs. New Nyx
- **Classic left sidebar:** Fixed `82px` vertical left menu without icons, right-aligned labels, and full single-line username at the bottom without the dropdown arrow.
- **Full-width classic layout + 11 palettes:** Removes `page-capped` centering, paw-print background, cat-ear headers, drop shadows, pill radii, and seasonal decorations; restores square `40×50` avatars, `Verdana 12px`, and lets you pair the classic layout with any of the 11 classic (*Dark, Greymatter, Forest, Office*) or modern Nyx palettes.
- **Posts & `/last`:** Uniform `12px` Verdana across headers, bold timestamps, bold reply mentions and `+X` / reply counts, classic `.heat-1..5` header shading, and normal post text color on `/last` (instead of red link styling).
- **Compact top bar & global search:** Global search right-aligned next to the online counter; merged directly into the `sledované / historie` tabs row on bookmark lists; in discussions, adds single-line user avatar, bold username, and static page-load timestamp (`HH:MM:SS`) on the left.
- **New & unread post navigation:** Renders `#new-posts` inline above the first post (`40×50` `+X` box + author avatars + right-aligned `Načíst` button), shows a compact `+X` button at the bottom of the sidebar when scrolled past the first post, and displays a bottom-right **Na první nepřečtený** instant-jump button (no scroll animation) when the first unread post is outside the viewport.
- **Bottom-right notifications:** Moves the collapsed notification counter and expanded reply toast popups back to the bottom-right corner in the classic style.

> Detailed CSS/JS/DOM diff notes between old and new Nyx are documented in [`nyx.md`](./nyx.md).
