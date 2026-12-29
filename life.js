// The life story on a church page: chapters in order, each followed by the dated records that fall within it.
import {use,chapterAt} from './model.js'
import {cited} from './catalogue.js'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const plural=(n,word)=>n+' '+word+(n===1?'':'s')
// The ",story" part of the address opens the page at the chapter for that year.
export const storyLink=(c,year,text)=>`<a href="#Church/${year}/${c.id},story">${text}</a>`
export const affiliation=(c,y)=>c.first>y?'no recorded affiliation yet':use(c,y)==='unrecorded'?'affiliation unknown':use(c,y).replace(/\b[a-z]/g,l=>l.toUpperCase())
const record=(c,e)=>`<details><summary><b>${e.qualifier||(e.approx?'c. ':'')}${e.year}</b>${esc(e.label||e.type)}<em>${e.status==='disputed'?'Sources differ':e.status==='estimated'?'Approximate':'Source'}</em></summary><p>${esc(e.detail)}</p><a href="${esc(e.reference)}">View source ↗</a> · ${e.alternative?`<a href="${esc(e.alternative)}">Compare source ↗</a> · `:''}<a href="#Map/${Math.floor(e.year)}/${c.id}">Explore this year</a></details>`
export function lifeStory(c,y){
 const now=chapterAt(c,y),records=cited(c)
 const chapter=p=>`<section class="chapter${p===now?' now':''}"><p class=chapter-years>${p.years}${p===now?`<span>includes ${y}</span>`:''}</p><h3 tabindex=-1>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class=chapter-links>Sources: ${p.sources.map(([name,url])=>`<a href="${esc(url)}">${esc(name)} ↗</a>`).join(' · ')}<br><a href="#Timeline/${p.from}/">Gdańsk in ${p.from} on the timeline →</a></p>${records.filter(e=>e.year>=p.from&&(p.last||e.year<p.until)).map(e=>record(c,e)).join('')}</section>`
 return `<h2 class=life-title>Life story</h2><p class=life-now>In ${y}: ${now?storyLink(c,y,esc(now.title)):'the story has not begun'} · ${esc(affiliation(c,y))}</p>
 <div class="jump chapters" role=navigation aria-label="Chapters by starting year">${c.life.map(p=>`<a href="#Church/${p.from}/${c.id},story" title="${esc(p.title)}" ${p===now?'aria-current=true':''}>${p.from}</a>`).join('')}</div>
 <p class=life-count>${plural(c.life.length,'chapter')} and ${plural(records.length,'dated record')}. Each one names its sources.</p>
 <div class=life>${c.life.map(chapter).join('')}</div>`
}
// Below the timeline chart: the chapter every church was in during the selected year.
export function livesIn(sites,y){
 const begun=sites.filter(c=>c.first<=y),later=sites.filter(c=>c.first>y)
 return `<h2>Each church in ${y}</h2><div class=lives>${begun.map(c=>{
  const p=chapterAt(c,y)
  return `<a href="#Church/${y}/${c.id},story"><small>${esc(c.shortName.replace(/ \(.*\)/,''))}</small><b>${esc(p.title)}</b><span>${p.years}</span></a>`
 }).join('')}</div>${later.length?`<p>Not yet recorded: ${later.map(c=>esc(c.shortName.replace(/ \(.*\)/,''))).join(', ')}.</p>`:''}`
}
