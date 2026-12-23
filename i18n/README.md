# MatheHex shared localization

Locales: `zh` (Chinese source, HTML zh-Hans), `en` (English), `es` (Español). Precedence: valid URL `?lang=` → local browser preference `mathehex.locale.v1` → Chinese. No external translation API, network translator or personal data collection. Same-site HTML navigation preserves query parameters and hash and adds lang; external links, fragment-only links, media and downloads remain unchanged.

## Integrate a page

Load catalog.js then core.js, both defer, relative to this directory. Set data-locale-mode="full" for pages with reviewed translations. Dictionary maps exact Chinese source text to [English, Spanish]; preserve source HTML. Dynamic text and accessibility attributes are localized on DOM updates. MatheHexLocale.lookup(source) can be used in search and mathehex:language in derived UI. Untranslated strings display the original language. Use data-no-i18n for literal code or text interpreted by scripts.

For Chinese-only projects use data-locale-mode="original" for shared language selector, source-content notice and editorial back link, without altering original narrative, canvas logic or data. Civilization Scroll archives, Flower Island prose, Focus, Return of the Tide, Ember Workshop and Bubble Ledger remain Chinese original for now. Nightfall (large single bundled HTML) and Slow Piano (bundled scores/player) remain unchanged; preference is retained on return to the editorial site. The small Flame boss-trial information page has translations; downloaded game remains original.

Coverage v1: homepage editorial text; AI Knowledge headline, groups, 13 skills and 83 methods; community atlas 21 organizations, controls, location/status, evidence and recommendations; Flame introductory page. Offline community map bundles the same catalog/runtime without external assets. Official web links require internet as before.

## Maintain

Do not duplicate runtime or machine-translate on page load. Add source keys and two reviewed translations to catalog.js; test zh→en→es→zh, refresh, cross-page navigation, search, responsive layout and accessibility. Preserve existing localStorage and original save data. Label untranslated coverage honestly. Generate offline snapshots from the same catalog/runtime rather than maintaining separate logic. Bump locale asset query version when changing files.
