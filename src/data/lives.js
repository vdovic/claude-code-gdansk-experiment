// Life stories: each church's history in chapters. A chapter runs until the next one begins, the last until today.
// Every chapter names the sources its text rests on. The dated records inside a chapter come from churches.js.
const wiki = title => ['Wikipedia in Polish', 'https://pl.wikipedia.org/wiki/' + title]
const register = page => ['Heritage register', 'https://zabytek.pl/' + page]
const gedanopedia = title => ['Gedanopedia', 'https://gdansk.gedanopedia.pl/gdansk/?title=' + title]
const report = file => ['City conservation report', 'https://download.cloudgdansk.pl/gdansk-pl/d/' + file]

const maryWiki = wiki('Bazylika_Mariacka_w_Gda%C5%84sku')
const maryParish = ['Basilica history', 'https://bazylikamariacka.gdansk.pl/bazylika/historia/']
const catherineRegister = register('pl/obiekty/gdansk-kosciol-par-ob-rektorski-pw-sw-katarzyny')
const catherineTravel = ['Pomorskie Travel', 'https://pomorskie.travel/punkty-poi/kosciol-pw-sw-katarzyny-w-gdansku/']
const catherineWiki = wiki('Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Katarzyny_w_Gda%C5%84sku')
const nicholasRegister = register('pl/obiekty/gdansk-kosciol-dominikanow-pw-sw-mikolaja')
const nicholasWiki = wiki('Bazylika_%C5%9Bw._Miko%C5%82aja_w_Gda%C5%84sku')
const peterWiki = wiki('Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Piotra_i_Paw%C5%82a_w_Gda%C5%84sku')
const peterGedanopedia = gedanopedia('KO%C5%9ACI%C3%93%C5%81_%C5%9AW._PIOTRA_I_PAW%C5%81A')
const trinityMuseum = ['Museum of Gdańsk', 'https://muzeumgdansk.pl/wydarzenia/szczegoly/news/franciszkanski-kosciol-sw-trojcy/']
const trinityWiki = wiki('Ko%C5%9Bci%C3%B3%C5%82_%C5%9Awi%C4%99tej_Tr%C3%B3jcy_w_Gda%C5%84sku')
const trinityGedanopedia = gedanopedia('KO%C5%9ACI%C3%93%C5%81_I_KLASZTOR_FRANCISZKAN%C3%93W_%C5%9AW._TR%C3%93JCY')
const bridgetParish = ['Parish history', 'https://www.brygida.gdansk.pl/index.php?modul=strony&strona=13']
const bridgetWiki = wiki('Bazylika_%C5%9Bw._Brygidy_w_Gda%C5%84sku')
const johnRegister = register('en/obiekty/gdansk-kosciol-parafialny-pw-sw-jana')
const johnWiki = wiki('Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Jana_w_Gda%C5%84sku')
const johnDzieje = ['Dzieje.pl', 'https://dzieje.pl/dziedzictwo-kulturowe/zakonczono-prace-konserwatorskie-przy-elewacjach-kosciola-sw-jana-w-gdansku']
const bartholomewReport = report('202310217822/8-wzmocnienie-fundamentow-kosciola-sw-bartlomieja-dokumentacja-powykonawcza.pdf#page=4')
const bartholomewIbedeker = ['iBedeker', 'https://ibedeker.pl/obiekty/gdansk-kosciol-pw-sw-bartlomieja/']
const bartholomewCity = ['City of Gdańsk', 'https://www.gdansk.pl/turystyka-w-gdansku/wielokulturowa-tozsamosc-miasta-gdanska/kosciol-sw-bartlomieja-cerkiew,a,21113']
const barbaraReport = report('202310217825/10-izolacja-przeciwwilgociowa-kosciola-sw-barbary-i-dokumentacja-powykonawcza.pdf#page=4')
const barbaraWiki = wiki('Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Barbary_w_Gda%C5%84sku')
const elizabethWiki = wiki('Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._El%C5%BCbiety_w_Gda%C5%84sku')
const elizabethGedanopedia = gedanopedia('KO%C5%9ACI%C3%93%C5%81_%C5%9AW._EL%C5%BBBIETY')
const corpusReport = report('202312222123/12-kosciol-bozego-ciala-izolacja-dokumentacja-powykonawcza.pdf#page=4')
const corpusLutherans = ['Lutheran parish in Sopot', 'https://sopot.luteranie.pl/2017/03/kosciol-bozego-cialaw-gdansku/']
const corpusGedanopedia = gedanopedia('KO%C5%9ACI%C3%93%C5%81_BO%C5%BBEGO_CIA%C5%81A_%28przy_ob._ul._3_Maja%29')
const josephWiki = wiki('Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._J%C3%B3zefa_w_Gda%C5%84sku')
const josephGedanopedia = gedanopedia('KO%C5%9ACI%C3%93%C5%81_%C5%9AW._J%C3%93ZEFA_%28Stare_Miasto%29')
const josephDiocese = ['Archdiocese of Gdańsk', 'https://www.diecezja.gda.pl/artykuly/gdansk/misjonarze-oblaci-zorganizowali-w-gdansku-centrum-edukacji-i-kultury']
const josephFindings = ['Dzieje.pl on the 2022 exhumation', 'https://dzieje.pl/rozmaitosci-historyczne/szczatki-ekshumowane-w-gdanskim-kosciele-sw-jozefa-nie-pochodzily-z-pozaru']
const oliwaChronology = ['Cathedral chronology', 'https://www.archikatedraoliwa.pl/parafia-4084/zabytki-4157']
const oliwaWiki = wiki('Archikatedra_oliwska')
const immaculateRegister = register('pl/obiekty/g-227300')
const immaculateWiki = wiki('Ko%C5%9Bci%C3%B3%C5%82_Niepokalanego_Pocz%C4%99cia_Naj%C5%9Bwi%C4%99tszej_Maryi_Panny_w_Gda%C5%84sku')
const royalWiki = wiki('Kaplica_Kr%C3%B3lewska_w_Gda%C5%84sku')
const royalGedanopedia = gedanopedia('KAPLICA_KR%C3%93LEWSKA_I_PLEBANIA_KO%C5%9ACIO%C5%81A_NMP')
const jamesWiki = wiki('Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Jakuba_w_Gda%C5%84sku')
const jamesCapuchins = ['Capuchin history', 'https://gdansk.kapucyni.pl/kapucyni-w-pile-historia/']
const heartParish = ['Parish history', 'https://nsjwrzeszcz.pl/historia']
const heartMartyrs = ['Archdiocese of Gdańsk', 'https://www.diecezja.gda.pl/blogoslawieni-meczennicy-gdanscy-25165']
const heartGedanopedia = gedanopedia('KO%C5%9ACI%C3%93%C5%81_NAJ%C5%9AWI%C4%98TSZEGO_SERCA_JEZUSOWEGO')
const materRegister = register('pl/obiekty/g-264754')
const materRegion = ['Pomorskie region', 'https://pomorskie.eu/interesujesz-sie-historia-kosciola-garnizonowego-we-wrzeszczu-mozesz-przyjsc-i-podzielic-sie-swoimi-wspomnieniami/']
const pelplinRegister = register('pl/obiekty/pelplin-bazylika-klasztorna-obecnie-katedralna-pw-najswietszej')
const pelplinParish = ['Parish history', 'https://www.parafia-pelplin.pl/parafia/historia']
const pelplinBasilica = ['Basilica history', 'https://bazylika-pelplin.pl/o-bazylice']
const pelplinBible = ['Gutenberg Bible in Pelplin', 'https://bibliagutenberga.diecezja-pelplin.pl/biblia-gutenberga/historia/']

