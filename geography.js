// The Leaflet map: today's streets, with historic quarters, walls, gates and churches for the selected year.
import {use} from './model.js'
import {quarters,walls,gates,standing} from './src/data/quarters.js'
// Which layers are switched on. Kept while moving around the site.
export const layers={quarters:true,walls:true,churches:true}
const ink='#4f4029',accent='#a03922'
export function mountMap(element,sites,year,focus,select){
 if(!element||!window.L)return
 const L=window.L,calm=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 element.classList.add('leaflet-container')
 const map=L.map(element,{scrollWheelZoom:false,zoomSnap:.5})
 const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',maxZoom:19}).addTo(map)
 let loaded=false
 // Without street tiles the outlines still work, so say what is missing instead of hiding the map.
 tiles.once('tileload',()=>{loaded=true;element.classList.remove('no-streets')})
 tiles.once('tileerror',()=>{if(!loaded)element.classList.add('no-streets')})
 for(const [name,z] of [['quarters',410],['walls',420],['gates',430],['names',440],['churches',450]])map.createPane(name).style.zIndex=z
 const drawn=L.layerGroup().addTo(map)
 const icon=(className,html,size)=>L.divIcon({className,html,iconSize:size})
 const pick=(layer,id)=>layer.on('click',()=>select(id))
 let shown
 const extent=y=>L.latLngBounds([...quarters.filter(q=>standing(q,y)).flatMap(q=>q.outline),...sites.filter(s=>s.first<=y&&s.lat<54.37).map(s=>[s.lat,s.lon])])
 map.show=(y,id)=>{
  drawn.clearLayers()
  element.classList.toggle('faded',layers.quarters||layers.walls)
  if(layers.quarters)for(const q of quarters.filter(q=>standing(q,y))){
   const chosen=q.id===id
   pick(L.polygon(q.outline,{pane:'quarters',color:chosen||q.to===y?accent:ink,weight:chosen?3.5:1.6,dashArray:q.loose?'7 6':null,fillColor:chosen?'#e09a4a':'#c59b5c',fillOpacity:chosen?.5:.32}).addTo(drawn),q.id)
   L.marker(q.label,{pane:'names',interactive:false,keyboard:false,icon:icon('quarter-name'+(chosen?' chosen':''),'<span>'+q.name+'</span>',[0,0])}).addTo(drawn)
  }
  if(layers.walls){
   for(const w of walls.filter(w=>standing(w,y)))pick(L.polyline(w.path,{pane:'walls',color:w.id===id||w.to===y?accent:ink,weight:w.id===id?7:4.5,lineJoin:'round'}).addTo(drawn),w.id)
   for(const g of gates.filter(g=>standing(g,y)))pick(L.marker(g.at,{pane:'gates',keyboard:false,zIndexOffset:g.id===id?500:0,icon:icon('gate'+(g.id===id?' chosen':''),'<i></i>',[22,22])}).bindTooltip(g.name,{direction:'top',offset:[0,-6]}).addTo(drawn),g.id)
  }
  if(layers.churches)for(const s of sites.filter(s=>s.first<=y)){
   const u=use(s,y),a=document.createElement('a')
   a.href='#Church/'+y+'/'+s.id
   a.textContent=s.shortName+' · '+u+' →'
   const marker=L.circleMarker([s.lat,s.lon],{pane:'churches',radius:s.id===id?12:9,color:'white',weight:2,fillOpacity:1,fillColor:({catholic:'#a14429',lutheran:'#285b8b',unrecorded:'#646660'})[u]||'#18524a'}).addTo(drawn)
   marker.bindTooltip(s.shortName).bindPopup(a)
   if(s.id===id&&id!==shown)marker.openPopup()
  }
  // Move only when something newly selected is out of sight.
  if(id&&id!==shown){
   const area=quarters.find(q=>q.id===id)||walls.find(w=>w.id===id),spot=gates.find(g=>g.id===id)?.at,site=sites.find(s=>s.id===id)
   const options={animate:shown!==undefined&&!calm}
   if(area&&standing(area,y)&&!map.getBounds().contains(area.outline||area.path))map.fitBounds(extent(y).extend(area.outline||area.path),{padding:[20,20],maxZoom:16,...options})
   if(spot&&!map.getBounds().contains(spot))map.setView(spot,16,options)
   if(site&&(shown!==undefined||site.lat>54.37)&&!map.getBounds().contains([site.lat,site.lon]))map.setView([site.lat,site.lon],16,options)
  }
  shown=id||''
 }
 const site=sites.find(s=>s.id===focus),spot=gates.find(g=>g.id===focus)?.at
 if(site||spot)map.setView(site?[site.lat,site.lon]:spot,16)
 else map.fitBounds(extent(year),{padding:[20,20],maxZoom:16})
 L.control.scale({imperial:false}).addTo(map)
 map.show(year,focus)
 return map
}
