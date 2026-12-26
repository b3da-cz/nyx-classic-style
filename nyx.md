# Nyx.cz – analýza redesignu (starý vs. nový) a přepínání zpět do původního stylu

## 1. Co se změnilo v CSS a HTML

Nový Nyx je **kompletní přepis HTML šablon i CSS** (nový design systém postavený na CSS custom properties `--color-*`, `--sp-*`, `--r-*`, `@container` queries).

- **Velikost CSS** (bez vloženého `@font-face` `entypo-nyx`):
  - Starý `nc.css`: ~70 KB (celkem 88 KB), 30 ID selektorů, 339 class selektorů.
  - Nový `catppuccin/nc.css` / `dark/nc.css`: ~164 KB (celkem 184 KB), 6 ID selektorů, 610 class selektorů.
  - Překryv je minimální (jen 5 ID a 115 tříd – většinou knihovny jako `basicLightbox`, `croppr`, případně obecné stavy `.active`, `.block`, `.btn`, `.ignored`).
- **Starý `nyx/nc.css` proto nelze přímo podstrčit novému Nyxu** – změnila se struktura DOM:
  - `menu.l1` → `<menu class="menubar">` (horní sticky lišta, nově s ikonami a dropdownem `.menubar-account` pro profil/nastavení/nápovědu/odhlášení)
  - `menu.l2` → `<menu class="tabs">` (`.tab`, `.tab.active`, nově s ikonami a `.tab-season`)
  - `.header` → `.topbar` (`.topbar-search`, `.topbar-end`, `.topbar-friends`, `.topbar-notifications`, `.topbar-mail`)
  - `.bookmark-list` / `.b-list` → `.list`, `.list-item`, `.list-name`, `.counts` (`.count-new`, `.count-links`, `.count-images`)
  - `.w` / `.wi` / `.wh` / `.wc` (příspěvky) → `.post` / `.post-avatar` / `.post-header` / `.post-body` / `.prose`
  - `.l2c` / `.l2cn` / `.l2cc` → `.layout`, `.layout-single`, `.layout-side`, `.layout-split`, `.layout-three`
  - `body.page-capped` s `--page-max: 1440px` nově centruje a omezuje šířku stránky.

### Poznámka k levému menu na `old.png`
V přiloženém starém `nyx/nc.css` má `menu.l1` defaultně horní lištu (`position: fixed; top: 0; left: 0; display: flex; width: 100%`), ale na `old.png` je klasické **levé vertikální menu** (úvod, pošta, témata, …, odhlásit, ~80 px vlevo, text zarovnaný doprava, `#222` pozadí, aktivní položka `#444` s rámečkem `1px solid #d0eb6a`). To je přesně ta podoba, kterou obnovujeme v Classic módu.

---

## 2. Ovlivnilo to zásadně i JS (`cs.js`)?

**Ano, DOM vrstva JS je přepsaná, ale jádro a API zůstaly stejné.**

- Velikost: starý `cs.js` 453 KB → nový `cs.js` 496 KB.
- **Stejné zůstalo:**
  - Web Components: `nyx-chat`, `nyx-chat-user`, `nyx-notifications`, `nyx-notification` (vše v light DOM – bez Shadow DOM, takže lze bez problému stylovat běžným CSS!).
  - Většina REST/WS endpointů (`/api/bookmarks`, `/api/discussion/`, `/api/mail/*`, `/api/status`, `/api/activity/`, passkeys, Google login).
  - Klávesové zkratky (`Escape`, `Enter`, `e`).
- **Změnilo se:**
  - Selektory v JS jsou přepsané na nový DOM (`.w` → `.post`, `.item` → `.block-row` / `.post-item`, `table`/`tr`/`td` → `.form-row`, `#chat-inner` → `.chat`, MicroModal → nativní `<dialog>` + `.sheet` + `.dropdown`).
  - Nové UI funkce: živé přepínání skinů (`#default-style`, `#dark-style`, `skin-auto`), šířka stránky (`page_width` → `body.page-capped` / `--page-max`), spodní mobilní lišta (`menubar-bottom`), `data-autosubmit` u filtrů (proto u historie zmizelo tlačítko `✓ uložit`), bulk výběr příspěvků, `.image-stack`, `.week-strip`.
