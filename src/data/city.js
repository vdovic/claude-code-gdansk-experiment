// City events shown above the churches on the timeline.
// Every entry names the source its wording follows.
const lexicon='https://ome-lexikon.uni-oldenburg.de/en/places/danzig-gdansk'
const plague='https://czasopisma.uni.lodz.pl/ar/article/view/12553'
export const lanes=[['rule','Rule'],['war','War'],['faith','Faith'],['disaster','Disaster']]
export const cityEvents=[
 {id:'order',lane:'rule',year:1308,label:'Teutonic Order takes the town',detail:'The knights came to support Duke Władysław Łokietek, then turned against him and captured the town on 12–13 November. They later destroyed the castle and the town. Historians have long disagreed about the number of people killed.',reference:lexicon},
 {id:'charter',lane:'rule',year:1342,label:'Main Town charter',detail:'The Main Town was granted the Kulm Charter and was soon fortified.',reference:lexicon},
 {id:'hanse',lane:'rule',year:1361,label:'First Hanseatic assembly',detail:'The Main Town sent a representative to a Hanseatic assembly for the first time.',reference:lexicon},
 {id:'homage',lane:'rule',year:1454,label:'Homage to the Polish king',detail:'Gdańsk broke with the Teutonic Order and paid homage to the Polish king. Citizens went on to destroy the Order’s castle and the Young Town.',reference:lexicon},
 {id:'torun',lane:'rule',year:1466,label:'Peace of Toruń',detail:'The peace followed the Thirteen Years’ War and confirmed Royal Prussia’s affiliation with Poland.',reference:lexicon},
 {id:'partition',lane:'rule',year:1772,label:'First Partition',detail:'Prussia annexed Royal Prussia except Gdańsk and Toruń. Customs barriers encircled the city, with severe effects on its economy.',reference:lexicon},
 {id:'prussia',lane:'rule',year:1793,label:'Prussian occupation',detail:'Prussia occupied Gdańsk. Some citizens resisted, but were quickly overcome.',reference:lexicon},
 {id:'empire',lane:'rule',year:1871,label:'German Empire',detail:'Gdańsk became part of the German Empire. As it grew into a major city, its ramparts were demolished and new hospitals and a railway station were built.',reference:lexicon},
 {id:'freecity',lane:'rule',year:1920,label:'Free City of Danzig',detail:'The Free City was officially established on 15 November under the League of Nations.',reference:lexicon},
 {id:'december',lane:'rule',year:1970,label:'December protests',detail:'Price rises led to shipyard strikes and mass demonstrations. They were brutally suppressed and several people died.',reference:lexicon},
 {id:'solidarity',lane:'rule',year:1980,label:'Shipyard strikes, Solidarity',detail:'Lech Wałęsa led the summer strikes at the Lenin Shipyard. At the end of August the strike committee signed an agreement with the government, and Gdańsk became the headquarters of Solidarity.',reference:lexicon},
 {id:'democracy',lane:'rule',year:1989,label:'Democratic change',detail:'By 1989 the country’s democratisation had reached Gdańsk. Lech Wałęsa was elected president in 1990.',reference:lexicon},
 {id:'thirteen',lane:'war',year:1454,end:1466,label:'Thirteen Years’ War',detail:'Gdańsk stood with the Polish king against the Teutonic Order. The war ended with the Peace of Toruń.',reference:lexicon},
 {id:'bathory',lane:'war',year:1577,label:'Siege by Stephen Báthory',detail:'A dispute over royal control of the city led to war with the king. His siege lasted several weeks and failed.',reference:lexicon},
 {id:'swedish',lane:'war',year:1626,end:1629,label:'War with Sweden',detail:'When Gustavus Adolphus threatened to occupy Gdańsk, the city called on King Sigismund for help. In the armistice Sweden secured revenue from the city’s port duties.',reference:lexicon},
 {id:'northern',lane:'war',year:1655,end:1660,label:'Second Northern War',detail:'Gdańsk remained on the Polish side. Trade on the Vistula was disrupted and the surrounding countryside was devastated.',reference:lexicon},
 {id:'siege1734',lane:'war',year:1734,label:'Siege of 1734',detail:'Gdańsk sided with Stanisław Leszczyński and held out for weeks against Augustus III and his Russian allies.',reference:lexicon},
 {id:'siege1807',lane:'war',year:1807,label:'French siege',detail:'French troops besieged Gdańsk for two months. After its capture the city was declared a Free City, with a large French garrison.',reference:lexicon},
 {id:'siege1813',lane:'war',year:1813,label:'Russian and Prussian siege',detail:'The siege lasted just under a year. It brought 6,000 civilian deaths, widespread destruction and crippling debt.',reference:lexicon},
 {id:'ww2',lane:'war',year:1939,end:1945,label:'Second World War',detail:'War broke out on 1 September 1939 with the shelling of Westerplatte. Gdańsk became part of the German Reich.',reference:lexicon},
 {id:'reform',lane:'faith',year:1520,approx:true,label:'Reformation reaches the city',detail:'Reforming ideas reached Gdańsk around 1520, decades before the royal charter on worship.',reference:lexicon},
 {id:'tumult',lane:'faith',year:1525,end:1526,label:'Uprising and royal response',detail:'Riots in January 1525 overthrew the city’s magistrate, and Catholic monasteries were closed. King Sigismund I led troops into Gdańsk in April 1526 and leaders of the revolt were executed.',reference:'https://www.inyourpocket.com/gdansk/the-danzig-tumult-the-uprising-of-gdansk-1525-1526_79717f'},
 {id:'privilege',lane:'faith',year:1557,label:'Royal charter on worship',detail:'A royal charter granted freedom of worship. By 1650 about 87 per cent of the inhabitants were Lutheran, 6 per cent Calvinist and 7 per cent Catholic.',reference:lexicon},
 {id:'office',lane:'faith',year:1612,label:'Office limited to Lutherans',detail:'From 1612 only Lutherans were permitted to hold public office.',reference:lexicon},
 {id:'diocese',lane:'faith',year:1925,label:'Diocese of Oliwa',detail:'A Catholic diocese was established for the Free City.',reference:lexicon},
 {id:'newcity',lane:'faith',year:1945,end:1948,label:'A new population',detail:'Almost all Germans who had not fled were forced to resettle in Germany. By 1948 some 150,000 Poles had moved to Gdańsk. The new population was largely Catholic and no church remained in Protestant hands.',reference:lexicon},
 {id:'blackdeath',lane:'disaster',year:1349,approx:true,label:'Black Death',detail:'The Black Death reached Poland by sea in 1348 or 1349 and wrought havoc in Gdańsk.',reference:plague},
 {id:'plague1564',lane:'disaster',year:1564,label:'Plague of 1564',detail:'One study puts the deaths at more than 23,000, about 30 per cent of the population.',reference:plague},
 {id:'plague1709',lane:'disaster',year:1709,label:'Plague of 1709',detail:'The last wave of plague took the most lives in the city’s history. Of the 24,535 deaths reported, 90 per cent were due to plague.',reference:plague},
 {id:'powder',lane:'disaster',year:1815,label:'Powder tower explosion',detail:'Gunpowder stored in a tower exploded on 6 December. Sixty people died, about 100 were injured and more than 100 properties were destroyed.',reference:'https://www.trojmiasto.pl/historia/Wybuch-Baszty-Prochowej-w-1815-r-zrownal-z-ziemia-czesc-Gdanska-n173344.html'},
 {id:'flood',lane:'disaster',year:1829,label:'Great flood',detail:'In April about 75 per cent of the city was under water.',reference:'https://www.coastalwiki.org/wiki/Vistula_delta_plain'},
 {id:'ruin',lane:'disaster',year:1945,label:'Historic centre destroyed',detail:'The Red Army encircled the city in March. The historic centre was largely destroyed during the capture, which lasted until 28 March.',reference:lexicon},
].sort((a,b)=>a.year-b.year)
