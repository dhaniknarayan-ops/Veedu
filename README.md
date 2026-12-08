# Veedu (വീട്)

A free, map-based home finder for Thiruvananthapuram, Kochi, Kozhikode and Thrissur, in English and Malayalam. Pick a city, choose Buy (apartment societies) or Rent (single flats), then set bedrooms, budget, size, ready to move and how far from work (Technopark, Infopark, Cyberpark and more). Homes show as little houses on a dusk satellite view of the city, with a street-map option.

- **Glowing gold house: fits you.** Every number your search needs is listed and passes.
- **Teal outline house: check.** Nothing fails, but a number you need (for example the price of a 3 BHK) isn't listed, so ask the builder.
- **Grey dot: doesn't fit.**

Nothing is estimated. Every society and rental flat links to the public page its numbers came from.

## Put it online for free (GitHub Pages, about 5 minutes)

1. Sign in to github.com (or create a free account).
2. Click **+** (top right), then **New repository**. Name it `veedu`, choose **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**. Drag in everything from this folder: `index.html`, `app.js`, `data.js`, `style.css`, `README.md`, `.nojekyll` and the `vendor` folder. Click **Commit changes**.
4. Go to **Settings**, then **Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
5. After a minute or two the page shows your link, like `https://<your-username>.github.io/veedu/`. Anyone can open it on a phone or computer with no sign-in.

Tip: `.nojekyll` starts with a dot, so your computer may hide it. It's optional; the site works without it.

## Useful links

- `?city=tvm`, `?city=kochi`, `?city=kozhikode` or `?city=thrissur` opens a city.
- `?mode=rent` opens the rental view.
- `?open=<id>` opens one society or flat (the address bar shows this when you open a card).
- **Copy link to my shortlist** shares the homes you starred.
- The **മലയാളം / English** button switches the language; the choice is remembered.

## Update or add data

Everything lives in `data.js`:

- `societies.<city>` rows: locality, name, developer, homes (`[bhk, smallest sq ft, largest sq ft, lowest price, highest price]`, prices in lakh), price range, size range, status (`R` ready, `U` under construction), possession, average rate per sq ft, RERA id, source URL.
- `rentals.<city>` rows: locality, sub-area, bhk (0 = 1 RK), sq ft, rent, deposit, furnishing (`F`, `S`, `U`), type, project, last updated, Housing.com listing path.
- A new locality needs coordinates in `cities.<city>.loc`.

Use `null` for anything the source doesn't print. A new city needs an entry in `cities`, `societies` and `rentals`.

## Credits

Satellite imagery: Esri World Imagery (© Esri, Maxar, Earthstar Geographics), Esri's terms of use apply, so read them before relying on it, especially if Veedu ever earns money. The street-map option uses OpenFreeMap, which has no such limits. Streets and labels: OpenFreeMap, © OpenMapTiles, data © OpenStreetMap contributors. Map library: MapLibre GL JS (BSD-3-Clause, see `vendor/MAPLIBRE-LICENSE.txt`). Listing data: public pages on Housing.com and a few on homes247.in and realestateindia.com, collected December 2026.

Acknowledgement: the idea of a city-wide flat map was sparked by kairothq/flat-finder (Gurugram). Veedu is independent, with its own design, code and data.
