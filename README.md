# Gdańsk / Sacred Atlas

The history of Gdańsk through 18 churches and one regional abbey, 1150–2005.

Live site: https://gdansk-sacred-atlas-pv.freeokapi64.chatgpt.site/

This branch holds the rebuilt site, saved from the live deployment on 21 December 2026.
The earlier version, with its additional data and documentation, is on `main`.

## Files

| File | Purpose |
| --- | --- |
| `index.html`, `atlas.css` | Page shell and styles |
| `atlas.js` | Routing and page rendering |
| `model.js` | Sites, historical periods and stories |
| `catalogue.js` | Search, name aliases and church comparison |
| `snapshot.js` | City overview for a selected year |
| `geography.js` | Leaflet map |
| `photos.js` | Wikimedia Commons photographs and credits |
| `src/data/churches.js` | Church records with sources |
| `src/data/economic.js` | Population and grain trade estimates |

## Run locally

There is no build step. The site uses JavaScript modules, so serve the folder over HTTP:

```
npx serve .
```
