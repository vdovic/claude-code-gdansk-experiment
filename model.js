import {churches} from './src/data/churches.js'
import {lives} from './src/data/lives.js'
export const START=1150,END=2026
// Chapters run until the next one begins, the last one until today.
const life=id=>lives[id].map((p,i,all)=>({...p,until:all[i+1]?.from??END,last:i===all.length-1,years:p.from+'–'+(all[i+1]?.from??'today')}))
// An affiliation with no end date continues to the present.
export const sites=churches.map(c=>({...c,denomBars:c.denomBars.map(b=>({...b,end:b.end??END,until:b.end??'today'})),regional:c.id==='pelplin',life:life(c.id),events:[...c.events].sort((a,b)=>a.year-b.year),first:Math.min(...c.denomBars.map(b=>b.start),c.cornerstoneYear||Infinity)})).sort((a,b)=>a.first-b.first)
export const byId=new Map(sites.map(c=>[c.id,c]))
export const chapterAt=(c,y)=>c.life.filter(p=>p.from<=y).at(-1)
export function use(c,y){
 const spans=c.denomBars.filter(b=>b.start<=y&&y<=b.end)
 return spans.map(b=>b.type.replaceAll('_',' ')+(b.rite?' · '+b.rite:'')).join(' / ')||'unrecorded'
}
export const eras=[
[1150,'The ducal port','Begin with Oliwa. A monastery beyond the centre offers a different starting point from the parish churches beside the port.'],
[1308,'The Teutonic city','Under the Teutonic Order, several urban centres developed side by side. Compare the parish churches of the Main Town and the Old Town.'],
[1454,'Privileges and trade','Gdańsk sided with the Polish Crown in 1454. Follow the decades of construction that continued beyond the war and the settlement of 1466.'],
[1525,'A divided city','Reform reached different churches at different times. Compare the entries for St Mary’s and St Nicholas’ before treating a royal privilege as a local date of change.'],
[1557,'Faith and civic power','Under the Polish Crown, Lutheran worship took root in major parish churches. Catholic communities retained a presence. Look for the different histories of parish and monastic buildings.'],
[1772,'A border around the city','The First Partition changed the city’s hinterland. Gdańsk itself remained outside Prussia until 1793.'],
[1793,'Prussian annexation','Annexation ended the city’s relationship with the Polish Crown. Follow the sites through the approaching Napoleonic wars.'],
[1807,'The first Free City','The Napoleonic Free City was short-lived. Look for wartime damage and changes in the use of church buildings.'],
[1814,'Prussian rule returns','Compare the dissolution of religious houses with the growth of parishes in Wrzeszcz later in the century.'],
[1918,'Between political orders','The end of the war and the creation of the Free City were separate events. The transition lasted into 1920.'],
[1920,'Free City of Danzig','The Free City under League of Nations protection had a different political status from its Napoleonic predecessor. Explore the histories of Oliwa and Wrzeszcz.'],
[1939,'War and occupation','Nazi Germany annexed the Free City. Read the local accounts of persecution and wartime damage separately for each community.'],
[1945,'A city rebuilt','Population displacement and reconstruction reshaped the city. Transfer of a building, restoration and renewed worship often took place years apart.'],
[1989,'New uses for old spaces','Follow the changing roles of churches in the city after 1989. St John’s offers a starting point for exploring cultural and religious use together.']]
export const era=y=>eras.filter(e=>e[0]<=y).at(-1)
export const stories=[
['One square, two traditions',1685,'Why build a chapel next to the largest church in town? Read the Royal Chapel’s foundation alongside the history of worship at St Mary’s. Their proximity makes a confessional divide visible on a single street.',['royalchapel','stmary']],
['Who cared for travellers?',1500,'The word hospital once covered forms of shelter and care that extended beyond medicine. Compare these three foundations and look for the groups each served.',['stjames','stelizabeth','stcorpus']],
['What does it mean to rebuild?',1955,'A roof, a congregation and a consecration each have their own chronology. Compare the first post-war entries for three churches and trace how long each recovery took.',['stmary','stjohn','stbrigid']],
['Two Cistercian landscapes',1450,'Follow the Cistercians beyond the city limits. Compare the construction histories of Oliwa and Pelplin and look for the moment each acquired cathedral status.',['oliwa','pelplin']],
['A new home after Lviv',1946,'The Capuchins received St James after losing their church and monastery in Lviv. At St Elizabeth’s the Pallottines took charge in the same year. Compare these transfers with the later handover of the ruins of St Bridget’s. Each community faced a different wait for a usable church.',['stjames','stelizabeth','stbrigid']],
['Two Eastern traditions',1996,'In 1958 the diocese entrusted the ruins of Saints Peter and Paul to Armenian Catholics. In 1996 St Bartholomew’s became a home for Ukrainian Greek Catholic worship. Compare how two liturgical traditions found a place in older buildings.',['stpeterpaul','stbartholomew']],
['The hospital and the chapel',1860,'At St Barbara’s a medieval hospital chapel preceded the parish church. Centuries later, the Sisters of St Charles Borromeo built a chapel for a hospital on Łąkowa. Look for the different dates of the institution and its surviving walls.',['stbarbara','immaculate']],
]