- **Závěr pro JS:** Starý `cs.js` se **nesmí** vracet (rozbil by všechny interakce na novém HTML). Nový `cs.js` naopak funguje bez problémů s naším CSS přepínačem, protože přepínač nemění strukturu DOM vyžadovanou skriptem.

---

## 3. Co nabízí přímo nový Nyx v nastavení (a co mu oproti `old.png` chybí)

Na serveru aktuálně existují mj. tyto built-in skiny (`/css/<nazev>/nc.css`):
- `payne` (výchozí světlý)
- `catppuccin` (výchozí tmavý – fialový z `new.png`, navíc přidává SVG tlapky `body::after`, kočičí uši na `.block-header::after`, pill tlačítka a zaoblené avatary)
- `dark` (**klasická tmavá paleta Nyxu**: `#151515`, `#232526`, `#d0eb6a`, hranaté avatary `border-radius: 0`, ostré rohy `--r: 2px`)
- `gruvbox`, `forest`, `synthwave`, `onedark`

Nový Nyx má v nastavení i přepínač šířky stránky (`page_width = full`), který odstraní `body.page-capped`.

**Rozdíly mezi built-in `dark` skinem a přesným starým stylem (`old.png` + `nyx/nc.css`):**

| Prvek | Nový Nyx (`catppuccin` / `dark`) | Starý Nyx (`old.png` + `nyx/nc.css`) |
|---|---|---|
| Navigace | Horní lišta s ikonami | Levé fixní vertikální menu ~80 px, bez ikon, text doprava, `#222`, aktivní `#444` + `1px solid #d0eb6a` |
| Font | `-apple-system, BlinkMacSystemFont, Segoe UI, Roboto` `13px` | `Verdana, Arial, sans-serif` `12px`, `line-height: 1.4` |
| Šířka stránky | Centrovaná (`--page-max: 1440px`) | Plná šířka okna (`100%`) |
| Červená (nové, odkazy v textu, mínus) | `#f38ba8` (`catppuccin`) / `#f0776b` (`dark`) | `#b60f0f` (sytá karmínová), u historie velkými písmeny `NOVÝCH` |
| Zelená (pozitivní) | `#a6e3a1` / `#7dc383` | `#0e7e17` |
| Oddělovače metadat v seznamu | Mezery / šedý border | Olivové `|` (`rgb(26.6%, 29.2%, 16.6%)` ≈ `#444b2a`) |
| Sub-menu (`.tabs`) | Horní lišta s ikonami a podtržením (`box-shadow`) | Kompaktní `#222` lišta bez ikon, aktivní `#444` + `1px solid #d0eb6a` |
| Tlačítka (`.btn`) | Plochá (v Catppuccinu pill `999px`) | Jemný vertikální gradient `#313131 → #454545`, `1px solid #555`, `border-radius: 3px` |
| Příspěvky (`.post`) | Jednotné pozadí, barevný proužek vlevo, kulaté avatary | `40px` sloupec `#232526` pro hranatý avatar + `#232526` `20px` hlavička + `#151515` tělo, `1px solid #333` |
| Dekorace | Tlapky v pozadí, kočičí uši, stíny, vánoční větvička | Žádné |

---

## 4. Řešení: 1-click přepínač Nový ↔ Přesný starý Nyx

V adresáři `nyx/` jsou připraveny dvě varianty (sdílející stejnou sadu přesných pravidel):

1. **[`nyx-classic-toggle.user.js`](./nyx-classic-toggle.user.js)** *(doporučeno – Userscript pro Violentmonkey / Tampermonkey / Vivaldi)*
   - Spouští se při `@run-at document-start` → **žádné probliknutí** fialového skinu při načtení stránky.
   - Přidá nenápadné tlačítko **`classic` / `new`** přímo do `.menubar` (v novém i starém vzhledu zapadá do lišty) + klávesovou zkratku **`Alt + Shift + N`** + položku v menu rozšíření (`GM_registerMenuCommand`).
   - Stav se ukládá do `localStorage` (`nyx_classic_mode`), takže drží napříč záložkami i reloady.
   - Když je Classic mód **vypnutý**, neaplikuje se ani jeden CSS přepis – nový fialový Nyx (Catppuccin) zůstane 100% netknutý.
   - Když je Classic mód **zapnutý**, přepne okamžitě (bez reloadu) celý web do přesné podoby `old.png` + `nyx/nc.css` bez ohledu na to, jaký skin je zrovna vybraný v nastavení Nyxu (funguje přes `catppuccin`, `payne`, `dark` i `skin-auto`).
   - V Classic módu na desktopu (`>= 640px`) přesune `.menubar` jako fixní levý sloupec (`80px`), `.menubar-account` dropdown otevírá vpravo vedle lišty (`left: 80px`), nastaví `--menubar-h: 0px` aby sticky lišty a chat nekolidovaly, a na úzkých/mobilních oknech (`< 640px`) zachová responzivní chování.

