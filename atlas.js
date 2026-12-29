import {figure} from './photos.js'
import {aliases,cited,compare,search} from './catalogue.js'
let query='',origin=''
import {overview,reviewed} from './snapshot.js'
import {mountMap,layers} from './geography.js'
import {cityMap,mapSources} from './citymap.js'
import {chronicle,wire} from './chronicle.js'
import {lifeStory} from './life.js'
import {cityEvents} from './src/data/city.js'
let map
function loadMap(){
 if(window.L||document.getElementById('map-lib'))return
 const base='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.'
 const css=document.createElement('link')
 css.rel='stylesheet'
 css.href=base+'css'
 const script=document.createElement('script')
 script.id='map-lib'
 script.src=base+'js'
 script.onload=()=>{if(v==='Map'&&window.L&&!map)render()}
 document.head.append(css,script)
}
import {START,END,sites,byId,use,eras,era,stories} from './model.js'
const main=document.querySelector('main'),nav=document.querySelector('nav')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
let y,v,id
const link=(page,title=page,year=y,key='',style='')=>`<a class="${style}" href="#${page}/${year}/${key}">${title}</a>`
const profile=c=>link('Church',esc(c.shortName),y,c.id)
const rows=list=>list.map(c=>`<div class=row><span>${profile(c)}</span>${c.regional?'Regional · ':''}${esc(use(c,y))}</div>`).join('')||'<p>No matching entries.</p>'
function render(){
 let [page,year,key]=location.hash.slice(1).split('/')
 // Keep the map while moving within the Map view, so it holds its position.
 const kept=map&&page==='Map'?map.getContainer():null
 if(!kept){map?.remove();map=null}
 y=Math.max(START,Math.min(END,Math.round(Number(year)||1600)))
 v=page||'Home';id=key?.replace(/[^a-z0-9,-]/gi,'')
 const c=byId.get(v==='Church'?id?.split(',')[0]:id),active=sites.filter(s=>!s.regional&&s.first<=y),e=era(y)
 nav.innerHTML=['Home','Churches','Eras','Map','Timeline','Stories'].map(p=>link(p,p,y,p==='Map'&&c?c.id:'').replace('class=""',p===v?'aria-current="page"':'')).join('')
 const pair=(id||'').split(',')
 const left=byId.get(pair[0])||byId.get('stmary'),right=byId.get(pair[1])||byId.get(left.id==='royalchapel'?'stjohn':'royalchapel')
 const panel=`<section class=panel><div><small>Gdańsk in</small><h1>${y}</h1><input aria-label="Select year" type=range min=${START} max=${END} value="${y}"></div><div><h2>${e[1]}</h2><p>${e[2]}</p>${link('Map','Explore locations →')} &nbsp; ${link('Timeline','City and churches on one timeline →')} &nbsp; ${link('Eras','All periods')} ${v!=='Home'?link('Home','City overview'):''}</div></section>`
 const title=t=>'<small>Gdańsk · '+y+'</small><h1>'+t+'</h1>'
 const tiles=stories.map(([name,date,body,keys],i)=>link('Story','<small>'+date+'</small><span></span>'+name+'<span>'+body.split(/(?<=[.?]) (?![A-Z][a-z]+’)/)[0]+'</span>',date,i,'tile')).join('')
 let html=''
 if(v==='Home')html=`<div class=hero><small>An illustrated history · ${START} to today</small><h1>Gdańsk through its churches</h1><p>Trace the city’s changing faiths, fortunes and communities through ${sites.length-1} churches and one regional abbey.</p><img src="assets/images/gdansk-panorama.png" width="1123" height="202" alt="Engraved panorama of Danzig"></div>${panel}${overview(y,profile)}<h2>Stories from the city</h2><div class=grid>${tiles}</div>`
 else if(v==='Compare')html=title('Compare churches')+panel+'<p>Affiliations are provisional. Each dated entry links to its evidence.</p>'+compare(left,right,y)
 else if(v==='Churches')html=title('Church directory')+link('Compare','Compare two churches →')+'<div class=tools><input placeholder="Name, year, event or story" aria-label="Search"><select aria-label="Origin"><option value="">All origins</option><option>parish</option><option>hospital</option><option>monastic</option></select></div><section id=results></section>'
 else if(v==='Church'&&c)html=`<article>${link('Churches','← Directory')}<h1>${esc(c.name)}</h1><p class=alias>${aliases[c.id]}</p>${figure(c)}<small>${c.regional?'Region · Pelplin':'Gdańsk'} · ${c.origin}</small><div class="tools church-tools">${link('Map','Locate on map',y,c.id,'btn')}${link('Compare','Compare churches',y,c.id,'btn')}${link('Timeline','See on the timeline',y,'','btn')}</div>${lifeStory(c,y)}<h2>Affiliation estimates</h2>${c.denomBars.map(b=>link('Church',b.start+'–'+b.until+' · '+b.type.replaceAll('_',' ')+(b.rite?' · '+b.rite:''),b.start,c.id)).join('<br>')}<h2>Related stories</h2>${stories.map(([t,date,body,keys],i)=>keys.includes(c.id)?'<p>'+link('Story',t,date,i)+'</p>':'').join('')||link('Stories','Browse the collection')}<h2>Further reading</h2>${[...new Set([...c.life.flatMap(p=>p.sources.map(s=>s[1])),...cited(c).map(e=>e.reference)])].map(u=>'<p><a href="'+esc(u)+'">'+new URL(u).hostname+' ↗</a></p>').join('')}<h2>Also of ${c.origin} origin</h2>${rows(sites.filter(s=>s!==c&&s.origin===c.origin))}</article>`
 else if(v==='Eras')html=title('Historical periods')+eras.map(([date,name,body])=>`<div class=row><b>${date}</b><span>${link('Home',name,date)}<br>${body}</span>${link('Timeline','Timeline →',date,'p'+date)}${link('Map','Map →',date)}</div>`).join('')
 else if(v==='Stories')html=title('Stories & connections')+'<div class=grid>'+tiles+'</div>'
 else if(v==='Story'&&stories[+id]){let [name,date,body,keys]=stories[+id];html=title(name)+'<article><p>'+body+'</p>'+rows(keys.map(k=>byId.get(k)))+'</article>'+panel}
 else if(v==='Timeline')html='<small>Gdańsk · '+START+' to today</small><h1 class=tl-title>The city and its churches</h1>'+chronicle(y,id,profile)
 else if(v==='Map'){
 const core=active.filter(s=>s.lat<54.37),outer=active.filter(s=>!core.includes(s))
 html=cityMap(y,id,c)+'<h2>Churches in '+y+'</h2><p class=schematic>Central Gdańsk · north up · schematic locations from the collection. Numbers correspond to the list.</p><div class=map>'+core.map((s,i)=>`<a data-u="${use(s,y)}" title="${esc(s.name)}" aria-label="${esc(s.name)}" href="#Church/${y}/${s.id}" style="left:${(s.lon-18.643)*4400}%;top:${(54.360-s.lat)*4800}%">${i+1}</a>`).join('')+'</div>'+core.map((s,i)=>'<div class=row><b>'+ (i+1)+'</b><span>'+profile(s)+'</span>'+use(s,y)+' · '+linkOSM(s)+'</div>').join('')+'<h2>Beyond the centre</h2>'+rows(outer)
 }else if(v==='Sources')html=title('Sources & methodology')+`<article>City chronology follows the <a href="https://ome-lexikon.uni-oldenburg.de/en/places/danzig-gdansk">University of Oldenburg’s historical lexicon</a>. Church records, illustrations and numerical series come from <a href="https://github.com/vdovic/claude-code-gdansk-experiment">Pavlo Vdovych’s original collection</a>. Individual claims remain provisional. Dates on the schematic indicate the earliest recorded affiliation or cornerstone, not confirmed continuous use. Overlapping dates may indicate shared worship or a transition within a year. The earlier wooden church attributed to 1243 remains unverified and is excluded from the St Mary’s timeline. Dates given as ranges indicate the period covered by the source.</article>`
 else{v='Page not found';html=title(v)+'<p>This address does not match any page in the atlas.</p><p>'+link('Home','City overview')+' &nbsp; '+link('Churches','Church directory')+'</p>'}
 if(v==='Sources')html+='<p>Polish and German search aliases include translations. Affiliation bands are working estimates. Affiliations of the Gdańsk churches that continue to today were checked in December 2026 against the <a href="https://gcatholic.org/churches/local/gdan0">GCatholic listing</a>, the <a href="https://www.diecezja.gda.pl/content/przewodnik-pielgrzyma.pdf">Archdiocese of Gdańsk’s 2026 pilgrim guide</a> and, for Corpus Christi, a <a href="https://gdansk.gosc.pl/doc/7328911.Tydzien-Modlitw-o-Jednosc-Chrzescijan-Modlitwa-u-polskokatolikow">2022 report of Polish Catholic worship</a>. Photographs are resized copies. Each caption links to the original. Only entries linked to a source appear in profile chronologies. A citation identifies the source used. Where accounts disagree, compare the linked accounts.</p><p>Each church page tells its story in chapters. The chapters are short summaries written for this atlas in December 2026, and every one names the sources it rests on. About two thirds draw on Polish Wikipedia, mostly alongside another source. Treat it as a starting point, not a final authority. Where a chapter could follow either of two dates, the text gives both.</p>'+'<h2>'+sites.flatMap(s=>s.life).length+' life story chapters</h2>'+sites.map(s=>`<details><summary><b>${s.life.length}</b>${esc(s.shortName)}</summary>${s.life.map(p=>`<div class=entry><b>${p.years}</b><div>${link('Church',esc(p.title),p.from,s.id+',story')}<br>${p.sources.map(([name,url])=>`<a href="${esc(url)}">${esc(name)} ↗</a>`).join(' · ')}</div></div>`).join('')}</details>`).join('')+'<h2>'+reviewed.length+' cited records</h2>'+reviewed.map(a=>`<div class=entry><b>${a.qualifier||(a.approx?'c. ':'')}${a.year}</b><div>${link('Church',esc(a.site.shortName),a.year,a.site.id)} · ${esc(a.label)}<br><a href="${a.reference}">${new URL(a.reference).hostname} ↗</a></div></div>`).join('')+mapSources(y)+'<h2>'+cityEvents.length+' city events</h2><p>These entries appear above the churches on the timeline.</p>'+cityEvents.map(a=>`<div class=entry><b>${a.approx?'c. ':''}${a.year}${a.end?'–'+a.end:''}</b><div>${link('Timeline',esc(a.label),a.year,a.id)}<br><a href="${a.reference}">${new URL(a.reference).hostname} ↗</a></div></div>`).join('')
 main.innerHTML=html
 if(kept)main.querySelector('#street').replaceWith(kept)
 for(const img of main.querySelectorAll?.('figure img')||[]){
   img.onerror=()=>{img.hidden=true;img.closest('figure').classList.add('unavailable')}
   if(img.complete&&!img.naturalWidth)img.onerror()
 }
 if(typeof document.getElementById==='function'){
 document.getElementById('brand').href='#Home/'+y
 document.getElementById('sources').href='#Sources/'+y
 document.getElementById('find').href='#Churches/'+y
 }
 if(v==='Map'&&document.head)loadMap()
 if(v==='Map'&&typeof window!=='undefined'&&window.L){
 if(kept){map.invalidateSize(false);map.show(y,id)}
 else map=mountMap(main.querySelector('#street'),sites.filter(s=>!s.regional),y,id,key=>{location.hash='Map/'+y+'/'+key})
 }
 if(v==='Map')for(const box of main.querySelectorAll?.('[data-layer]')||[])box.onchange=()=>{layers[box.dataset.layer]=box.checked;map?.show(y,id)}
 document.title=(c?.shortName||v)+' · Gdańsk Sacred Atlas'
 if(v==='Timeline'){wire(main,y,id,hash=>{history.replaceState(null,'',hash);redraw()});return}
 const slider=main.querySelector('[type=range]')
 if(slider&&slider.insertAdjacentHTML){
 slider.insertAdjacentHTML('afterend','<input class="yearbox" type="number" aria-label="Exact year" min="'+START+'" max="'+END+'" value="'+y+'">')
 slider.nextElementSibling.onchange=ev=>{slider.value=ev.target.value||y;slider.onchange()}
 }
 if(slider)slider.oninput=()=>{main.querySelector('.panel h1,.cm-year').textContent=slider.value;if(v==='Map')map?.show(+slider.value,id)}
 if(slider)slider.onchange=()=>{history.replaceState(null,'','#'+v+'/'+slider.value+'/'+(id||''));render();main.querySelector('[type=range]').focus({preventScroll:true})}
 if(v==='Compare'&&main.querySelectorAll){
 const [a,b]=main.querySelectorAll('.compare select')
 a.onchange=b.onchange=()=>{location.hash='Compare/'+y+'/'+a.value+','+b.value}
 }
 if(v==='Churches'){const input=main.querySelector('input'),select=main.querySelector('select');input.value=query;select.value=origin
 input.oninput=select.onchange=()=>{
 query=input.value;origin=select.value
 const found=search(query,origin)
 main.querySelector('#results').innerHTML=found.stories.map(t=>'<p>'+link('Story',t[0],t[1],stories.indexOf(t))+'</p>').join('')+found.eras.map(t=>'<p>'+link('Home',t[1],t[0])+'</p>').join('')+['Gdańsk','Region'].map((name,i)=>'<h2>'+name+'</h2>'+found.churches.filter(c=>+c.regional===i).map(c=>`<div class="row record"><span>${profile(c)}<br>${aliases[c.id]}</span>${link('Compare','Compare',y,c.id)}</div>`).join('')).join('')+(!found.churches.length?'<p>No matching churches. Try another spelling or clear the origin filter.</p>':'')
 };input.oninput()}
}
function linkOSM(c){return '<a href="https://www.openstreetmap.org/?mlat='+c.lat+'&mlon='+c.lon+'#map=17/'+c.lat+'/'+c.lon+'">Street map ↗</a>'}
// Moving within the timeline or the map keeps it where it was on screen and returns focus to the control used.
function redraw(){
 const part=['.tl','.cm'].find(p=>main.querySelector(p)),before=main.querySelector(part||'.tl')?.getBoundingClientRect().top,used=document.activeElement
 const step=used?.dataset?.step,label=used?.getAttribute?.('aria-label'),control=used?.id
 render()
 const chart=part&&main.querySelector(part)
 if(v==='Church'&&toChapter())return
 if(before===undefined||!chart)return scrollTo(0,0)
 // A quarter or gate chosen from the lists below brings the map back into view.
 if(part==='.cm'&&main.querySelector('#street').getBoundingClientRect().bottom<80)return chart.scrollIntoView()
 if(before<innerHeight)scrollBy(0,chart.getBoundingClientRect().top-before)
 const again=step?main.querySelector('[data-step="'+step+'"]')||main.querySelector('[data-step]'):control?document.getElementById(control):label&&[...main.querySelectorAll('.tl [aria-label]')].find(a=>a.getAttribute('aria-label')===label)
 again?.focus({preventScroll:true})
}
function toChapter(){
 const head=location.hash.endsWith(',story')&&main.querySelector('.chapter.now h3')
 if(!head)return false
 head.closest('.chapter').scrollIntoView()
 head.focus({preventScroll:true})
 return true
}
main.onclick=ev=>{const a=ev.target.closest?.('a');if(a&&a.getAttribute('href')===location.hash&&toChapter())ev.preventDefault()}
window.onhashchange=redraw
render()
if(main.querySelector)toChapter()
if(window.addEventListener)window.addEventListener('load',()=>{if(v==='Map'&&!map&&window.L)render()})
