import {sites,use} from './model.js'
import {populationData,grainExport} from './src/data/economic.js'
export function snapshot(year){
 const city=sites.filter(c=>!c.regional&&c.first<=year)
 const known=city.filter(c=>use(c,year)!=='unrecorded')
 const affiliations=new Map()
 for(const c of known){
  const key=use(c,year)
  if(!affiliations.has(key))affiliations.set(key,[])
  affiliations.get(key).push(c)
 }
 const nearest=series=>series.filter(p=>p.year<=year&&year-p.year<=25).at(-1)
 return {city,known,affiliations,population:nearest(populationData),grain:nearest(grainExport)}
}
export const reviewed=sites.flatMap(c=>c.events.filter(e=>e.reference).map(e=>({...e,site:c}))).sort((a,b)=>a.year-b.year)
export function overview(year,profile){
 const {city,known,affiliations,population,grain}=snapshot(year)
 const value=(p,k)=>p?'≈ '+p[k].toLocaleString('en-GB')+' ('+p.year+')':'No recent estimate'
 const around=reviewed.filter(e=>!e.site.regional).sort((a,b)=>Math.abs(a.year-year)-Math.abs(b.year-year)).slice(0,3).sort((a,b)=>a.year-b.year)
 return `<div class="jump" aria-label="Jump to year">${[1400,1500,1557,1600,1793,1920,1945,1996].map(t=>'<a href="#Home/'+t+'">'+t+'</a>').join('')}</div>
 <div class="snapshot"><section><small>Within today’s Gdańsk</small><h2>${city.length} sites in the record</h2>
 ${[...affiliations].map(([key,list])=>`<details><summary>${key} · ${list.length}</summary>${list.map(profile).join(' · ')}</details>`).join('')}
 ${city.length>known.length?'<details><summary>Affiliation unknown · '+(city.length-known.length)+'</summary>'+city.filter(s=>!known.includes(s)).map(profile).join(' · ')+'</details>':''}
 <p>These counts describe the collection. A site may have been closed or under reconstruction.</p>
 <details><summary>Population and grain trade</summary><p>Residents · ${value(population,'pop')}<br>Grain exports in tonnes · ${value(grain,'val')}</p>Unverified project estimates. Latest observation within the preceding 25 years, including the selected year.</details></section>
 <section><small>Closest dated sources</small><h2>From the records</h2>${around.map(e=>`<div class="entry"><b>${e.qualifier||(e.approx?'c. ':'')}${e.year}</b><div>${profile(e.site)}<br>${e.label} <a href="${e.reference}" aria-label="Source for ${e.year}">↗</a></div></div>`).join('')}<p><a href="#Sources/${year}">Browse all cited records →</a></p></section></div>`
}