2. **[`nyx-classic.user.css`](./nyx-classic.user.css)** *(alternativa pro rozšíření Stylus)*
   - Čisté UserCSS pro `nyx.cz` – přepínání přes kliknutí na ikonu Stylus v liště prohlížeče.

---

## 5. Poznatky z živého testování (v1.1)

- **Proč byl `#new-posts` (`+1 Nový příspěvek`) vždy připnutý nahoře:** Funkce `pn()` v novém `cs.js` počítá výšku horní lišty pomocí `V("body > .menubar").getBoundingClientRect().bottom`. Když je `.menubar` fixní levý sloupec (`top: 0; height: 100vh`), `pn()` vrací celou výšku viewportu, takže `cs.js` považuje `#discussion-toolbar` vždy za odscrollovaný mimo obrazovku a přidává `#new-posts.pinned` (a při kliknutí na `Načíst` pak `cf()` skáče na `y = 0`).
  - **Řešení:** `#new-posts` i `#new-posts.pinned` držíme vždy v toku stránky (`position: static`) přímo v `.new-posts-slot` nad prvním příspěvkem jako pruh (`40×50` červený čtverec `+X` + řada `40×50` avatarů zleva + tlačítko `Načíst` vpravo). Při přímém kliknutí na inline pruh zachováme `window.scrollY` (přepíšeme skok z `cf()`); při odscrollování mimo 1. příspěvek se v levém menu dole nad usermenu ukáže malé červené `+X`, které po kliknutí načte nové příspěvky a plynule odscrolluje na 1. nepřečtený (`.posts-container > .post.new`).
- **Odsazení mezi levým menu a obsahem:** Přidán tvrdý reset `margin: 0` / `padding: 0` / `max-width: none` na `html`, `body`, `.page` (bez ohledu na `.page-capped`) a zúžený okraj `.tabs` / `.layout` na `5px`.
- **Skrytí `rozbalit` (`.menubar-more`):** Desktopový selektor `.menubar > .menubar-item` dříve zviditelnil mobilní položku `.menubar-more`, nyní je na desktopu explicitně skrytá.
- **Usermenu a přepínač stylu:** Šipka rozbalení (`.menubar-account > .dropdown-toggle > .icon-entypo`) je skrytá, username je na jednom řádku bez oříznutí (při delším nicku JS automaticky zmenší `font-size`), a přepínač stylu (`původní styl` / `nový styl` s `icon-window`) je schovaný uvnitř usermenu mezi `nastavení` a `soubory`.

---

## 6. Poznatky z dalšího porovnání (`img_7`, `img_5` vs `img_6`, `img_2` – v1.2)

- **`/last` (`img_7.png`) – celý text příspěvku byl červený jako link:** Na `/last` (a u friend/toast příspěvků) nový Nyx obaluje celý obsah příspěvku do `.post-titled .prose > a` (`data-post-link`). Přidáno `:where(:not(.r):not(.rm):not([data-post-link]))` na červené obsahové linky a explicitní pravidlo, aby klikatelný wrapper zůstal běžným textem `#cccccc` (bez podtržení) a název diskuze `.post-title` v `#d0eb6a` bold.
- **Sjednocení typografie a barev v příspěvcích (`img_5.png` vs `img_6.png`):**
  - Všechen text v příspěvku (hlavička, čas, aktivita, `+X`, `X odpovědí`, tělo příspěvku) sjednocen na **`Verdana, Arial, sans-serif` `12px`**.
  - **Čas (`.post-time > a`)** vrácen ze žluté `11px` na klasickou **`#cccccc` bold `12px`** (červená `#b60f0f` zůstává jen u `.post.new`).
  - **Zmínky / odpovědi (`a.r`, `a.rm`, např. `QWWERTY:`)** vráceny z červené na klasickou **`#d0eb6a` bold** (stejně jako ve starém `nc.css`: `div.wci > a:not(.r):not(.rm):not(.fill)`).
  - **Hodnocení `+X` a `X odpovědí` (`.post-actions > .rating`, `.replies`)**: zrušen monospace font, šedá barva i pill pozadí u `.heat-1..5` – sjednoceno na **`#d0eb6a` bold `12px` Verdana**.
  - **Aktivita v hlavičce (`.post-presence .activity`)**: odstraněno tmavé pill pozadí, sjednoceno na `12px` Verdana regular `#707275`.
