// The Map view: year controls above the map, details beside it and lists of quarters and gates below.
import {START,END,era,use} from './model.js'
import {quarters,walls,gates,changes,standing,bases,missing} from './src/data/quarters.js'
import {layers} from './geography.js'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const everything=[...quarters.map(a=>({...a,kind:'Quarter'})),...walls.map(a=>({...a,kind:'Town walls'})),...gates.map(a=>({...a,kind:'Gate or tower'}))]
const href=(y,id='')=>'#Map/'+y+'/'+id
const count=(n,one,many)=>n+' '+(n===1?one:many)
const source=a=>`<a href="${esc(a.reference)}">Source ↗</a>${a.alternative?` &nbsp; <a href="${esc(a.alternative)}">Compare source ↗</a>`:''}`
const c=a=>(a.approx&&!a.end?'c. ':'')+a.year
function step(y,direction){
 const next=direction<0?changes.findLast(a=>a.year<y):changes.find(a=>a.year>y)
 return next?`<a class=btn data-step="${direction}" href="${href(next.year,next.id)}" aria-label="${direction<0?'Earlier':'Later'} change, ${next.year}: ${esc(next.text)}">${direction<0?'← '+next.year:next.year+' →'}</a>`:'<span></span>'
}
function card(y,id,site){
 const a=everything.find(a=>a.id===id)
 if(site)return `<small>Church</small><h2>${esc(site.name)}</h2><p>${y} · ${esc(use(site,y))}</p><p><a href="#Church/${y}/${site.id}">Open its history →</a></p><p><a href="https://www.openstreetmap.org/?mlat=${site.lat}&mlon=${site.lon}#map=17/${site.lat}/${site.lon}">Street map ↗</a></p>`
 if(a){
  const away=standing(a,y)?'':`<p class=cm-away>Not on the map in ${y}. <a href="${href(Math.max(START,y<a.from?a.from:a.to),a.id)}">Go to ${y<a.from?a.from:a.to} →</a></p>`
  return `<small>${a.kind}</small><h2>${esc(a.name)}</h2><p class=cm-native>${esc(a.native||'')}</p>${away}<p><b>${esc(a.when)}</b></p><p>${esc(a.detail)}</p>${a.basis?`<p class=cm-basis>Outline: ${bases[a.basis][0].toLowerCase()+bases[a.basis].slice(1)}</p>`:''}<p>${source(a)}</p><p><a href="${href(y)}">Clear selection</a></p>`
 }
 const q=quarters.filter(a=>standing(a,y)).length,g=gates.filter(a=>standing(a,y)).length
 return `<small>On the map</small><h2>Gdańsk in ${y}</h2><p>${[count(q,'quarter','quarters'),g&&count(g,'gate or tower','gates and towers')].filter(Boolean).join(' and ')}.</p>${y<=missing.until?`<p>${missing.text} <a href="${missing.reference}">Source ↗</a></p>`:''}<p>Select a quarter, wall or gate to read about it.</p><p><a href="#Timeline/${y}/">${y} on the timeline →</a></p>`
}
export function cityMap(y,id,site){
 const latest=changes.findLast(a=>a.year<=y),now=latest?.year===y
 const row=a=>`<div class=row><span><a href="${href(y,a.id)}" ${a.id===id?'aria-current=true':''}>${esc(a.name)}</a><br>${esc(a.native)}</span>${esc(a.when)}</div>`
 const q=quarters.filter(a=>standing(a,y)),g=gates.filter(a=>standing(a,y))
 return `<small>Gdańsk · ${era(y)[1]}</small><h1 class=tl-title>The city on the map</h1>
<section class=cm>
<div class=cm-bar><b class=cm-year>${y}</b><input aria-label="Select year" type=range min=${START} max=${END} value="${y}"></div>
<div class=cm-steps>${step(y,-1)}<p aria-live=polite>${latest?(now?'<b>'+c(latest)+'</b> ':'Last change, <b>'+c(latest)+'</b>: ')+esc(latest.text):'The first change comes in 1308'}</p>${step(y,1)}</div>
<div class=cm-grid><div id=street></div><aside class=cm-card>${card(y,id,site)}</aside></div>
<div class=cm-key><label><input type=checkbox data-layer=quarters ${layers.quarters?'checked':''}> <i class=sw-quarter></i>Quarters</label><label><input type=checkbox data-layer=walls ${layers.walls?'checked':''}> <i class=sw-wall></i>Walls and gates</label><label><input type=checkbox data-layer=churches ${layers.churches?'checked':''}> Churches</label></div>
<p class=key><span>Catholic</span><span>Lutheran</span><span>Other or shared</span><span>Unknown</span></p>
<p class=cm-note>The background shows today’s streets. Dashed outlines are approximate. <a href="#Sources/${y}">How the outlines were made</a></p>
</section>
<h2>Quarters in ${y}</h2>${q.map(row).join('')||'<p>No quarters are drawn for this year.</p>'}${g.length?`<details class=cm-gates><summary>${count(g.length,'gate or tower','gates and towers')} in ${y}</summary>${g.map(row).join('')}</details>`:''}`
}
export const mapSources=y=>`<h2>${quarters.length+walls.length+gates.length} quarters, walls and gates</h2><p>The outlines of the Old Town, Old Suburb, castle and Osiek are traced from <a href="https://medievalheritage.eu/en/main-page/heritage/poland/gdansk-city-defensive-walls/">J. Stankiewicz’s plan of the city around 1520</a>. The plan was matched to 29 towers, gates and churches whose positions are known today. When each was left out in turn, the plan placed it within 20 m, and typically within 10 m. The Main Town outline joins towers and gates directly. The Young Town outline follows <a href="https://www.trojmiasto.pl/historia/Granice-Mlodego-Miasta-odnalezione-n214682.html">Tomasz Larczyński’s proposal of 2026</a>. Długie Ogrody and the Lower Town are rough guides. Positions of streets, towers and Granary Island come from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</p><p>If a source gives only a century or part of one, the entry appears on the map from the middle of that period.</p>`+everything.map(a=>`<div class=entry><b>${a.from}</b><div><a href="${href(Math.max(START,a.from),a.id)}">${esc(a.name)}</a> · ${esc(a.when)}<br>${[a.reference,a.alternative].filter(Boolean).map(u=>`<a href="${esc(u)}">${new URL(u).hostname} ↗</a>`).join(' &nbsp; ')}</div></div>`).join('')
