# the.keychaincentre — Dynamic Storefront v4

## Structure
- `index.html` — Layout, loader, dynamic tab bar, bottom-sheet drawers
- `css/styles.css` — Black & Gold theme, original fonts, clean red SOLD OUT strip (no cross X)
- `js/config.js` — WhatsApp, IG, FB, Community links, `CATALOG_SHEET_CSV_URL`, marquee & offers
- `js/catalog-fallback.js` — Default items shown before Google Sheet CSV is connected
- `js/app.js` — Dynamic Tabs & Sections engine + RFC-4180 CSV parser + Cart & WhatsApp checkout
- `data/the-keychaincentre-master.xlsx` — Master Excel sheet (add new tabs, edit descriptions, mark SOLD OUT)
- `images/` — Upload all product images here

## Dynamic Excel Tabs
Just add a new row in `Store_Catalog` with a new `Tab_Name` (e.g., `Valentine Special`) and `Section_Group` — the website creates the tab automatically without editing any code!