- **Upozornění na nové odpovědi vpravo dole (`img_5.png` sbalené & `img_2.png` rozbalené):**
  - `.topbar-notifications` přesunuto v Classic módu fixně do pravého dolního rohu (`right: 0; bottom: 0; #151515`, rámeček `#333`, ikona `#d0eb6a`, kulatý žlutozelený badge `#d0eb6a` s černým číslem).
  - Rozbalené notifikace (`#alert-container.toasts` / `.toast-post`) posazené těsně nad ikonu (`right: 6px; bottom: 32px`), v kompaktním `#151515` rámečku `1px solid #333` bez zaoblení, s názvem diskuze v `#d0eb6a` a odpověďmi `.reply` s `20×25` hranatým avatarem a `#d0eb6a` textem.

---

## 7. Floating tlačítko „Na první nepřečtený“ (v1.3)

- Nový i starý Nyx sice nativně vytváří `#jump-to-new` (`Na první nový` cílící na nejstarší `.post.new`), ale v CSS ho na desktopu skrývá (`@media (min-width: 640px) { #jump-to-new { display: none } }`), maže ho při prvním scrollu (`{ once: true }`) a při výpočtu pozice zapomíná přičíst `window.scrollY`.
- V `nyx-classic-toggle.user.js` je proto nativní `#jump-to-new` nahrazeno vlastním floating fixed tlačítkem `#nyx-classic-jump-unread` vpravo dole (v Classic módu posazeným nad ikonou notifikací `bottom: 34px; right: 8px`, při otevřeném chatu odsunutým vlevo; funguje i v novém vzhledu):
  - Zobrazí se při otevření diskuze (`body.l-discussion`), která obsahuje `.post.new`, včetně počtu nepřečtených.
  - Po kliknutí okamžitě přeskočí bez animace (`behavior: 'instant'`) na chronologicky první nepřečtený příspěvek (nejstarší `.post.new`) a tlačítko zmizí (stejně tak při ručním odscrollování až na něj).

---

## 8. Global search, topbar a kontrola viditelnosti u „Na první nepřečtený“ (v1.4)

