// The Timeline view: city periods and events above, church histories below, on one scale.
import {START,END,sites,use,eras} from './model.js'
import {reviewed} from './snapshot.js'
import {livesIn} from './life.js'
import {lanes,cityEvents} from './src/data/city.js'
const PLOT=730 // narrowest plot width in pixels, used to decide which labels fit
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const periods=eras.map(([start,name,body],i)=>({start,end:eras[i+1]?.[0]??END,name,body}))
const last=e=>e.end??e.year
const when=e=>(e.approx?'c. ':'')+e.year+(e.end?'–'+e.end:'')
const span=(a,b)=>a===b?String(a):a+'–'+(b>=END?'today':b)
export function read(y,id){
 const parts=(id||'').split(',')
 const period=periods.find(p=>parts.includes('p'+p.start)),event=cityEvents.find(e=>parts.includes(e.id))
 let from=START,to=END
 if(period){
  const pad=Math.max(5,(40-(period.end-period.start))/2)
  from=Math.max(START,Math.floor(period.start-pad));to=Math.min(END,Math.ceil(period.end+pad))
 }
 const year=Math.max(from,Math.min(to,y))
 let moment
 if(event)moment={kind:lanes.find(l=>l[0]===event.lane)[1],when:when(event),title:event.label,body:event.detail,reference:event.reference,a:event.year,b:last(event),until:Math.min(END,last(event)+10)}
 else if(period&&year===period.start)moment={kind:'Period',when:span(period.start,period.end),title:period.name,body:period.body,a:period.start,b:period.end,until:period.end}
 else{
  const now=periods.filter(p=>p.start<=year).at(-1)
  moment={kind:'Year',when:String(year),title:now.name,body:now.body,a:year,b:year,since:Math.max(START,year-5),until:Math.min(END,year+5)}
 }
 moment.since??=moment.a
 return {period,event,from,to,year,moment}
}
const href=(year,...keys)=>'#Timeline/'+year+'/'+keys.filter(Boolean).join(',')
function step(state,direction){
 const {period,event,from,to,year}=state,list=cityEvents
 const at=event?list.indexOf(event)+direction:direction>0?list.findIndex(e=>e.year>year):list.findLastIndex(e=>e.year<year)
 const next=list[at]
 if(!next)return ''
 // Stay zoomed while the next event is in view, otherwise return to the whole history.
 const keep=period&&next.year>=from&&next.year<=to
 return `<a class=btn data-step="${direction}" href="${href(next.year,keep&&'p'+period.start,next.id)}">${direction<0?'← Earlier event':'Later event →'}</a>`
}
export function chronicle(y,id,profile){
 const state=read(y,id),{period,event,from,to,year,moment}=state
 const x=t=>100*(t-from)/(to-from+1),px=years=>years/(to-from+1)*PLOT
 const zoom=period&&'p'+period.start
 const inside=e=>e.year>=moment.since&&e.year<=moment.until
 const records=reviewed.filter(inside)
 const entry=e=>`<li><b>${e.qualifier||(e.approx?'c. ':'')+e.year}</b><span>${profile(e.site)} · ${esc(e.label)} <a href="${esc(e.reference)}" aria-label="Source for ${esc(e.label)}">↗</a></span></li>`
 const following=reviewed.find(e=>e.year>moment.until)
 const known=sites.filter(s=>s.first<=moment.b).length
 const list=records.length?`<ul>${records.slice(0,4).map(entry).join('')}</ul>${records.length>4?`<details><summary>Show ${records.length-4} more</summary><ul>${records.slice(4).map(entry).join('')}</ul></details>`:''}`:`<p>No dated church records in these years.</p>${following?'<p>The next one:</p><ul>'+entry(following)+'</ul>':''}`
 const ticks=[]
 const every=[1,2,5,10,20,50,100].find(n=>px(n)>=58)||100
 for(let t=Math.ceil(from/every)*every;t<=to;t+=every)ticks.push(t)
 const shown=periods.filter(p=>p.end>from&&p.start<to)
 const strip=shown.map(p=>{
  const a=Math.max(p.start,from),b=Math.min(p.end,to),room=px(b-a)
  const name=room>=p.name.length*5.9+12?p.name:room>=36?p.start:''
  return `<a href="${href(p.start,'p'+p.start)}" title="${esc(p.name)}, ${span(p.start,p.end)}" aria-label="${esc(p.name)}, ${span(p.start,p.end)}" ${p===period?'aria-current=true':''} style="left:${x(a)}%;width:${x(b===to?b+1:b)-x(a)}%">${esc(name)}</a>`
 }).join('')
 const lane=([key,name])=>{
  const ends=[]
  const items=cityEvents.filter(e=>e.lane===key&&last(e)>=from&&e.year<=to).map(e=>{
   const at=px(e.year-from),width=Math.max(14,px(last(e)-e.year+1))
   let level=ends.findIndex(end=>at-end>=8);if(level<0)level=ends.length
   ends[level]=at+width
   return {e,at,width,level}
  })
  return `<div class=tl-line><span class=tl-name>${name}</span><div class="tl-plot tl-lane" style="height:${Math.max(1,ends.length)*22}px">${items.map(i=>{
   const next=items.find(o=>o.level===i.level&&o.at>i.at),room=(next?next.at:PLOT)-i.at-i.width
   const label=room>=i.e.label.length*6.4+14
   return `<a class="tl-event${label?' named':''}${x(i.e.year)>62?' flip':''}" ${i.e===event?'aria-current=true':''} href="${href(i.e.year,zoom,i.e.id)}" aria-label="${when(i.e)}: ${esc(i.e.label)}" data-tip="${when(i.e)} · ${esc(i.e.label)}" style="left:${Math.max(0,x(i.e.year))}%;top:${i.level*22}px"><i style="width:${i.e.end?`max(14px,${x(Math.min(to,last(i.e))+1)-x(Math.max(from,i.e.year))}cqw)`:'14px'}" class="${i.e.end?'long':''}"></i>${label?'<span data-when="'+when(i.e)+' · ">'+esc(i.e.label)+'</span>':''}</a>`
  }).join('')}</div></div>`
 }
 const row=s=>{
  const bars=s.denomBars.filter(b=>b.end>=from&&b.start<=to).map(b=>{
   const a=Math.max(b.start,from),z=Math.min(b.end,to),name=b.type.replaceAll('_',' ')
   const split=s.id==='stmary'&&b.type==='lutheran'&&a<1572
   return `<span data-u="${b.type}" class="${split?'split':''}" title="${esc(name+(b.rite?' · '+b.rite:''))} ${b.start}–${b.until}" style="left:${x(a)}%;width:${x(z+1)-x(a)}%">${!split&&px(z-a)>=name.length*6.6+12?name[0].toUpperCase()+name.slice(1):''}</span>`
  }).join('')
  const shared=s.id==='stmary'&&from<1572&&to>1571?`<span data-u=lutheran title="lutheran 1572–1945" style="left:${x(1572)}%;width:${x(Math.min(1945,to)+1)-x(1572)}%">${px(Math.min(1945,to)-1572)>=66?'Lutheran':''}</span>`:''
  const dots=reviewed.filter(e=>e.site===s&&e.year>=from&&e.year<=to).map(e=>`<i class="${inside(e)?'on':''}" title="${e.year} · ${esc(e.label)}" style="left:${x(e.year)}%"></i>`).join('')
  const begun=Math.max(s.first,from)
  return `<div class="tl-line tl-church"><span class=tl-name><a href="#Church/${year}/${s.id}">${esc(s.shortName.replace(/ \(.*\)/,''))}</a><em>${s.first>year?'not yet recorded':use(s,year)==='unrecorded'?'affiliation unknown':esc(use(s,year))}</em></span><div class=tl-plot>${begun<=to?`<div class=tl-track style="left:${x(begun)}%"></div>`:''}${bars}${shared}${dots}</div></div>`
 }
 const grid=shown.filter(p=>p.start>from).map(p=>`linear-gradient(#cfccbd,#cfccbd) ${x(p.start)}% 0/1px 100% no-repeat`).join(',')||'none'
 const a=x(Math.max(from,moment.a)),width=Math.max(.35,x(Math.min(to,moment.b)+1)-a)
 return `<p>Pick a city event, a period or a year. The gold band runs through every church, so you can see what each one was going through at that moment. Below the chart, every church links to the chapter of its life story for that year.</p>
 <div class="tools tl-tools"><label>Period <select id=period><option value="">Whole history</option>${periods.map(p=>`<option value="${p.start}" ${p===period?'selected':''}>${span(p.start,p.end)} · ${esc(p.name)}</option>`).join('')}</select></label>${period?`<a class=btn href="${href(year,event?.id)}">Show whole history</a>`:''}<span class=tl-steps>${step(state,-1)}${step(state,1)}</span></div>
 <section class=moment aria-live=polite><div><small>${moment.kind}</small><p class=moment-when>${moment.when}</p><h2>${esc(moment.title)}</h2><p>${esc(moment.body)}</p>${moment.reference?`<p><a href="${esc(moment.reference)}">View source ↗</a></p>`:''}</div>
 <div><small>In the churches, ${span(moment.since,moment.until)}</small>${list}<p class=moment-note>${known} of the ${sites.length} churches were in the record by ${Math.min(moment.b,END)}. Sharing a date does not mean one event caused the other.</p></div></section>
 <div class=tl style="--band:${a}%;--band-width:${width}%;--grid:${grid}">
 <div class=tl-head>
 <div class=tl-line><span class=tl-name>Year</span><div class="tl-plot tl-axis">${ticks.map(t=>`<span style="left:${x(t)}%">${t}</span>`).join('')}</div></div>
 <div class=tl-line><span class=tl-name>Period</span><div class="tl-plot tl-strip">${strip}</div></div>
 ${lanes.map(lane).join('')}
 <div class=tl-line><label class=tl-name for=tl-year>Drag to <output>${year}</output></label><div class="tl-plot tl-slide"><input id=tl-year type=range min=${from} max=${to} value=${year}></div></div>
 </div>
 ${[...sites].sort((p,q)=>p.regional-q.regional).map(row).join('')}
 </div>
 <p class="key tl-key"><span>Catholic</span><span>Lutheran</span><span>Calvinist</span><span>Other</span></p>
 <p>Dots mark dated church records. A pale stretch means the affiliation is unknown. The split band at St Mary’s records shared worship. Pelplin lies outside Gdańsk. <a href="#Compare/${year}/">Compare two churches side by side →</a></p>
 ${livesIn([...sites].sort((p,q)=>p.regional-q.regional),year)}`
}
export function wire(main,y,id,go){
 const {period,from,to}=read(y,id),chart=main.querySelector('.tl'),slider=main.querySelector('#tl-year')
 const zoom=period?'p'+period.start:''
 main.querySelector('#period').onchange=ev=>{location.hash=ev.target.value?href(ev.target.value,'p'+ev.target.value):href(y)}
 slider.oninput=()=>{
  main.querySelector('output').textContent=slider.value
  chart.style.setProperty('--band',100*(slider.value-from)/(to-from+1)+'%')
  chart.style.setProperty('--band-width','.35%')
 }
 slider.onchange=()=>go(href(slider.value,zoom))
 // On narrow screens the chart scrolls sideways: bring the chosen moment into view.
 const plot=main.querySelector('.tl-axis')
 if(chart.scrollWidth>chart.clientWidth)chart.scrollLeft=plot.offsetLeft+parseFloat(chart.style.getPropertyValue('--band'))/100*plot.offsetWidth-chart.clientWidth*.6
}
