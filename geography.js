import {use} from './model.js'
export function mountMap(element,sites,year,focus){
 if(!element||!window.L)return
 const L=window.L
 element.classList.add("leaflet-container");const map=L.map(element,{scrollWheelZoom:false})
 const layer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',maxZoom:19})
 let loaded=false
 layer.once('tileload',()=>{loaded=true})
 layer.once('tileerror',()=>{if(!loaded) element.hidden=true})
 layer.addTo(map)
 const points=[]
 for(const s of sites){
  const pos=[s.lat,s.lon],u=use(s,year)
  const marker=L.circleMarker(pos,{radius:10,color:'white',weight:2,fillOpacity:1,fillColor:({catholic:'#a14429',lutheran:'#285b8b',unrecorded:'#646660'})[u]||'#18524a'}).addTo(map)
  const a=document.createElement('a')
  a.href='#Church/'+year+'/'+s.id
  a.textContent=s.shortName+' · '+u+' →'
  marker.bindTooltip(s.shortName).bindPopup(a)
  if(s.id===focus)points.push(marker)
 }
 const centre=sites.filter(s=>s.lat<54.37)
 if(points.length){map.setView(points[0].getLatLng(),16);points[0].openPopup()}
 else if(centre.length)map.fitBounds(centre.map(s=>[s.lat,s.lon]),{padding:[30,30],maxZoom:15})
 else map.setView([54.35,18.65],11)
 L.control.scale().addTo(map)
 return map
}
