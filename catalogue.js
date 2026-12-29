import {sites,use,chapterAt,stories,eras} from './model.js'
export const aliases={
 stmary:'Bazylika Mariacka · Marienkirche',
 stcatherine:'Św. Katarzyny · Katharinenkirche',
 stnicolaus:'Św. Mikołaja · Nikolaikirche',
 stpeterpaul:'Św. Piotra i Pawła · Peter-und-Paul-Kirche',
 sttrinity:'Świętej Trójcy · Trinitatiskirche',
 stbrigid:'Św. Brygidy · Brigittenkirche',
 stjohn:'Św. Jana · Johanniskirche',
 stbartholomew:'Św. Bartłomieja · Bartholomäuskirche',
 stbarbara:'Św. Barbary · Barbarakirche',
 stelizabeth:'Św. Elżbiety · Elisabethkirche',
 stcorpus:'Bożego Ciała · Heilig-Leichnam-Kirche',
 stjoseph:'Św. Józefa · Josephskirche',
 oliwa:'Archikatedra Oliwska · Dom zu Oliva',
 immaculate:'Niepokalanego Poczęcia NMP · Unbefleckte Empfängnis',
 royalchapel:'Kaplica Królewska · Königliche Kapelle',
 stjames:'Św. Jakuba · Jakobikirche',
 sacredheart:'Najświętszego Serca Jezusowego · Herz-Jesu-Kirche',
 mater:'Matki Odkupiciela · Lutherkirche',
 pelplin:'Katedra w Pelplinie · Dom zu Pelplin'
}
export const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('ł','l').replace(/[^a-z0-9]/g,'')
export const cited=c=>c.events.filter(e=>e.reference)
export function search(q,origin){
 const term=fold(q),has=s=>fold(s).includes(term)
 return {churches:sites.filter(c=>(!origin||origin===c.origin)&&has([c.name,c.shortName,aliases[c.id],...cited(c).map(e=>[e.year,e.label,e.detail]),c.life.map(p=>[p.title,p.text])])),stories:term&&!origin?stories.filter(s=>has(s.slice(0,3))):[],eras:term&&!origin?eras.filter(has):[]}
}
export function compare(first,second,y){
 const options=key=>sites.map(c=>'<option value="'+c.id+'" '+(c.id===key?'selected':'')+'>'+c.shortName+'</option>').join('')
 const chapter=(c,p)=>p?`<p><b><a href="#Church/${y}/${c.id},story">${p.title}</a></b> · ${p.years}<br>${p.text}</p>`:''
 const cols=[first,second].map((c,i)=>`<section><label>Church ${i+1}<select aria-label="Church ${i+1}">${options(c.id)}</select></label><p>${aliases[c.id]}</p><small>${c.origin} · ${y}</small><h2>${use(c,y)}</h2>${chapter(c,chapterAt(c,y))}<a href="#Church/${y}/${c.id}">Full profile →</a>${cited(c).map(e=>`<p><b>${e.qualifier||(e.approx?'c. ':'')}${e.year}</b> · <a href="${e.reference}">${e.label}</a></p>`).join('')}</section>`)
 return '<div class="snapshot compare">'+cols.join('')+'</div>'
}