- **Proč byl global search uprostřed:** Nový Nyx přepíná `.topbar:has(> .topbar-end)` na 3-sloupcový CSS Grid (`minmax(max-content, 1fr) minmax(120px, 420px) minmax(max-content, 1fr)`), takže `.topbar-search` v `grid-area: 1/2` končí uprostřed prázdného řádku. Přepnutím `.page > .topbar` na `display: flex; justify-content: flex-end;` sedí vyhledávání vpravo těsně vedle ukazatele online uživatelů (a případná nepřečtená pošta `.topbar-mail` zůstává vlevo přes `margin-right: auto`).
- **Seznam diskuzí (`sledované` / `historie`):** V Classic desktop módu [`syncTopbarLayout`](file:///Users/b3da/__code/my/scripts/nyx/nyx-classic-toggle.user.js#L1950-L1994) přesune živé DOM uzly `.topbar-search` a `.topbar-end` přímo do pravé části řádku `.page > menu.tabs` (a prázdný `.topbar` schová); při přepnutí zpět na nový vzhled je čistě vrátí zpět do `.topbar`.
- **Diskuze (`l-discussion`):** `.topbar` zůstává nahoře ve vlastním jednořádkovém pruhu; vlevo na začátku řádku přidává jednořádkový blok `#nyx-classic-topbar-user` (`16×20` avatar + bold přezdívka + thin statický čas `HH:MM:SS` z okamžiku načtení stránky), vpravo zůstává `hledat...` + ukazatel online uživatelů.
- **Viditelnost tlačítka „Na první nepřečtený“:** [`initJumpToFirstUnread`](file:///Users/b3da/__code/my/scripts/nyx/nyx-classic-toggle.user.js#L1998-L2079) zobrazí tlačítko jen tehdy, když 1. nepřečtený příspěvek není ve viewportu; kontroluje to při načtení DOM, po `window.load` (po dotažení obrázků) i přes `ResizeObserver` na `.posts-container` dokud uživatel nescrolluje.

---

## 9. Dropdown výběr všech 11 palet (v1.5)

- Všechny hardcoded barvy v `CLASSIC_CSS` převedeny na sémantické proměnné `--nyx-*` (a synchronizovány s nativními `--color-*` proměnnými Nyxu), generované z objektu `PALETTES` podle atributu `html.nyx-classic[data-nyx-palette="<id>"]`.
- Zahrnuto **11 palet**:
  - **Klasické:** `dark` (přesné původní `nc.css`), `greymatter` (přesné barvy včetně `wr1..wr5` ze zálohy Wayback Machine 1. 1. 2025), `forest`, `office`.
  - **Moderní (v klasickém layoutu):** `catppuccin`, `gruvbox`, `onedark`, `synthwave`, `payne`, `linen`, `dawn`.
- Tlačítko v uživatelském menu (mezi `nastavení` a `soubory`) je nahrazeno rozbalovacím dropdownem `#nyx-classic-palette-menu` s volbou **Nový Nyx (vypnuto)**, skupinami **Klasické palety** / **Moderní palety**, náhledovými čtverečky barev a označením aktivní palety.
- Stav se ukládá do `localStorage` (`nyx_classic_palette`, zpětně kompatibilní s `nyx_classic_mode`); zkratka `Alt + Shift + N` přepíná mezi novým Nyxem a naposledy vybranou paletou (`nyx_classic_last_palette`).

---

## 10. Vlastní paleta (`Custom`) a přepínač polohy menu (`menu vlevo`) (v1.6)

- **Volba `Custom` v dropdownu palet:**
  - Při prvním přepnutí na `Custom` (když v `localStorage` ještě není uložen klíč `nyx_classic_custom_palette`) se zkopíruje 13 základních barev + režim (`dark`/`light`) z předchozí aktivní palety a otevře se modální dialog `#nyx-classic-custom-dialog` s živým náhledem (color picker + hex vstup + výběr „Zkopírovat z palety“). Zrušení vrátí původní paletu bez uložení.
  - Z 13 základních barev funkce `deriveFullPalette()` dopočítává kompletní sadu `--nyx-*` i `--color-*` proměnných (včetně `.heat-1..5`, gradientů tlačítek, stavů `.selected`/`.reminder`/`.replied`) a zapisuje je do dedikovaného `<style id="nyx-classic-custom-style">` hned za hlavním stylem.
  - Po uložení si skript barvy pamatuje a další kliknutí na `Custom` rovnou přepne paletu bez otevření dialogu; dialog se znovu otevírá ikonou tužtičky (`icon-pencil`) umístěnou na stejném řádku těsně před barevnými čtverečky nebo klikem na samotné čtverečky.
- **Přepínač `menu vlevo` (výchozí ZAP):**
  - Samostatný řádek `#nyx-classic-menu-pos-btn` v uživatelském menu hned pod výběrem palet (ukládáno do `nyx_classic_menu_left`, výchozí `1`).
  - Při **ZAP** zůstává fixní `82px` levý panel. Při **VYP** se v klasickém režimu přidá třída `html.nyx-classic.nyx-menu-top`, `body > .menubar` se přepne na sticky horní lištu (`26px`) s odkazy na sekce Nyxu zarovnanými zleva a [`syncTopbarLayout`](file:///Users/b3da/__code/my/scripts/nyx/nyx-classic-toggle.user.js#L3687-L3766) přesune `.topbar-search` a `.topbar-end` do `#nyx-classic-menubar-right` přímo nalevo od `.menubar-account` (pořadí zprava: `[user menu]` ← `[online 0/xxx]` ← `[global search]`).
  - Offset pro scroll na 1. nepřečtený (`getScrollTopOffset()`) automaticky počítá s `32px` v horním menu vs. `8px` v levém menu; při vypnutí Classic režimu se `nyx-menu-top` odebere a prvky se vrátí do `.page > .topbar`.
- **Úpravy v1.6.1:**
  - V dialogu Custom palety nastaveno `white-space: nowrap` na všech popiscích (včetně `Režim:` / `Zkopírovat z:`) a `width: auto !important` na `<select.form-control>` v toolbaru, aby se `Zkopírovat z:` nezalamovalo.
  - Na událostech (`#attendee-list`, `img_9.png`) [`tagAttendeeList`](file:///Users/b3da/__code/my/scripts/nyx/nyx-classic-toggle.user.js#L3663-L3685) označuje `.list-meta` atributem `data-nyx-attendance="going|interested"` (původní text zůstává pro tooltip i pro nativní Nový Nyx) a v Classic módu ho nahrazuje původními `entypo-nyx` ikonami (`\e811` panáček pro `půjde`, `\e81a` oko s `opacity: 0.55` pro `zajímá`).
  - Řádky přátel (`.list-item.friend` nahoře nad abecedním seznamem) podbarveny přes `var(--nyx-selected-bg)` (`#333` v Dark paletě, stejně jako původní `#attendee-list li.friend`) a `#attendee-list` vrácen `1px` rámeček `var(--nyx-border)`.
- **Úprava Forest palety (v1.6.2):** Přiblížena původnímu starému Forest vzhledu (`bg`/`surface: #b8b992`, `panel`/`chip: #c8c790`, `text` a přečtený čas `#000000`, `link`/`muted`/`.post-author`/`a.r`: `#3b4f41`, rámečky/linky mezi příspěvky `#858b61`).
- **Kompaktní toast notifikace reakcí (v1.6.3, `img_10.png`):**
  - V `.toast-post .post` (WebSocket notifikace palců/odpovědí bez `.post-titled`) byl velký `40×50` pruh s avatarem zmenšen do `16×20` ikony přímo do jednořádkové hlavičky před uživatelské jméno (přes 2-sloupcový CSS Grid na `.toast-post .post`).
  - Vedle času se zobrazuje jednořádkový název klubu (`.nyx-toast-club`, zkrácený přes `text-overflow: ellipsis` s plným názvem v `title` a proklikem na `/discussion/<id>`).
  - Názvy klubů se primárně sbírají pasivně z procházených stránek do `localStorage` (`nyx_classic_club_names`, bez síťového požadavku); při cache miss se dotazuje read-only nástěnka `/discussion/<id>/content/home`, která vrací `<title>` klubu, aniž by označila nepřečtené příspěvky jako přečtené.
- **Ukazatel nepřečtené pošty v topbaru (v1.6.4, `img_11.png`):**
  - `.page > .topbar` přepnuto na `justify-content: flex-start` (vyhledávání a online ukazatel zůstávají vpravo přes `margin-left: auto` a `order: 2/3`), takže `.topbar-mail` sedí vždy vlevo (i když jsou search + online sloučené do řádku záložek a zbytek topbaru je prázdný; v diskuzi hned vpravo za `#nyx-classic-topbar-user`).
  - `.topbar-mail-parts` převedeno na CSS Grid (`20px 20px auto` × `13px 12px`): nahoře červený počet zpráv (`20×13`), pod ním ikona obálky (`20×12`), dohromady přesný obdélník **`20×25`** se stejným rozměrem a poměrem stran `4:5` jako sousední avatar `.avatar-sm`.
- **Boční menu s ikonkami zarovnané doleva (v1.6.5):**
  - `--classic-sidebar-w` rozšířeno z `82px` na `100px`, aby se pohodlně vešly ikony i popisky (`sledované`, `pošta` + badge).
  - Všechny položky v levém menu zarovnány doleva do 2 sloupců: pevný `16px` sloupec pro ikony `.icon-entypo` i `16×20` avatar uživatele přímo pod nimi, následovaný sloupcem s popisky a nickem.
  - V řádku uživatele (`.menubar-account > .dropdown-toggle`) přehozeno pořadí přes flex `order`: avatar (`order: 1`), username (`order: 2`) a online tečka `.status-dot` vpravo (`order: 3; margin-left: auto`), stejně jako badge u pošty vpravo.