export const lives = {
  stmary: [
    {
      from: 1343,
      title: 'A parish church under the Order’s eye',
      text: 'A privilege granted by Grand Master Ludolf König in 1342 led the Main Town to build a parish church, and the first stone was laid in March 1343. Townspeople oversaw the work, but the Teutonic Order would not let the tower rise above its castle. From 1379 a far larger transept and chancel replaced the first plan.',
      sources: [maryWiki]
    },
    {
      from: 1454,
      title: 'The tower goes up',
      text: 'The city broke with the Order in 1454 and raised the tower while the war was still being fought. The old nave was then rebuilt as a hall with aisles of equal height. Henryk Hetzel’s vaults closed the work on 28 February 1502.',
      sources: [maryWiki, maryParish]
    },
    {
      from: 1529,
      title: 'Two confessions under one roof',
      text: 'The first Protestant service took place in 1529. Catholics kept the high altar for another four decades, so both confessions worshipped in the same building.',
      sources: [maryWiki, maryParish]
    },
    {
      from: 1572,
      title: 'The Lutheran centuries',
      text: 'Lutherans whitewashed the painted walls but kept much of the medieval art. On paper the parish priest was still a Catholic appointed by the Polish king until the later 17th century. Catholics gained a building of their own next door, the Royal Chapel.',
      sources: [maryWiki]
    },
    {
      from: 1945,
      title: 'Ruin and a Catholic return',
      text: 'Shelling in March 1945 burned the roof and brought down about 40 per cent of the vaults. The building passed to the Catholic Church in 1946 and was blessed on 17 November 1955, with work still under way. Furnishings saved from St John’s, among them its pulpit and organ case, are now here.',
      sources: [maryWiki, johnRegister]
    }
  ],
  stcatherine: [
    {
      from: 1227,
      title: 'The Old Town’s parish church',
      text: 'A church stood here by 1227, and its dedication to St Catherine is recorded in 1263. A larger Gothic church replaced it in the second half of the 14th century and was consecrated in 1432. The chancel later grew to three aisles, and the nave was vaulted in the early 16th century.',
      sources: [catherineTravel, catherineRegister]
    },
    {
      from: 1525,
      title: 'Lutherans, bells and Hevelius',
      text: 'The heritage register says Lutherans took over in 1525, while the regional tourism authority gives 1555. Bells became the church’s signature. A first set was hung in 1575, Jakub van den Blocke’s spire followed in 1634, and a carillon of 35 bells was installed in 1738. The astronomer Johannes Hevelius has his grave slab here.',
      sources: [catherineRegister, catherineTravel, catherineWiki]
    },
    {
      from: 1905,
      title: 'Lightning, then war',
      text: 'Lightning set the tower alight on 3 July 1905 and destroyed the spire and the carillon. Both were replaced within five years. The Germans took the new bells down in 1942 to melt them, but 28 survived and now hang in St Mary’s in Lübeck. Fire in 1945 destroyed the roofs, the spire and part of the vaults.',
      sources: [catherineWiki, catherineRegister]
    },
    {
      from: 1947,
      title: 'The Carmelites rebuild',
      text: 'Carmelite friars took charge of the ruins in 1947. Rebuilding began in the 1950s and was finished in 1987. Two years later the tower had bells again, and in 1998 the carillon grew to four octaves.',
      sources: [catherineRegister, catherineWiki]
    },
    {
      from: 2006,
      title: 'Fire again',
      text: 'On 22 May 2006 the roof burned and fell onto the ceiling below, which kept the fire out of the interior. Firefighters and police carried most of the historic objects to safety. The roofs and the timber of the spire were rebuilt in 2009–2011.',
      sources: [catherineWiki, catherineRegister]
    }
  ],
  stnicolaus: [
    {
      from: 1227,
      title: 'A small church for the Dominicans',
      text: 'Duke Świętopełk II gave the friars an existing church of St Nicholas in 1227. In 1260 Pope Alexander IV granted them an indulgence for 4 August. Pilgrims came for the day, and the city began to hold St Dominic’s Fair around it.',
      sources: [nicholasRegister, nicholasWiki]
    },
    {
      from: 1348,
      title: 'A new church on a new site',
      text: 'After 1348 the friars started the present building on different ground. The chancel, sacristy and lower tower came first and the nave followed. The vaults were complete by 1487.',
      sources: [nicholasRegister]
    },
    {
      from: 1525,
      title: 'Expelled and brought back',
      text: 'The Reformation left the friars exposed. The city sent them away or took over their monastery several times between 1525 and 1577. Each time royal pressure or a peace settlement brought them back.',
      sources: [gedanopedia('DOMINIKANIE'), nicholasWiki]
    },
    {
      from: 1587,
      title: 'Catholic worship in a Lutheran city',
      text: 'On 11 October 1587 Sigismund III, newly arrived from Sweden, received the act of his election as king of Poland in this church. The community recovered. More friars moved in, and the church gained a new high altar, choir stalls, pulpit and organ.',
      sources: [nicholasWiki]
    },
    {
      from: 1813,
      title: 'The friars lose their home',
      text: 'The siege of 1813 damaged the church and destroyed most of the monastery. Prussia dissolved the community in 1834. The remaining monastery buildings were pulled down in 1840, and the church continued as a Catholic parish.',
      sources: [nicholasRegister, nicholasWiki]
    },
    {
      from: 1945,
      title: 'The church that did not burn',
      text: 'St Nicholas’ came through 1945 with little damage, which was rare in this city. Dominicans forced out of Lviv settled here that spring and brought a medieval icon of the Virgin with them. In the late 1960s discussion meetings drew pupils who later joined the opposition. Cracked vaults closed the church from October 2018 to August 2020.',
      sources: [nicholasRegister, nicholasWiki]
    }
  ],
  stpeterpaul: [
    {
      from: 1385,
      title: 'The church of the Old Suburb',
      text: 'A chapel stood here by 1385. The larger church that followed burned in 1424 and took decades to rebuild. In 1456 the bishop divided Gdańsk into six parishes, and this became the parish church of the Old Suburb.',
      sources: [peterGedanopedia, peterWiki]
    },
    {
      from: 1557,
      title: 'Calvinists in four languages',
      text: 'The congregation turned Protestant in 1557 and Calvinist in 1590. From 1622 this was the main Calvinist church in the city, and its interior was altered to suit. Services were held in Polish, English, French and German. Huguenot refugees began worshipping here in French in 1688.',
      sources: [peterGedanopedia, peterWiki]
    },
    {
      from: 1734,
      title: 'Sieges and a stripped interior',
      text: 'A projectile destroyed the altar in the siege of 1734. In the Napoleonic wars the building served as a hospital and then as a hay store. The repairs of 1817–1821 removed the old furnishings, except the organ.',
      sources: [peterGedanopedia, peterWiki]
    },
    {
      from: 1945,
      title: 'One ruin, two claims',
      text: 'Bombardment and fire brought down much of the roof, most of the vaults and three pillars. That summer Catholic priests set up a chapel in the sacristy without legal title. The Reformed Church recovered its right to the building in 1947 but put off rebuilding because the Catholics were still there.',
      sources: [peterWiki]
    },
    {
      from: 1958,
      title: 'An image from Stanisławów',
      text: 'In March 1958 the authorities gave the church to the Catholic diocese despite Reformed protests. The old sacristy became a chapel for the image of Our Lady of Grace, brought by Father Kazimierz Filipiak from the Armenian church in Stanisławów, now Ivano-Frankivsk. An Armenian Catholic parish was founded here in 2009. A roof fire on 2 June 2019 spared the furnishings.',
      sources: [peterWiki, peterGedanopedia]
    }
  ],
  sttrinity: [
    {
      from: 1419,
      title: 'The Franciscans arrive',
      text: 'Pope Martin V authorised the friary in 1419. The friars’ first church went up between 1422 and 1431, and it survives as the core of today’s chancel.',
      sources: [trinityMuseum, trinityWiki]
    },
    {
      from: 1481,
      title: 'A larger church, despite a collapse',
      text: 'In the 1480s the friars began to extend their church with a hall of three aisles. The north aisle collapsed in 1503. Franciscan builders from southern Germany finished the work in 1514.',
      sources: [trinityWiki, trinityGedanopedia]
    },
    {
      from: 1525,
      title: 'From friary to school',
      text: 'The friary was looted in 1525 and went into decline. In 1555 the Franciscans handed it to the city council for use as a school. The Academic Gymnasium and the city’s first library moved in, and St Anne’s Chapel held services in Polish.',
      sources: [trinityMuseum, trinityWiki, trinityGedanopedia]
    },
    {
      from: 1807,
      title: 'Hospital, then museum',
      text: 'The church served as a hospital in 1807 and was damaged by bombardment in 1813. The Gymnasium remained in the monastery until 1817. After rebuilding, the City Museum opened there in 1872.',
      sources: [trinityGedanopedia, trinityMuseum, trinityWiki]
    },
    {
      from: 1945,
      title: 'The Franciscans return',
      text: 'The friars came back to a badly damaged church. The monastery stayed a museum and now belongs to the National Museum in Gdańsk. The nave was restored by the 1950s, but the chancel stayed walled off until the 1990s and reopened in 2003 with its original choir screen. The rebuilt organ was inaugurated in June 2018.',
      sources: [trinityMuseum, trinityWiki]
    }
  ],
  stbrigid: [
    {
      from: 1350,
      title: 'A chapel for penitent women',
      text: 'A chapel of St Mary Magdalene served a community of penitent women here around 1350. In 1374 the body of Bridget of Sweden rested in it on the way from Rome to Vadstena. Devotion to her spread, and in 1392 nuns came from Vadstena to train the women for convent life.',
      sources: [bridgetParish, bridgetWiki]
    },
    {
      from: 1396,
      title: 'One church, two religious houses',
      text: 'The convent was formally founded on 8 December 1396. From 1400 the order’s priests had a house of their own, separated from the nuns by a high wall, as Bridget’s rule required. Work on the church went on in stages until about 1512.',
      sources: [bridgetParish, bridgetWiki]
    },
    {
      from: 1587,
      title: 'An unexpected ally',
      text: 'Fire struck in 1587, and raids and a ban on novices weakened the convent. In 1592 the bishop ordered its property handed to the Jesuits. The Lutheran city council took the nuns’ side, because it did not want Jesuits in Gdańsk. Sisters from the dissolved convent in Vadstena later joined them, and the church was rebuilt.',
      sources: [bridgetParish, bridgetWiki]
    },
    {
      from: 1793,
      title: 'The slow end of the convent',
      text: 'Prussia took the convent’s property and first limited, then banned, new novices. French troops used the buildings as barracks and the church as an arms workshop. A decree of 1817 provided for the convent to close as its last residents died. Its buildings came down in 1849–1851.',
      sources: [bridgetParish, bridgetWiki]
    },
    {
      from: 1945,
      title: 'Twenty-five years in ruins',
      text: 'Soviet troops wrecked the church after the city had fallen. Only the walls and part of the chancel vault remained. Fires in 1957 and 1969 consumed more of what was left.',
      sources: [bridgetParish, bridgetWiki]
    },
    {
      from: 1970,
      title: 'The Solidarity church',
      text: 'The state returned the ruin in February 1970. The new parish priest and young volunteers began clearing rubble before they had official permission, and the building regained its form in 1972–1974. The parish stood beside the shipyard strikers in August 1980 and helped the banned Solidarity union under martial law. The church became a minor basilica in the early 1990s.',
      sources: [bridgetParish, bridgetWiki]
    }
  ],
  stjohn: [
    {
      from: 1353,
      title: 'From chapel to parish',
      text: 'A small chapel came first, and a larger church was begun around 1370. In 1453 the Teutonic Order stopped work on the tower because it allowed no tall buildings near its castle. The city broke with the Order the following year. St John’s became a parish church in 1456 and received its vaults by 1465.',
      sources: [johnRegister, johnWiki]
    },
    {
      from: 1543,
      title: 'A heavy church on wet ground',
      text: 'The tower burned in 1543. The church became Lutheran around the middle of the century and gained Abraham van den Blocke’s stone altar in 1612. All the while the waterlogged ground was moving. Part of the vault fell in 1572, and two great buttresses were built in 1679 to hold up the leaning east wall.',
      sources: [johnRegister, johnWiki]
    },
    {
      from: 1945,
      title: 'Left as a ruin',
      text: 'Fire gutted the church in 1945, although most of its movable art had been taken to safety. It was left out of the rebuilding of the Main Town. Under a new roof it stored carved stones found in the rubble, and it served as a set for war films. A pillar gave way in 1986 and took part of the vault with it.',
      sources: [johnRegister, johnWiki]
    },
    {
      from: 1991,
      title: 'Altar at one end, stage at the other',
      text: 'The state gave the church to the archdiocese in 1991. Four years later the Baltic Sea Cultural Centre took it on for fifty years and began to restore it. Concerts, plays and exhibitions share the building with Sunday Mass. The chairs can be turned to face either the altar or the stage.',
      sources: [johnDzieje, johnRegister]
    }
  ],
  stbartholomew: [
    {
      from: 1402,
      title: 'A church from a vanished town',
      text: 'The first St Bartholomew’s served the Young Town, a separate settlement that was pulled down in 1455. A new church was built in the Old Town, burned in 1499 and was rebuilt in brick. Historians still debate how the first building relates to the second.',
      sources: [bartholomewReport, bartholomewIbedeker]
    },
    {
      from: 1523,
      title: 'A Lutheran parish',
      text: 'The church was Lutheran from 1523, and sermons were given in Polish. A massive west tower was added at the end of the 16th century. In 1815 a powder tower exploded nearby, and the blast destroyed the ceilings, stained glass and furnishings.',
      sources: [bartholomewReport]
    },
    {
      from: 1945,
      title: 'Saving the leaning tower',
      text: 'The church was so badly damaged in 1945 that demolition was considered. The tower leaned towards the nave until concrete buttresses steadied it in 1948–1950. Jesuits looked after the church, which was back in use by 1960. The baroque spire was reconstructed in 1982.',
      sources: [bartholomewReport, bartholomewIbedeker]
    },
    {
      from: 1996,
      title: 'A home for Ukrainian Greek Catholics',
      text: 'The Jesuits gave the church up in 1990, and it became Ukrainian Greek Catholic in 1996 (the city’s conservation report says 1997). An icon screen now stands inside. Many of its worshippers are of Ukrainian origin, and the parish is one of the centres of Ukrainian culture in Gdańsk.',
      sources: [bartholomewCity, ['Pomorskie Travel', 'https://pomorskie.travel/punkty-poi/kosciol-pw-sw-bartlomieja-w-gdansku/'], bartholomewReport]
    }
  ],
  stbarbara: [
    {
      from: 1387,
      title: 'A hospital chapel outside the town',
      text: 'A hospital for people with infectious diseases stood by Długie Ogrody, beyond the town limits. Its chapel of St Barbara is recorded in 1387. The church that replaced it around 1430 became one of the city’s six parish churches in 1456. Fire struck in 1499, 1537 and 1545.',
      sources: [barbaraReport, barbaraWiki]
    },
    {
      from: 1557,
      title: 'A growing Protestant parish',
      text: 'After the last of those fires the church was rebuilt and became Protestant. It gained a Renaissance tower top by 1620 and a baroque south aisle in 1726–1728. Prussian troops took it over in 1806–1807 as a cavalry store and hospital, and worship did not resume until 1833.',
      sources: [barbaraReport, barbaraWiki]
    },
    {
      from: 1945,
      title: 'Rebuilt without its south aisle',
      text: 'St Barbara’s was among the most heavily damaged churches in Gdańsk. Rebuilding began in 1956, and the Catholic Church became the owner in 1959. In 1966 it was decided to take down the baroque south aisle. The wall left behind received Barbara Massalska’s stained glass in 1975.',
      sources: [barbaraReport]
    }
  ],
  stelizabeth: [
    {
      from: 1394,
      title: 'A church for the sick',
      text: 'An almshouse for the poor and sick gained a chapel in 1393–1394 and became a hospital. The church beside it was finished by 1417. In 1547 a new rampart cut into the site. The churchyard was lost and the main door was walled up.',
      sources: [elizabethWiki]
    },
    {
      from: 1567,
      title: 'The city’s second Calvinist church',
      text: 'The list of Reformed preachers begins in 1567. From 1622 until about 1820 this was the second church of the city’s Calvinists, after Saints Peter and Paul.',
      sources: [elizabethGedanopedia, elizabethWiki]
    },
    {
      from: 1844,
      title: 'An army church',
      text: 'The city sold the church to the army in 1844, and it became a Protestant garrison church. Sources disagree on how long that lasted. Gedanopedia gives 1920 and Wikipedia 1945.',
      sources: [elizabethWiki, elizabethGedanopedia]
    },
    {
      from: 1945,
      title: 'The Pallottines rebuild',
      text: 'The church burned on 30 March 1945 in a fire set by Red Army soldiers, along with the old hospital beside it. The Pallottines took charge in December 1946 and led the repairs. The tower’s tall spire was never replaced and a low roof stands there instead. The hospital was rebuilt after 1956 for the church’s pastoral work.',
      sources: [elizabethWiki, elizabethGedanopedia]
    }
  ],
  stcorpus: [
    {
      from: 1380,
      title: 'A hospital beyond the walls',
      text: 'The church began as the chapel of a hospital for people with leprosy, which later cared for the old, the sick and the lonely. The chapel was enlarged in the 15th century and became the chancel of a bigger church. Because it stood outside the city walls, it was destroyed and rebuilt at least three times.',
      sources: [corpusLutherans, wiki('Ko%C5%9Bci%C3%B3%C5%82_Bo%C5%BCego_Cia%C5%82a_w_Gda%C5%84sku_(polskokatolicki)')]
    },
    {
      from: 1522,
      title: 'Where Lutheran preaching began',
      text: 'On 13 July 1522 Jakob Hegge preached here what is described as the first Lutheran sermon in Gdańsk. The church was Protestant from 1557. In 1577 residents took down nearly all of it as King Stephen Báthory’s army approached.',
      sources: [corpusReport, corpusGedanopedia]
    },
    {
      from: 1592,
      title: 'A parish with an outdoor pulpit',
      text: 'The rebuilt church became a Protestant parish church in 1592. Barthel Ranisch added a second nave at right angles to the first in 1688–1689. The outdoor pulpit of 1707 recalled Hegge’s sermons at the foot of the hill nearby. It is the only one in the city.',
      sources: [corpusLutherans, corpusReport]
    },
    {
      from: 1945,
      title: 'An interior that survived',
      text: 'The building came through the war almost unharmed, so its 17th- and 18th-century interior can still be seen. Looters robbed the crypt and took the bells and the clock mechanism. The Polish National Catholic Church, later renamed the Polish Catholic Church, began worshipping here in 1947 and was given the building in 1974.',
      sources: [corpusReport, corpusLutherans, corpusGedanopedia]
    }
  ],
  stjoseph: [
    {
      from: 1355,
      title: 'A new home for the Carmelites',
      text: 'St George’s Hospital for people with leprosy stood here first. The Carmelites had lived in the Young Town since 1395 and lost their monastery when that town was demolished. The city gave them this site in the 1460s. They planned a church with three aisles, but the money ran out after the chancel and one nave.',
      sources: [josephWiki, josephGedanopedia]
    },
    {
      from: 1523,
      title: 'A Catholic church in a Protestant city',
      text: 'Raids on the monastery began in September 1523, but the Carmelites stayed. Theirs was one of the few churches in Gdańsk where Catholic worship went on, and Catholic noble families chose to be buried here. The church and monastery were rebuilt in the later 17th century and given a baroque interior.',
      sources: [josephWiki, josephGedanopedia]
    },
    {
      from: 1807,
      title: 'Soldiers in the monastery',
      text: 'Artillery damaged the complex in 1807 and 1813. Prussia closed the monastery in 1823, and the buildings later became army barracks.',
      sources: [josephGedanopedia, josephDiocese]
    },
    {
      from: 1945,
      title: 'Fire and remembrance',
      text: 'Red Army soldiers set fire to the church in late March 1945 while civilians were sheltering there. The archdiocese speaks of more than a hundred deaths. Bones long thought to be theirs were exhumed in 2022, but specialists found that they came from older burials, and the fate of the victims’ remains is unknown. The Oblates rebuilt the church, which was blessed in 1953. Since 2000 it has been a sanctuary for victims of inhuman regimes.',
      sources: [josephDiocese, josephFindings, josephWiki]
    }
  ],
  oliwa: [
    {
      from: 1186,
      title: 'Monks from Kołbacz',
      text: 'Duke Sambor I founded the abbey for Cistercians from Kołbacz. The cathedral’s own chronology dates this to 1178, other accounts to 1186. Prussian raids struck the first churches in the 1220s and 1230s, and the monks rebuilt each time.',
      sources: [oliwaWiki, oliwaChronology]
    },
    {
      from: 1350,
      title: 'Burned by accident',
      text: 'Fire destroyed the church and monastery in 1350. The cathedral’s chronology blames a careless kitchen boy on Good Friday. Another account blames burning soot in a chimney. The present church took shape in the rebuilding that followed.',
      sources: [oliwaChronology, oliwaWiki]
    },
    {
      from: 1577,
      title: 'Between the city and the king',
      text: 'The abbey had ties to King Stephen Báthory, so troops from rebellious Gdańsk burned it in 1577. The king made the city pay 20,000 thalers and added money of his own to rebuild it. Sigismund III swore the terms of his election here in 1587. The treaty that ended the Polish–Swedish war was concluded in the monastery in 1660.',
      sources: [oliwaChronology, oliwaWiki]
    },
    {
      from: 1831,
      title: 'From abbey to cathedral',
      text: 'Prussia closed the abbey in 1831, and its last prior became the first priest of the new parish. In December 1925 the pope created a diocese for the Free City of Danzig. The old abbey church became its cathedral.',
      sources: [oliwaChronology, oliwaWiki]
    },
    {
      from: 1945,
      title: 'Repairs and a new rank',
      text: 'The fighting badly damaged the roofs, windows and great organ. The building was made safe in 1945, and the organ was enlarged in 1967. Oliwa became a minor basilica in 1976 and the seat of an archbishop in 1992.',
      sources: [oliwaChronology, oliwaWiki]
    }
  ],
  immaculate: [
    {
      from: 1857,
      title: 'A chapel for the Lower Town hospital',
      text: 'The Sisters of St Charles Borromeo opened a Catholic hospital here in 1853 in a former summer house of the Uphagen family. Much of the money for the chapel came from Felicitas Tietz, a convert to Catholicism. The cornerstone, laid on 26 August 1857, came from the catacombs of Rome.',
      sources: [immaculateRegister, immaculateWiki]
    },
    {
      from: 1894,
      title: 'Turned through a right angle',
      text: 'Catholics from the neighbourhood came to services too. In 1894 the chapel was enlarged to hold five hundred people. The builders turned the interior by 90 degrees and made the old chancel a side chapel. The nuns’ choir was extended in 1911.',
      sources: [immaculateRegister, immaculateWiki]
    },
    {
      from: 1945,
      title: 'A parish church',
      text: 'The war damaged only the top of the tower. The building soon stopped serving the hospital, and in 1949 it became a parish church.',
      sources: [immaculateRegister]
    }
  ],
  royalchapel: [
    {
      from: 1589,
      title: 'Before the chapel',
      text: 'Lutherans had used the high altar of St Mary’s since 1572. In 1589 a chapel of St Andrew was fitted out inside St Mary’s rectory. The Royal Chapel followed almost a century later.',
      sources: [royalGedanopedia, maryParish]
    },
    {
      from: 1678,
      title: 'A primate’s will and a king’s gift',
      text: 'Primate Andrzej Olszowski left 80,000 złoty to build a chapel for the city’s Catholics, and King John III Sobieski added 20,000. Barthel Ranisch built it, probably to a design by Tylman van Gameren, and Andreas Schlüter created its decoration. It opened in January 1683.',
      sources: [royalWiki, royalGedanopedia]
    },
    {
      from: 1945,
      title: 'Burned and restored',
      text: 'Fire consumed the interior in 1945, and parts of the walls and pillars fell. Rebuilding started the next year. The chapel was in use again by June 1948.',
      sources: [royalGedanopedia]
    }
  ],
  stjames: [
    {
      from: 1380,
      title: 'The skippers’ church',
      text: 'Gdańsk skippers founded a chapel and hospital of St James, their patron, in the early 15th century. Hussites burned the church in September 1433, about a month after it had been dedicated. It was rebuilt and dedicated again in 1437.',
      sources: [jamesWiki, jamesCapuchins]
    },
    {
      from: 1556,
      title: 'Lutheran sermons in Polish',
      text: 'Protestants took over in 1556, and sermons continued in Polish. Lightning burned the church in July 1636. It was rebuilt within three years, and the tower dates from that time.',
      sources: [jamesWiki]
    },
    {
      from: 1815,
      title: 'A church full of books',
      text: 'The explosion of a nearby powder tower in 1815 ended worship here for more than 130 years. From 1817 the building housed the city library and a school of navigation. The library moved out in 1904 and the Chamber of Crafts moved in.',
      sources: [jamesWiki]
    },
    {
      from: 1945,
      title: 'Capuchins from Lviv',
      text: 'St James’ came through the war with light damage and kept its rare ceiling of larch beams. Capuchins who had lost their church and monastery in Lviv received it in 1946. They took out the internal partitions and reopened it for worship in June 1948.',
      sources: [jamesWiki, jamesCapuchins, gedanopedia('KO%C5%9ACI%C3%93%C5%81_%C5%9AW._JAKUBA_%28Stare_Miasto%29')]
    }
  ],
  sacredheart: [
    {
      from: 1894,
      title: 'A church between Gdańsk and Oliwa',
      text: 'No Catholic church stood between Gdańsk and Oliwa when Wrzeszcz Catholics asked for one in 1894. For over ten years they worshipped on the ground floor of the new rectory. The church was consecrated on 18 April 1911 for a parish of nine to ten thousand people.',
      sources: [heartParish]
    },
    {
      from: 1914,
      title: 'Priests of a divided city',
      text: 'The First World War cost the church three bells and its tin organ pipes. Franciszek Rogaczewski served here as a curate in the 1920s. Bronisław Komorowski arrived in 1924 to create a church for the Polish community in Wrzeszcz. The Nazi authorities executed both men in 1940.',
      sources: [heartParish, heartMartyrs]
    },
    {
      from: 1945,
      title: 'A new congregation',
      text: 'Bombing brought down the vault, and the parish registers burned with the rectory. Many residents were expelled to Germany after the war. Józef Zator-Przytocki, a priest from Lviv, organised the new parish until the security service arrested him in September 1948. In the 1950s the church became the centre of student ministry in Gdańsk.',
      sources: [heartParish]
    },
    {
      from: 1987,
      title: 'Sanctuary and collegiate church',
      text: 'In March 1987 the parish crowned its copy of Our Lady of the Gate of Dawn, the revered image in Vilnius, and the church became a sanctuary. It was thoroughly renovated from 1998 and became a collegiate church in 2001.',
      sources: [heartParish, heartGedanopedia]
    }
  ],
  mater: [
    {
      from: 1896,
      title: 'The first Protestant church in Wrzeszcz',
      text: 'Wrzeszcz separated from Corpus Christi parish in 1896 and had an independent Protestant parish two years later, with about 5,000 members. The congregation, the army and Emperor Wilhelm II paid for the church. Empress Augusta Victoria gave the stained glass and attended the dedication on 6 October 1899.',
      sources: [materRegister, materRegion]
    },
    {
      from: 1945,
      title: 'Soldiers and civilians',
      text: 'The church survived the war without major damage and passed to Catholics. It has been home to a military parish since 1991, opened to civilians in 2009 under the title Mother of the Redeemer. The building itself is dedicated to Saints Peter and Paul.',
      sources: [materRegister, materRegion]
    }
  ],
  pelplin: [
    {
      from: 1258,
      title: 'Monks in search of a site',
      text: 'Duke Sambor II brought Cistercians from Doberan in Mecklenburg to Pogódki in 1258. They moved to Pelplin in 1276, where the marshy, wooded ground took years to drain. Gifts of land made the abbey a great landowner in the 14th century.',
      sources: [pelplinRegister, pelplinBasilica]
    },
    {
      from: 1350,
      title: 'Two centuries of building',
      text: 'Scholars disagree about when work on the church began, but the main body stood by about 1400. Hussites raided the abbey in 1433 and the Thirteen Years’ War brought more damage. The church was consecrated in the 1470s. The last vault, by Antoni Schultes of Gdańsk, was finished in 1557.',
      sources: [pelplinRegister, pelplinBasilica, pelplinParish]
    },
    {
      from: 1618,
      title: 'An abbot with ambition',
      text: 'Abbot Leonard Rembowski II led the abbey from 1618 to 1649 and gave the church most of its mannerist and baroque art. Its high altar, with a painting by Herman Han, stands 25 metres tall. Swedish wars damaged the abbey, but new work continued, including an organ begun in 1677.',
      sources: [pelplinBasilica, pelplinRegister]
    },
    {
      from: 1772,
      title: 'The abbey closes, the cathedral opens',
      text: 'Prussia seized the abbey’s estates after the First Partition, banned novices in 1810 and dissolved the community in 1823. The bishops of Chełmno moved their seat to Pelplin in 1824, which saved the buildings from decay. In 1894–1899 the church was restored to look more Gothic.',
      sources: [pelplinBasilica, pelplinRegister]
    },
    {
      from: 1939,
      title: 'A Bible in exile',
      text: 'Pelplin’s Gutenberg Bible left for Warsaw in August 1939 and reached Canada by way of Paris and London. It came home in 1959. The cathedral itself suffered little in the war. It became a minor basilica in 1965 and the seat of a new diocese in 1992.',
      sources: [pelplinBible, pelplinRegister, pelplinParish]
    }
  ]
}
