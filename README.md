# Gdańsk / Sacred Atlas

The history of Gdańsk through 18 churches and one regional abbey, from 1150 to today.

Live site: https://gdansk-churches.vercel.app/

This branch began as a copy of the live deployment of 21 December 2026 and now includes later fixes.
The earlier version, with its additional data and documentation, is on `main`.

## Files

| File | Purpose |
| --- | --- |
| `index.html`, `atlas.css` | Page shell and styles |
| `atlas.js` | Routing and page rendering |
| `model.js` | Sites, historical periods and stories |
| `catalogue.js` | Search, name aliases and church comparison |
| `snapshot.js` | City overview for a selected year |
| `chronicle.js` | Timeline of city events and church histories |
| `life.js` | Life story on each church page and church list below the timeline |
| `citymap.js` | Map view: year controls, details and lists |
| `geography.js` | Leaflet map with quarters, walls, gates and churches |
| `photos.js` | Wikimedia Commons photographs and credits |
| `src/data/churches.js` | Church records with sources |
| `src/data/lives.js` | Life story chapters with sources |
| `src/data/city.js` | City events with sources |
| `src/data/quarters.js` | Quarters, walls and gates with dates, outlines and sources |
| `src/data/economic.js` | Population and grain trade estimates |

## Run locally

There is no build step. The site uses JavaScript modules, so serve the folder over HTTP:

```
npx serve .
```
