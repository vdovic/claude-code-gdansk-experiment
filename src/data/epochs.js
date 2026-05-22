// ═══════════ HISTORICAL EPOCH DATA ═══════════
// Each church has 6–8 structured epochs with four analytical subsections.
// Compatible with the HistoricalEpoch type schema.
//
// Type reference:
// type HistoricalEpoch = {
//   id: string;
//   title: string;
//   years: string;
//   summary: string;
//   expanded: {
//     whatChanged: string;
//     whyItHappened: string;
//     gdanskContext: string;
//     whyThisMattered: string;
//   };
// };

export const churchEpochs = {

  // ─── ST. MARY'S BASILICA ──────────────────────────────────────────────────
  stmary: [
    {
      id: 'origins',
      title: 'Parish Origins in the Merchant Settlement',
      years: '1243–1342',
      summary: 'A wooden parish church served the first generation of overseas merchants building the Main Town on the Motława\'s western bank. Under Teutonic Order administration, this frontier trading post needed a parish — and St. Mary\'s became the institutional core of what would grow into one of the Baltic\'s richest cities.',
      expanded: {
        whatChanged: 'A wooden church was established in 1243 to serve the new German merchant settlement of the Main Town. It functioned as a simple parish building — no monumental ambition yet, but already central to civic organisation: recording births, managing burial ground, collecting offerings that would eventually fund something far larger.',
        whyItHappened: 'The Teutonic Order\'s strategy for developing Gdańsk depended on attracting Hanseatic merchants, and those merchants required institutional parish life. The wooden church was a calculated investment in urban settlement — part of the same colonial logic that built the town grid and established market rights.',
        gdanskContext: 'Gdańsk in the mid-13th century was not yet the city it would become. The Teutonic Order had seized control of Pomerelia from the Piast dynasty in 1308, and the Main Town was being developed as a German merchant colony alongside the older Polish Old Town. The Baltic grain trade was still establishing its infrastructure.',
        whyThisMattered: 'The wooden church planted the seed of institutional continuity on the site. Everything that followed — the 159-year brick construction, the guild chapels, the astronomical clock — grew from this initial decision to anchor the Main Town\'s spiritual and civic life in a single location that has remained sacred ground for eight centuries.',
      },
    },
    {
      id: 'foundation',
      title: 'Foundation Stone and the Long Construction',
      years: '1343–1453',
      summary: 'On 25 March 1343, the foundation stone of an entirely new brick basilica was laid — a project of Hanseatic ambition that would take 159 years to complete. Grain merchants, amber traders, and city councillors poured wealth into rising walls as the Black Death cyclically thinned their ranks and reinforced their piety.',
      expanded: {
        whatChanged: 'The decision to build in brick rather than timber announced a permanent civic statement. Construction proceeded in phases: the chancel first, then the nave, then the side aisles, and finally the vaulted ceilings. The 1379 decision to expand the plan to its final hall-church dimensions was the most consequential architectural choice in Gdańsk\'s history.',
        whyItHappened: 'Hanseatic prosperity generated capital that needed expression. The merchants who controlled the city\'s grain warehouses competed with Flemish and English port cities in commercial power; building a church that dwarfed all others was one way to assert equivalent cultural weight. Plague cycles in 1350, 1360, and later decades simultaneously concentrated testamentary bequests in the church\'s favour.',
        gdanskContext: 'The mid-14th century was the moment when Gdańsk\'s position in the Hanseatic League solidified. The city\'s control of the Vistula river route gave it unrivalled access to Polish grain, and the grain trade would fund every subsequent architectural ambition. The Teutonic Order collected the tolls; the merchants kept the profit and built the churches.',
        whyThisMattered: 'The decision to build at this scale locked in St. Mary\'s identity as an institutional heavyweight. No other Baltic city church even attempted comparable dimensions. The ambition of the project shaped the parish\'s relationship to the city for the next five centuries — it was impossible to ignore the building, which made it impossible to ignore the institution it housed.',
      },
    },
    {
      id: 'zenith',
      title: 'Hanseatic Zenith and the Completed Vaults',
      years: '1454–1502',
      summary: 'The Thirteen Years\' War against the Teutonic Order freed Gdańsk to expand its trade autonomy under the Polish Crown. Rather than interrupting construction, the city\'s new political confidence accelerated it. The completion of the vaults in 1502 coincided with peak Hanseatic prosperity — and Hans Düringer\'s astronomical clock, completed 1464–1470, was the age\'s most spectacular mechanical achievement.',
      expanded: {
        whatChanged: 'The war years saw the final chapels endowed, the astronomical clock installed (1464–1470), and the last vaulting bays closed. Twenty-two altars and thirteen chapels were consecrated by different guilds and patrician families, each staking a claim to sacred space proportional to their wealth. Bishop Gruszczyński confirmed the church\'s primacy among the six Gdańsk parishes in 1456.',
        whyItHappened: 'Gdańsk\'s 1457 incorporation into Royal Prussia and its subsequent expansion of trade privileges under the Polish Crown produced a generation of merchant wealth unmatched in the city\'s history. The grain trade peaked; the amber trade was monopolised; the shipbuilding economy was at full capacity. Surplus capital flowed into stone and glass.',
        gdanskContext: 'The Thirteen Years\' War (1454–1466) ended the Teutonic Order\'s grip on Royal Prussia. Gdańsk paid directly for Polish military assistance and received extraordinarily broad trading privileges in return — effectively making it an autonomous city-state within the Commonwealth. The 1466 Peace of Thorn formalised this arrangement.',
        whyThisMattered: 'The completed basilica was a civic monument as much as a religious one. Gdańsk\'s merchants had collectively built the largest brick church in the world — a fact they certainly understood. The astronomical clock was not a devotional object alone but a statement of scientific and mechanical sophistication that situated the city at the cutting edge of European culture.',
      },
    },
    {
      id: 'lutheran',
      title: 'Lutheran Ascendancy',
      years: '1557–1793',
      summary: 'On 31 October 1557, communion under both species was introduced, declaring St. Mary\'s a Lutheran church. For 390 years it served as the principal Protestant parish of Gdańsk — its interior gradually transformed, altars dismantled, medieval paintings whitewashed, the theology of the pulpit replacing that of the altar.',
      expanded: {
        whatChanged: 'The confessional shift was swift but the physical transformation gradual. Medieval side altars were removed or reassigned; the pulpit gained architectural prominence as Lutheran word-centred liturgy displaced sacramental ceremony. The astronomical clock was retained as a marvel of civic heritage. Several major pieces of medieval art — including the Memling altarpiece — were displaced.',
        whyItHappened: 'Lutheran ideas had circulated in Gdańsk for three decades before 1557. The merchant elite\'s sympathy for Reform was partly theological and partly economic: Lutheran church governance reduced the financial claims of the Catholic hierarchy. When King Sigismund II Augustus granted the city religious freedom, the transition happened within months.',
        gdanskContext: 'Gdańsk under Lutheran governance remained a Polish Crown city with large Catholic minorities — royal officials, visiting Polish nobility, the Dominican community at St. Nicholas\'. The city\'s political skill lay in maintaining Polish royal goodwill while running its internal affairs on Protestant lines. Swedish wars (1626–1629, 1655–1660) and Russian siege (1734) tested this balance repeatedly.',
        whyThisMattered: 'The 390-year Lutheran period is St. Mary\'s longest confessional phase. It shaped the building\'s interior, the organisation of its clergy, the character of its congregation, and its relationship to the city\'s patrician families. When Catholicism returned in 1947, it returned to a building that had been Protestant longer than it had been medieval Catholic.',
      },
    },
    {
      id: 'prussia',
      title: 'Prussian Annexation and the Long Peace',
      years: '1793–1939',
      summary: 'Prussia\'s 1793 annexation of Gdańsk — briefly interrupted by Napoleon\'s Free City (1807–1814) — converted the great Hanseatic city into a provincial Prussian port. St. Mary\'s continued as the Lutheran Hauptkirche, its Gothic fabric maintained through the 19th century\'s romantic preservation movement, its congregation increasingly German-nationalist in character.',
      expanded: {
        whatChanged: 'The administrative transition to Prussia changed the political context without altering the confessional identity. The 19th century brought Gothic Revival restoration efforts — cleaning stonework, repairing vaulting, replacing some medieval elements with historicist reconstructions. Under the Free City of Danzig (1920–1939), the church remained Lutheran and German-cultural, caught between Polish political authority and German civic identity.',
        whyItHappened: 'Prussian and later German nationalism increasingly claimed Gdańsk\'s Gothic churches as expressions of German cultural heritage — a claim that distorted the multinational Hanseatic history of the city. The Free City period intensified this politicisation as ethnic tensions between the German majority and Polish minority sharpened through the 1930s.',
        gdanskContext: 'The 1920 establishment of the Free City of Danzig under League of Nations protection removed Gdańsk from German sovereignty but preserved its German character. The city existed in a political limbo — formally autonomous, economically dependent on the Polish Corridor, culturally German — until the Nazi annexation of 1939.',
        whyThisMattered: 'The long 19th-century peace preserved the building\'s physical fabric better than the preceding centuries of war and siege. It also froze the church\'s confessional identity at Lutheran long enough for that identity to become deeply embedded in Gdańsk\'s German-Protestant cultural self-understanding — an identity that the 1945 catastrophe would completely rupture.',
      },
    },
    {
      id: 'destruction',
      title: 'Fire, Catastrophe, and the Soviet Assault',
      years: '1939–1947',
      summary: 'The Soviet assault of March 1945 gutted the interior, collapsed the roof, and destroyed furnishings accumulated over six centuries. Within two years, the blackened shell had been reconsecrated — first as a field chapel, then formally as a Catholic church in 1947 — ending 390 years of Lutheran use in a single administrative act.',
      expanded: {
        whatChanged: 'Fire consumed the timber roof and most of the interior, destroying the Renaissance organ, damaging the astronomical clock, and reducing the vault plaster to rubble. The Hans Memling altarpiece that had hung in the church since 1473 had been evacuated; a copy took its place post-war. The confessional transformation happened simultaneously: returning the building to Catholic worship required a legal reassignment of property rights.',
        whyItHappened: 'The Soviet army\'s assault on Gdańsk in March 1945 burned approximately 90% of the historic city centre. St. Mary\'s became a target partly because it dominated the urban skyline — a navigational landmark for artillery. The post-war confessional reassignment followed automatically from the expulsion of the German Lutheran population and the arrival of Polish Catholic settlers.',
        gdanskContext: 'The battle for Gdańsk in March 1945 was one of the most destructive urban battles on the Eastern Front\'s final campaign. Soviet forces\'  systematic shelling and the fires that followed destroyed a city that had survived 700 years of Baltic conflict. The post-war population transfer was total: Gdańsk\'s German residents were expelled westward; Poles from Soviet-annexed eastern territories arrived.',
        whyThisMattered: 'The 1945 destruction and Catholic reconsecration mark the most dramatic confessional reversal in Gdańsk\'s history. A building that had been Lutheran longer than it had been medieval Catholic became Catholic again — not through religious reconversion but through demographic catastrophe. The rebuilt St. Mary\'s carries this double memory: the ambition of Hanseatic merchants and the violence of 20th-century war.',
      },
    },
    {
      id: 'resurrection',
      title: 'Post-War Resurrection and Architectural Continuity',
      years: '1947–present',
      summary: 'A decade of rebuilding — the vaults restored by 1955, the astronomical clock repaired, the roofline reconstructed — produced a church that reads as medieval but is substantially post-war. As Co-Cathedral of the Archdiocese of Gdańsk, St. Mary\'s has become the anchor of the city\'s reconstructed identity: a monument to what survived and what had to be re-created.',
      expanded: {
        whatChanged: 'The Gothic vaults were rebuilt vault-by-vault by Polish craftsmen under acute post-war material shortages. The astronomical clock required specialist repair over several years. The Zych organ of 1985 replaced the Renaissance instrument lost in 1945. The building was formally made Co-Cathedral of the Archdiocese of Gdańsk — a status it shares with Oliwa Cathedral.',
        whyItHappened: 'The Polish communist government\'s approach to heritage reconstruction was complex: ideologically it preferred secular monuments, but the political symbolism of rebuilding Gdańsk as a Polish city with Catholic churches was too valuable to ignore. St. Mary\'s reconstruction was both an architectural project and a nation-building act.',
        gdanskContext: 'Post-war Gdańsk was rebuilt on the foundation of deliberate historical reconstruction: the Long Market, the old town houses, the churches all rebuilt to their pre-war appearances even while communist ideology officially disapproved of religious building. The rebuilt city claimed continuity with the medieval and early-modern past despite the complete rupture of 1945.',
        whyThisMattered: 'The rebuilt St. Mary\'s embodies Gdańsk\'s most difficult historical paradox: a city that presents itself as ancient but is largely post-war construction. For its Catholic congregation it is a living cathedral; for architectural historians it is a case study in heritage reconstruction; for the city\'s identity it is irreplaceable — the largest brick church in the world, in the centre of a rebuilt city, carrying the memory of destruction and continuity simultaneously.',
      },
    },
  ],

  // ─── ST. CATHERINE'S ─────────────────────────────────────────────────────
  stcatherine: [
    {
      id: 'origins',
      title: 'The Oldest Parish and Its Polish Roots',
      years: '1227–1325',
      summary: 'St. Catherine\'s predates every other Gdańsk church by at least a generation. Founded in 1227 to serve the Old Town — the original Polish settlement that preceded the German Main Town — it represented the indigenous ecclesiastical presence that would persist through Teutonic administration, Polish royal rule, and Reformation alike.',
      expanded: {
        whatChanged: 'An initial church structure, almost certainly timber, was established in the Old Town around 1227. This was not a Teutonic foundation but a Polish one — part of the ecclesiastical organisation of Pomerelia before the Order\'s conquest. The parish territory encompassed the craftsmen\'s quarter west of the Main Town.',
        whyItHappened: 'The Christianisation of Pomerelia had been underway since the 12th century, and established parishes predated the Teutonic conquest of 1308. St. Catherine\'s survived the conquest as a functioning institution because the Order needed the administrative infrastructure of existing parishes, not because it valued the Polish ecclesiastical character they represented.',
        gdanskContext: 'The Old Town (Stare Miasto) and the Main Town (Główne Miasto) were legally distinct settlements throughout the medieval period. The Old Town was the older Polish core; the Main Town was the German merchant colony. St. Catherine\'s served the former — craftsmen, lesser tradespeople, and the local Polish population who had been there before the Hanseatic merchants arrived.',
        whyThisMattered: 'The 1227 foundation date makes St. Catherine\'s the institutional memory of pre-Hanseatic Gdańsk. Its survival across the Teutonic, Polish Royal, Lutheran, Prussian, and modern periods represents an unbroken line of parish ministry that predates the city\'s Hanseatic fame by centuries.',
      },
    },
    {
      id: 'gothic',
      title: 'Gothic Rebuilding and Craft Guild Patronage',
      years: '1326–1453',
      summary: 'The first brick cornerstone in 1326 transformed the Old Town\'s timber chapel into a hall church with aspirations matching its guild sponsors. Brewers, bakers, and butchers — the skilled trades of the Old Town — endowed chapels and bought burial rights, inscribing their corporate identities into the building\'s fabric. The 76-metre tower became the district\'s defining vertical presence.',
      expanded: {
        whatChanged: 'Brick construction proceeded across the 14th century, producing a hall church suited to the Old Town\'s scale. Guild chapels were endowed along the nave. The tower, which would become the carillon platform, rose to dominate the Old Town skyline. The church\'s interior filled with the votive objects and memorial furnishings of the prosperous craft masters who ran the district.',
        whyItHappened: 'Old Town guilds generated steady wealth from the beer, bread, and butchery trades that were essential to urban life. This was not the spectacular maritime wealth of the Main Town merchants — no astronomical clocks, no Memling altarpieces — but it was durable and sufficient to fund sustained architectural ambition across several generations.',
        gdanskContext: 'The Old Town guilds operated under their own civic regulations, distinct from but subordinate to the Main Town\'s patrician council. The 14th century saw the Old Town\'s craft economy growing in parallel with the Main Town\'s merchant economy — two distinct social worlds separated by a few hundred metres and an enormous difference in wealth and political power.',
        whyThisMattered: 'St. Catherine\'s Gothic expansion established the Old Town\'s architectural identity at a scale that balanced the Main Town\'s more spectacular building programme. The church became the spatial and institutional centre of the craft guilds — a role that would persist through the Lutheran period and beyond, though with changing confessional clothing.',
      },
    },
    {
      id: 'reformation',
      title: 'Early Lutheran Transition and Guild Continuity',
      years: '1454–1557',
      summary: 'St. Catherine\'s was among the first Gdańsk churches to adopt Lutheran worship, doing so by 1545 — more than a decade before the formal 1557 privilege. The craft guilds that had endowed its medieval chapels remained the backbone of its congregation; only the theology changed, not the social structure that underpinned it.',
      expanded: {
        whatChanged: 'Lutheran preaching and vernacular worship replaced the Latin Mass earlier here than in the Main Town\'s more prestigious parishes. The guild chapels were not systematically dismantled — the institutional relationships between the church and the Old Town trades were too important to disrupt — but the theological framework shifted decisively toward Reform.',
        whyItHappened: 'Luther\'s writings circulated in Gdańsk from the 1520s; the city\'s craftsmen were as receptive as its merchants. The Old Town\'s guilds had less to lose from confessional change than the Main Town\'s patricians, who worried about Polish royal disapproval. The Old Town adopted Reform with fewer political complications.',
        gdanskContext: 'Gdańsk\'s merchant class formally petitioned King Sigismund II Augustus for religious freedom, receiving the 1557 privilege as a political concession in exchange for continued trade cooperation. But in practice, Reform had already swept the parishes before the legal framework existed to authorise it. The 1557 privilege retrospectively legitimised what had already happened.',
        whyThisMattered: 'St. Catherine\'s early Lutheran adoption made it a laboratory for Reformed parish practice before the city\'s formal confession changed. The survival of guild organisation through the confessional transition demonstrates that civic institutions were more durable than religious loyalties — a pattern that would repeat across Gdańsk\'s church history.',
      },
    },
    {
      id: 'astronomer',
      title: 'The Astronomer\'s Church',
      years: '1557–1793',
      summary: 'Johannes Hevelius — born into the brewery families of the Old Town, baptised at St. Catherine\'s — built his observatory on Korzenna Street and charted the moon from rooftop platforms overlooking the district. When he died in 1687, the church received his tomb: a parish of brewers and bakers became the burial place of one of the 17th century\'s greatest scientists.',
      expanded: {
        whatChanged: 'The Lutheran parish continued its craft-guild ministry while producing, from its own congregation, Gdańsk\'s most internationally celebrated intellectual. Hevelius\'s observatory (1634) was built adjacent to the church, connecting the parish physically to the cutting edge of European astronomy. The carillon installed in 1739 added a musical dimension — 35 bells — that made the tower audible across the Old Town.',
        whyItHappened: 'Hevelius came from the prosperous brewery families that had always supported St. Catherine\'s. His scientific achievements were funded by his own commercial success and by the patronage of European monarchs, not by the church. But the church provided the intellectual and social milieu — literate, prosperous, connected to Hanseatic trade networks — that made such a career possible.',
        gdanskContext: 'Gdańsk in the 17th century was a city of remarkable intellectual life: home to the astronomer Hevelius, the philosopher Schopenhauer\'s family connections, and the commercial intelligence networks of a major Baltic entrepôt. The city\'s Hanseatic cosmopolitanism made it receptive to the new natural philosophy of the Scientific Revolution.',
        whyThisMattered: 'Hevelius\'s tomb transformed St. Catherine\'s symbolic identity. A parish church of the working crafts became the resting place of a man whose maps of the moon were used by astronomers for a century. The carillon gave the church its most distinctive public voice. Both the scientific legacy and the musical tradition persist to the present — the carillon was rescued from the catastrophic 2006 fire, which would have been its end.',
      },
    },
    {
      id: 'fire',
      title: 'Carmelite Guardianship and the 2006 Fire',
      years: '1945–present',
      summary: 'The Soviet assault damaged the tower and roof in 1945. In the aftermath, the church was transferred to the Carmelite Order — a new chapter entirely unlike any in its 718-year history. The catastrophic 2006 fire, which destroyed the roof and threatened the famous carillon, became the most severe peacetime crisis the building had ever faced.',
      expanded: {
        whatChanged: 'The German Lutheran congregation was expelled with the rest of Gdańsk\'s German population. The Carmelites (OCarm) arrived to take over a damaged building and led the restoration across subsequent decades. In 2006, an accidental fire during restoration work consumed the roof, collapsing the vault surface and destroying the interior fittings. The 50-bell concert carillon — installed progressively from 1989 — was rescued.',
        whyItHappened: 'The post-1945 assignment of churches to religious orders reflected practical need as much as ecclesiastical planning: there were not enough diocesan clergy for all the churches requiring restoration. The Carmelites\' arrival was part of a broader redistribution of religious communities across formerly German territories. The 2006 fire resulted from inadequate fire safety during a construction project.',
        gdanskContext: 'Post-1945 Gdańsk required the simultaneous restoration of a destroyed city and the construction of a new social order. Churches were assigned to whatever religious communities were available; pastoral needs drove decisions more than historical continuity. The communist era\'s resource constraints meant many restorations were incomplete — contributing to the vulnerability that allowed the 2006 fire to spread.',
        whyThisMattered: 'The Carmelite period makes St. Catherine\'s the only major Gdańsk church to have changed not just confession but guardianship order after 1945. The 2006 fire tested the city\'s commitment to a building that is not architecturally spectacular but historically foundational — and the rescue of the carillon demonstrated that the musical tradition mattered more than the structure that housed it.',
      },
    },
  ],

  // ─── ST. NICHOLAS' BASILICA (DOMINICAN) ──────────────────────────────────
  stnicolaus: [
    {
      id: 'foundation',
      title: 'Dominican Foundation and the Ministry of Preaching',
      years: '1227–1347',
      summary: 'The Dominicans arrived in Gdańsk in 1227 — the same year as St. Catherine\'s earliest records — with a mission entirely different from a territorial parish: popular preaching, public debate, and the mobilisation of lay piety through confraternities. Their presence predated the Teutonic takeover and would survive every subsequent political convulsion.',
      expanded: {
        whatChanged: 'A Dominican friary was established with a church serving not a parish territory but all social classes who attended the friars\' public sermons. Confraternities organised lay devotion around Dominican practice. The friary became a centre of theological education, connected to the wider Dominican academic network and its university presence across Europe.',
        whyItHappened: 'The mendicant orders were a 13th-century response to the growth of urban populations whose spiritual needs the territorial parish system could not adequately address. Dominicans targeted towns and ports — exactly what Gdańsk was becoming — and offered sophisticated preaching that appealed to literate merchants as much as to the poor.',
        gdanskContext: 'The 13th century was the formative period for Gdańsk\'s institutional landscape. The Teutonic Order\'s 1308 conquest reorganised the city\'s political and economic structure, but the mendicant orders\' presence predated this and was too well-established to be easily dislodged. The Dominicans negotiated their way through the transition from Pomeranian ducal to Teutonic rule.',
        whyThisMattered: 'The Dominican foundation established the institutional longevity that would become St. Nicholas\'s defining characteristic. Nearly 800 years of continuous Dominican presence in one city is extraordinary by any measure — and that continuity was possible only because the Dominicans were skilled at surviving political transitions that destroyed other religious communities.',
      },
    },
    {
      id: 'gothic_plague',
      title: 'Gothic Rebuilding and Plague Ministry',
      years: '1348–1453',
      summary: 'The Black Death arrived in the Baltic in 1349, and the Dominicans\' ministry to the dying gave them a civic role that no subsequent authority could easily displace. The 1348 cornerstone of the new brick church rose alongside the city\'s recovery from epidemic, funded by a community deeply aware of its mortality.',
      expanded: {
        whatChanged: 'The brick Gothic church took shape over the later 14th century: a hall church appropriate to the Dominican preaching model, with an interior designed for large lay congregations rather than monastic seclusion. Confraternity chapels were endowed along the nave. The church accumulated the votive gifts and memorial furnishings of a community that considered the Dominicans its most reliable intercessors.',
        whyItHappened: 'Plague concentrated testamentary bequests as dying citizens sought spiritual insurance. Dominican confraternities offered structured lay piety — regular prayers for deceased members, access to burial in a prestigious mendicant churchyard — in exchange for membership dues that funded both pastoral work and building campaigns.',
        gdanskContext: 'The Black Death reduced the Baltic region\'s population by an estimated 30–40% in its first wave. Gdańsk recovered and grew — the grain trade\'s logistical advantages proved resilient — but the plague cycles of the 14th and 15th centuries left permanent marks on devotional culture: an intensified focus on death, intercession, and the afterlife that the Dominicans were positioned to address.',
        whyThisMattered: 'The Dominican plague ministry established the friary\'s reputation as a community that stayed when others fled. This moral capital accumulated across epidemic cycles and became, by the time of the Reformation, the Dominican community\'s most important asset — the reason the city\'s patrician elite, even those sympathetic to Reform, was reluctant to force a rupture with a community that had served their families for generations.',
      },
    },
    {
      id: 'reformation_resistance',
      title: 'Reformation Storm and Catholic Endurance',
      years: '1453–1578',
      summary: 'The 1525 Tumult brought mob violence to the Dominican friary — the monks attacked, the building damaged. Yet the Dominicans survived. When 1557 converted every other major Gdańsk church to Lutheran use, St. Nicholas\' remained Catholic. For decades it was the only public space where the city\'s Catholic minority could worship openly.',
      expanded: {
        whatChanged: 'During the 1525 Tumult, the Dominican friary was attacked by Protestant crowds, and the community was temporarily dispersed. The monks eventually returned through a combination of civic protection and political negotiation. After 1557, as every other major church became Lutheran, St. Nicholas\' became the sole Catholic refuge — serving royal officials, Polish merchants, and the devout who had not converted.',
        whyItHappened: 'The Dominicans\' survival of the Reformation was not inevitable: it required continuous political skill, the support of the Polish Crown (which valued a Catholic presence in its richest port city), and the protection of patrician families whose commercial ties to Catholic Poland made them reluctant to allow the complete elimination of Catholic institutional life in Gdańsk.',
        gdanskContext: 'Gdańsk\'s relationship with the Polish Crown required the city to tolerate some Catholic presence. The Polish king could not easily trade with or politically rely on a city that had expelled the Church entirely. The Dominican community at St. Nicholas\' served as the minimum viable Catholic presence — enough to maintain the relationship without threatening Protestant dominance.',
        whyThisMattered: 'The decision to maintain Catholic worship at St. Nicholas\' shaped the church\'s identity permanently. The building was never Lutheranised: its Gothic interior survived intact, its altars undemolished, its confessional function uninterrupted. This is the physical explanation for why St. Nicholas\' retains the richest medieval and Baroque Catholic interior of any Gdańsk church today.',
      },
    },
    {
      id: 'baroque',
      title: 'Baroque Interior and the Hildebrandt Organ',
      years: '1578–1793',
      summary: 'Denied elsewhere in the city, Counter-Reformation artistic patronage concentrated at St. Nicholas\'. The 17th and 18th centuries produced a succession of Baroque altars, paintings, and stucco that transformed the Gothic interior into one of the most complete Baroque church interiors in northern Poland. Friedrich A. Hildebrandt\'s organ of 1755 crowned this period.',
      expanded: {
        whatChanged: 'The church accumulated twenty Baroque side altars, a monumental high altar of 1647, stucco decorations, and an extensive cycle of 17th-century paintings — all funded by the Catholic community denied access to any other major Gdańsk church. Hildebrandt\'s organ of 1755, with its richly carved case, was the final and grandest element of this 150-year enrichment programme.',
        whyItHappened: 'Gdańsk\'s Catholic minority — concentrated among Polish nobility visiting the city, royal officials, foreign merchants, and the persistently devout — had nowhere else to direct their patronage. The compression of Catholic artistic activity into a single church produced an intensity of accumulation that no other church could match. The Counter-Reformation\'s emphasis on beauty as apologetics reinforced this impulse.',
        gdanskContext: 'The 17th century was Gdańsk\'s most turbulent period: Swedish wars (1626–1629, 1655–1660), the Russo-Polish siege of 1734, and the beginning of the city\'s long economic decline as the Baltic grain trade shifted. Through all of this, St. Nicholas\' remained a sanctuary — physically and spiritually — for the city\'s Catholic community.',
        whyThisMattered: 'The Baroque accumulation at St. Nicholas\' is the direct consequence of confessional compression. Had Gdańsk maintained two or three Catholic churches, the artistic energy would have dispersed. Because there was only one, the interior became extraordinarily dense. This is why St. Nicholas\' today contains the most complete surviving Baroque interior of any Gdańsk church — including all the others that were destroyed in 1945.',
      },
    },
    {
      id: 'survival',
      title: 'Survival Intact and Basilica Elevation',
      years: '1793–present',
      summary: 'Prussian annexation brought administrative pressure but no confessional change. In March 1945, when Soviet forces reduced 90% of Gdańsk\'s historic city centre to rubble, St. Nicholas\' emerged virtually undamaged — the only major church in the city to do so. The Dominicans resumed services within weeks. In 2009, Pope Benedict XVI elevated it to Minor Basilica.',
      expanded: {
        whatChanged: 'The Prussian period brought a new administrative context but did not touch the church\'s confessional identity. The 1945 survival was near-miraculous: the building\'s location relative to the main fire lines, combined with some protective measures taken by the Dominican community, spared the Gothic interior, the Baroque altars, and the Hildebrandt organ. The 2009 elevation to Minor Basilica recognised the historical significance.',
        whyItHappened: 'The survival of 1945 resulted from a combination of location (slightly removed from the worst fire zones), structural mass (Gothic brick construction resists fire differently from timber-roofed churches), and the Dominicans\' own efforts to protect the building. The Basilica elevation reflected an institutional recognition of nearly 800 years of unbroken Dominican Catholic ministry — a record with few parallels in northern Europe.',
        gdanskContext: 'Post-1945 Gdańsk needed institutions with genuine historical continuity to anchor the new Polish city\'s claims to ancient heritage. St. Nicholas\' — intact, Dominican, continuously Catholic since 1227 — was the single most powerful counterargument to the narrative that Gdańsk had always been German. Its survival was therefore politically as well as architecturally significant.',
        whyThisMattered: 'St. Nicholas\' status as the only major undamaged historic church in Gdańsk gave it an irreplaceable role in the post-war reconstruction of the city\'s cultural identity. Its Baroque interior is the only surviving evidence of the artistic wealth that once filled all of Gdańsk\'s churches. Every guidebook, every tourist, every scholar who wants to see what was lost in 1945 comes here to see what was not.',
      },
    },
  ],

  // ─── SS. PETER & PAUL ─────────────────────────────────────────────────────
  stpeterpaul: [
    {
      id: 'craft_origins',
      title: 'Craft Guild Parish and the Lastadia Shipyard',
      years: '1385–1456',
      summary: 'Born as a chapel for the Lastadia district\'s shipyard workers, Ss. Peter & Paul served the people who built and maintained Gdańsk\'s maritime economy rather than those who owned it. Ship carpenters, weavers, and rope-makers endowed the branch church of St. Mary\'s with the practical piety of skilled labour — and eventually won independent parish status in 1456.',
      expanded: {
        whatChanged: 'From an undocumented chapel in 1385 to an independent hall church by the early 15th century, the building grew with the Lastadia district. The fortress-like western façade — unique among Gdańsk churches — was added in 1486, giving the Old Suburb church an architectural assertiveness that exceeded the modest wealth of its congregation. The Petrischule (1436) began educating craftsmen\'s children in a tradition that continues as the Copernicus Lyceum today.',
        whyItHappened: 'The Lastadia was Gdańsk\'s shipbuilding and warehousing district — economically essential but socially subordinate. Its workers needed parish infrastructure that the distant St. Mary\'s could not efficiently provide. The 1456 grant of independent parish status reflected both the district\'s growing population and the ability of skilled craftsmen to organise political pressure through their guild structures.',
        gdanskContext: 'The Lastadia district sat outside the Main Town\'s fortifications, in the orbit of the Old Suburb but not fully integrated into it. The guild craftsmen who lived and worked there occupied a middle social position: skilled and moderately prosperous, but without the political access of the Main Town merchant elite.',
        whyThisMattered: 'The connection between Ss. Peter & Paul and the maritime trades embedded the church in Gdańsk\'s economic foundation. The Petrischule is the most durable legacy — a school for craftsmen\'s children that has run continuously for nearly 590 years. Tiedemann Giese, priest here around 1504 and Copernicus\'s closest friend, represents the unexpected intellectual reaches of an apparently modest institution.',
      },
    },
    {
      id: 'calvinist',
      title: 'Calvinist Temple and Dutch Reformed Dominance',
      years: '1590–1807',
      summary: 'After a brief Lutheran phase (1557–1590), the church was seized by the Reformed (Calvinist) congregation — Gdańsk\'s Dutch merchant community, whose grain-banking operations were central to the city\'s prosperity. For over two centuries Ss. Peter & Paul was the principal Calvinist temple of the Baltic\'s richest port.',
      expanded: {
        whatChanged: 'The 1590 Calvinist seizure stripped whatever Lutheran furnishings had accumulated since 1557. Reformed worship required a radically simplified interior: no images, no altars, focus on the pulpit and the Word. The Dutch congregation who dominated the church were connected to Amsterdam\'s Reformed banking and trading networks — their church reflected the austere elegance of the Dutch Reformed tradition.',
        whyItHappened: 'Gdańsk\'s Dutch community was the city\'s most financially sophisticated element: the grain factors who extended credit, the insurers of Baltic shipping, the bankers whose letters of exchange connected Gdańsk to Antwerp and Amsterdam. Calvinist theology was associated with precisely this commercial elite across northern Europe. The church\'s location near the Lastadia shipyards served a district shifting from craft labour to commercial speculation.',
        gdanskContext: 'The 1651 agreement between Gdańsk\'s Lutheran majority and its Calvinist minority allocated two churches for Reformed worship: Ss. Peter & Paul and St. Elizabeth\'s. This formal accommodation of Calvinist worship was unusual in the Baltic — most Lutheran cities refused it — and reflected Gdańsk\'s dependence on its Dutch commercial partners.',
        whyThisMattered: 'The Calvinist phase embedded a distinct confessional memory in a church that had already been Catholic and Lutheran. By the time the French siege of 1807 turned the building into a warehouse, Ss. Peter & Paul had served five denominations — a record of confessional instability that reflected the larger instabilities of Gdańsk\'s political and economic history.',
      },
    },
    {
      id: 'wars_ruin',
      title: 'Siege Damage, Warehouses, and Ruin',
      years: '1734–1945',
      summary: 'A Russian shell in 1734, French military use in 1807, Russian siege damage in 1813 — Ss. Peter & Paul absorbed more concentrated war damage than almost any other Gdańsk church before 1945 finally gutted what remained. The building spent decades oscillating between fragile recovery and military requisition.',
      expanded: {
        whatChanged: 'The 1734 Russian bombardment during the siege of Gdańsk struck the interior. Napoleon\'s forces in 1807 converted the church to a hay warehouse — the most complete de-sacralisation possible. The 1813 Russian siege lasting nearly a full year caused additional structural damage. Military use alternated with fragile religious recovery until the Soviet assault of 1945 reduced the building to a roofless shell.',
        whyItHappened: 'The church\'s location on the urban fringe, near the Lastadia waterfront, placed it in the path of every military approach to the city. Sieges were not random — they targeted the areas that controlled access to the harbour. Ss. Peter & Paul had the misfortune of sitting in a militarily contested zone across two centuries of conflict.',
        gdanskContext: 'The three great sieges of 1734, 1807, and 1813 marked Gdańsk\'s transition from Hanseatic city-state to Napoleonic pawn to Prussian provincial town. Each siege left physical damage; each recovery was incomplete; each subsequent conflict found the building weaker than before. The pattern reveals the vulnerability of peripheral institutions in a contested city.',
        whyThisMattered: 'The cumulative war damage helps explain why Ss. Peter & Paul\'s reconstruction after 1945 took fifty years rather than ten. A building that had been progressively weakened across two centuries of sieges lacked the structural integrity that allowed other churches to be more quickly restored. The hidden pulpit of 1696 — preserved from Soviet looting — is perhaps the most poignant survival from this long history of damage.',
      },
    },
    {
      id: 'armenian',
      title: 'Armenian Catholic Sanctuary and Displaced Memory',
      years: '1958–present',
      summary: 'In 1958, the church passed to Gdańsk\'s Armenian Catholic community — displaced from Stanisławów (now Ivano-Frankivsk) by Soviet annexation. They brought the Miraculous Image of Our Lady of Grace, smuggled from Soviet territory. The fifty-year reconstruction ended with reconsecration in 2006, when the church became a Marian sanctuary carrying the memory of a lost city.',
      expanded: {
        whatChanged: 'Father Filipiak began a reconstruction effort against systematic communist bureaucratic obstruction: permits denied, building materials unavailable, work repeatedly suspended. The Armenian community\'s identity — defined by displacement from the eastern Kresy borderlands — shaped the church\'s spiritual character. The Miraculous Image, smuggled from Stanisławów before Soviet confiscation, became the sanctuary\'s central devotional object.',
        whyItHappened: 'The post-war population transfer created communities of displaced Poles across the western territories, including communities from specific cities and regions who brought their devotional traditions with them. The Armenian Catholics of Stanisławów were a distinct sub-group within this larger displacement — a community defined not just by nationality but by a specific urban heritage they carried to a new city.',
        gdanskContext: 'Post-war Gdańsk was simultaneously rebuilding a destroyed city and constructing a new social fabric from displaced populations. The Armenian Catholics of Stanisławów were one of dozens of such communities arriving in a city that had no established tradition of accommodating them. The communist government\'s obstruction of religious building was particularly intense in Gdańsk, given the city\'s role as a centre of Polish Catholic identity.',
        whyThisMattered: 'The Armenian Catholic phase gives Ss. Peter & Paul a unique position in Gdańsk\'s confessional landscape: the only major church currently serving a non-Latin Eastern Catholic rite. The church is simultaneously a monument to five centuries of confessional change, a memorial to the lost world of the eastern Kresy, and an active Armenian Catholic sanctuary — a palimpsest of histories layered into a single building.',
      },
    },
  ],

  // ─── HOLY TRINITY (FRANCISCAN CONVENTUAL) ────────────────────────────────
  sttrinity: [
    {
      id: 'franciscan',
      title: 'Franciscan Foundation and Mendicant Ministry',
      years: '1419–1525',
      summary: 'The Franciscan Conventuals arrived in Gdańsk\'s Old Suburb in 1419, establishing a ministry among the poorest urban residents — the market porters, seasonal labourers, and migrant workers of the city\'s most densely packed district. Their church grew into the largest Franciscan complex in Poland, funded through a paradox: wealthy patrons buying burial rights in a church of the poor.',
      expanded: {
        whatChanged: 'Construction of the brick hall church began in 1420 and continued for ninety-five years, producing a building of exceptional scale for a mendicant foundation. The St. Anne Chapel (1481), funded by the guild of the same name, was the most significant addition. The monastery wing supported a community of friars engaged in preaching, confession, and the management of the burial economy that financed them.',
        whyItHappened: 'Franciscan mendicant spirituality attracted wealthy patrons who wanted burial in a church of apostolic poverty — the paradox of status-conferring humility. Patrician families and guild masters endowed burial chapels and commissioned masses for their souls, providing the capital that built the enormous church while the theology of poverty remained the friars\' nominal position.',
        gdanskContext: 'The Old Suburb (Stare Przedmieście) was Gdańsk\'s poorest and most populous district, immediately south of the Main Town but outside its walls and privileges. Seasonal workers, artisans without guild membership, market traders, and the urban poor who sustained the city\'s daily life lived here. The Franciscans\' ministry was genuinely directed at these populations, even as its construction was funded by wealthier donors.',
        whyThisMattered: 'The Franciscan complex\'s scale was possible only because wealthy patronage competed with poverty vows for influence over the building programme. The result — the largest Franciscan church in Poland — embodies this tension. The Academic Gymnasium that occupied the monastery wing from 1556 would inherit this same paradox: an institution of intellectual excellence housed in buildings built for the poor.',
      },
    },
    {
      id: 'gymnasium',
      title: 'Academic Gymnasium and Lutheran Scholarly Life',
      years: '1525–1807',
      summary: 'Expelled in 1524, the Franciscan friars left behind a complex too large and too well-built to demolish. The monastery wing became Gdańsk\'s Academic Gymnasium in 1556 — the city\'s premier school for 250 years. The church served as a Lutheran parish while its cloister educated the humanist elite of the Hanseatic world.',
      expanded: {
        whatChanged: 'The friars\' expulsion during the Reformation wave left the monastery physically intact. The decision to repurpose the complex as an Academic Gymnasium rather than demolish or subdivide it was one of the most consequential preservation decisions in Gdańsk\'s history. The Gymnasium attracted scholars across the Baltic region and produced graduates who spread across the Hanseatic world. The church itself became a Lutheran parish.',
        whyItHappened: 'Lutheran humanist culture valued education as a reforming instrument. The creation of a Gymnasium in a secularised monastery complex was a standard Reformation adaptation across northern Europe. In Gdańsk, the Franciscan complex was the largest available secular building — and its cloister, gardens, and library rooms were ideal for academic purposes.',
        gdanskContext: 'The Academic Gymnasium connected Gdańsk\'s intellectual life to the European Republic of Letters. Johannes Hevelius, though baptised at St. Catherine\'s, lived in the intellectual milieu the Gymnasium created. The school trained lawyers, merchants, and scholars who staffed the city\'s administrative and commercial apparatus.',
        whyThisMattered: 'The 250-year Gymnasium period is the Holy Trinity complex\'s most intellectually significant phase. It demonstrates how Reformation appropriation of monastic property could produce cultural institutions of lasting value. The National Museum\'s current occupation of the cloister wing — housing the Department of Old Art — is a direct continuation of this tradition of cultural-institutional use for a building that was built for something else entirely.',
      },
    },
    {
      id: 'franciscan_return',
      title: 'Post-War Franciscan Return and Cultural Heritage',
      years: '1807–present',
      summary: 'Napoleonic commandeering (1807) and Russian siege damage (1813) preceded the Gymnasium\'s 1817 departure. The 1945 assault left the nave intact — a near-miracle attributed to the medieval timber roof\'s construction. The Franciscan Conventuals returned immediately after 1945, while the cloister became the National Museum\'s Department of Old Art.',
      expanded: {
        whatChanged: 'The French army\'s use of the church as a hospital during the 1807 siege, followed by the Russian siege of 1813, damaged the building without destroying its structural core. The Gymnasium departed in 1817 when Prussian educational reforms moved it. After 1945, the Franciscan Conventuals (OFMConv) — distinct from the original Observant founders — took over the church while the National Museum inherited the monastery wing.',
        whyItHappened: 'The medieval timber roof\'s survival in 1945 was partly structural luck: the roof\'s construction style was less susceptible to the firestorm than the timber frameworks of other churches. The Franciscan Conventuals\' arrival reflected the same post-war redistribution of religious communities seen across all formerly German territories — new guardians for rebuilt or survived churches.',
        gdanskContext: 'The dual occupation of Holy Trinity and the National Museum in the same complex created an unusual partnership between active religious and cultural heritage use. The former monastery\'s cloister houses the most important collection of medieval Pomeranian art in existence — much of it gathered from churches destroyed in 1945. What the fires removed from other buildings was saved here.',
        whyThisMattered: 'The survival of the medieval timber roof makes Holy Trinity a building of exceptional architectural significance — one of very few structures in Gdańsk where a medieval fabric element survived 1945 intact. The dual Franciscan-museum occupation continues the long tradition of Holy Trinity as an institution that serves multiple functions simultaneously: parish church, heritage repository, and architectural monument.',
      },
    },
  ],

  // ─── ST. BRIDGET'S ────────────────────────────────────────────────────────
  stbrigid: [
    {
      id: 'birgittine',
      title: 'Birgittine Foundation and the Double Monastery',
      years: '1350–1525',
      summary: 'The Birgittine order — a double monastery of monks and nuns under an abbess, one of only seventy ever founded worldwide — was established at Gdańsk in 1394, seeded by the arrival of St. Birgitta\'s relics twenty years earlier. The austere brick church served an educated, literate community of women from prosperous merchant families.',
      expanded: {
        whatChanged: 'After a precursor chapel around 1350, the formal Birgittine foundation arrived in 1394, sparked directly by the 1374 arrival of St. Birgitta\'s relics from Sweden. The brick church, begun in 1396, was completed in 1514 — a century-long construction typical of major Gdańsk buildings. The double monastery housed both monks and nuns under an abbess, following St. Birgitta\'s Rule of the Saviour.',
        whyItHappened: 'St. Birgitta of Sweden had died in 1373 and was canonised in 1391 — precisely the period when Gdańsk was establishing this foundation. The Swedish-Hanseatic trade connections that brought Birgitta\'s relics to Gdańsk reflect the Baltic\'s tight cultural as well as commercial networks. Merchant families valued the Birgittines\' emphasis on intensive prayer and literacy.',
        gdanskContext: 'The late 14th century saw Gdańsk actively building its institutional landscape: the Birgittines arriving from the Swedish sphere, the Franciscans already established, the Dominicans a century old. The city was constructing the ecclesiastical infrastructure appropriate to a major Hanseatic entrepôt — diversified, international, and commercially sophisticated.',
        whyThisMattered: 'The Birgittine foundation gave Gdańsk a connection to the Swedish-Baltic cultural sphere that its other institutions lacked. More practically, it created a community of educated women engaged in serious theological reading and prayer — an intellectual tradition quite different from the male-dominated academic world of the Dominican and Franciscan schools.',
      },
    },
    {
      id: 'lutheran_parish',
      title: 'Lutheran Parish and Secular Absorption',
      years: '1525–1817',
      summary: 'The 1525 Tumult disrupted the convent; King Sigismund I intervened. But the Birgittines\'s institutional survival was short-lived: by 1587 the nuns had departed and the church became a Lutheran parish. Prussian secularisation in 1817 extinguished the last trace of the original monastic chapter, leaving a simple suburban parish church with an extraordinary past.',
      expanded: {
        whatChanged: 'After surviving the 1525 Tumult under royal protection, the Birgittine community\'s position became untenable as Lutheran Gdańsk progressively withdrew institutional support. By 1587, the convent closed and the church was reassigned as a Lutheran parish. Its Birgittine character was effaced — the double monastery architecture repurposed, the nun\'s choir demolished or converted. Prussian secularisation in 1817 completed the dissolution of whatever legal continuity remained.',
        whyItHappened: 'Female monastic communities were particularly vulnerable to Reformation pressure: they lacked the political connections of male orders, the economic resources to resist closure, and the legal standing to appeal to royal authority as effectively. The Lutheran city council had no interest in maintaining a Swedish-affiliated double monastery with papal connections.',
        gdanskContext: 'The disappearance of female religious communities from Gdańsk was total after the Reformation: not a single convent survived the 16th century in active form. The Birgittines were the last to go. Their departure completed the elimination of organised female religious life from a city that had hosted it for less than two centuries.',
        whyThisMattered: 'The effacement of the Birgittine identity is what makes the post-1945 history so surprising: a church stripped of its founding purpose in the 16th century, converted to secular parish use, heavily damaged in the 20th century, would be reborn as one of the most politically significant churches in Cold War Europe. The Birgittine founding story was irrelevant to this later significance — but the building\'s survival was not.',
      },
    },
    {
      id: 'solidarity',
      title: 'Solidarity Church and Political Spirituality',
      years: '1970–present',
      summary: 'When the Gdańsk shipyard workers launched the Solidarity trade union in August 1980, St. Bridget\'s became their church — a gathering point for workers, intellectuals, and dissidents under Father Henryk Jankowski. For a decade it was one of the few spaces in communist Poland where political opposition could speak openly under the protection of the cross.',
      expanded: {
        whatChanged: 'Reconsecrated for Catholic worship in 1970 after post-war rebuilding, the church gained national significance in 1980 when Lech Wałęsa and the striking shipyard workers made it their spiritual home. Father Jankowski\'s charismatic and polarising ministry transformed the church into a political as well as religious space. The monumental amber altar — begun in 2001 and dedicated 2017 — encodes this memory in a permanent artistic form.',
        whyItHappened: 'The Catholic Church was the only institution in communist Poland with sufficient independence and moral authority to provide cover for political opposition. Individual priests could extend this cover to specific communities — and Father Jankowski\'s willingness to do so made St. Bridget\'s simultaneously a church and a resistance space. The proximity to the Gdańsk Shipyard, where Solidarity was born, made the geographic connection literal.',
        gdanskContext: 'Gdańsk in 1980 was the epicentre of the most significant labour movement in Cold War Eastern Europe. The Solidarity strikes that began at the Lenin Shipyard in August 1980 produced the first independent trade union in the Soviet bloc. St. Bridget\'s role as the movement\'s church gave it a significance far beyond its local congregation, connecting it to a political struggle watched across the world.',
        whyThisMattered: 'The Solidarity connection transformed St. Bridget\'s from a modest post-war Catholic parish into a symbol of Polish resistance and civil society. This is perhaps the most radical identity transformation any Gdańsk church has undergone — not through confessional change but through political history. The amber altar, still being assembled, will carry this memory into centuries the Birgittine founders could not have imagined.',
      },
    },
  ],

  // ─── ST. JOHN'S ──────────────────────────────────────────────────────────
  stjohn: [
    {
      id: 'waterfront',
      title: 'Waterfront Parish and the Harbour Economy',
      years: '1358–1465',
      summary: 'The closest major church to the Motława quays, St. John\'s served the people who made the harbour work — stevedores, ship chandlers, customs officials, fishmongers — rather than the merchants who profited from it. Its parish was the living membrane between the city\'s commercial aspiration and its physical reality: the labour of the waterfront.',
      expanded: {
        whatChanged: 'A parish church was established in 1358 for the Main Town\'s eastern quarter, closest to the river. The brick cornerstone of 1360 began a construction that expanded substantially around 1465, producing a hall church with the stellar vaulting typical of late-Gdańsk Gothic. The churchyard served as the site of the city\'s fish market — making the sacred and commercial literally adjacent.',
        whyItHappened: 'The waterfront district generated its own labour community separate from the inland merchant quarters. Stevedores, chandlers, and harbour workers needed parish infrastructure distinct from the wealthy patrician parishes of the Main Town interior. The church\'s modest endowment compared to St. Mary\'s reflects the moderate prosperity of harbour labour rather than merchant capital.',
        gdanskContext: 'The Motława waterfront was Gdańsk\'s economic heart — the quays where grain was loaded, amber was weighed, and Hanseatic factors conducted their transactions. This was the most physically active part of the city: constantly crowded, noisy, and commercially intense. St. John\'s served this world rather than the counting houses and guild halls further inland.',
        whyThisMattered: 'St. John\'s location and congregation embedded it in the working economy of the Baltic trade in a way that the patrician churches of the Main Town interior were not. Its story is the story of the labour that made Hanseatic prosperity possible — less celebrated than the merchants who directed it, but more fundamental to its daily operation.',
      },
    },
    {
      id: 'gothic_guild',
      title: 'Late Gothic Expansion and Harbour Guild Networks',
      years: '1465–1557',
      summary: 'The substantial expansion of around 1465 produced the stellar-vaulted hall church that survives today in outline. Guild-endowed chapels along the nave reflected the waterfront trades — stevedores, ship carpenters, chandlers — whose collective prosperity was embedded in the building\'s fabric. A devastating fire in 1543 severely damaged the interior just fourteen years before the Lutheran transition arrived.',
      expanded: {
        whatChanged: 'The Gothic hall church was enlarged and vaulted with stellar ribbing — one of the finest surviving examples of late Gdańsk Gothic craftsmanship. Guild chapels along the nave endowed by the harbour trades gave individual confraternities a spatial claim within the church. The 1543 fire gutted much of the interior, requiring emergency repairs that were never fully completed before the confessional transition of 1557.',
        whyItHappened: 'The expansion coincided with the post-1457 surge in Gdańsk\'s prosperity under Polish royal protection. The waterfront trades were integral to this prosperity — without the stevedores who loaded the grain ships and the chandlers who provisioned them, the trade that built St. Mary\'s vaults would not have moved. The guild chapels were their claim on a church they could not afford to build at St. Mary\'s scale.',
        gdanskContext: 'The 1454–1466 Thirteen Years\' War freed Gdańsk from Teutonic constraints and triggered a building boom across all parishes. St. John\'s expansion was the waterfront district\'s share of this prosperity. The 1543 fire was not unique — several Gdańsk churches were damaged by fire in this period before the more organised Lutheran transition reconfigured the city\'s ecclesiastical priorities.',
        whyThisMattered: 'The stellar vaulting installed in the expansion is St. John\'s most architecturally significant surviving element. Its retention in the post-1945 ruin — visible through the open shell — connects the Baltic Cultural Centre\'s cultural events to the medieval craft economy that financed their setting. The guild chapels are gone, but the structural ambition that housed them remains.',
      },
    },
    {
      id: 'lutheran',
      title: 'Lutheran Parish on the Motława',
      years: '1557–1945',
      summary: 'Three and a half centuries of Lutheran worship at the Motława waterfront passed without the dramatic confessional crises that marked St. Peter & Paul or the intellectual prestige of Holy Trinity. St. John\'s was a working parish — unspectacular, consistent, serving successive generations of harbour-adjacent workers through Swedish sieges, Napoleonic disruptions, and long periods of provincial routine.',
      expanded: {
        whatChanged: 'The 1557 transition brought Lutheran worship to a congregation that had already begun reforming its practice in the preceding decade. Altar furnishings were simplified; the pulpit assumed liturgical prominence. The church survived the Swedish siege of 1626–1629 and subsequent conflicts with less damage than other parishes, partly because of its riverside location and partly through luck. There was no major renovation across these centuries — the building aged without being transformed.',
        whyItHappened: 'St. John\'s waterfront congregation was economically practical rather than theologically engaged: these were workers who needed a functional parish, not a theological debating society. Lutheran orthodoxy suited a community whose relationship with religion was instrumental — calendar observance, baptism, burial, occasional communion — rather than intensely devotional.',
        gdanskContext: 'Gdańsk\'s long period of relative stability between the Northern Wars and the Napoleonic era (roughly 1660–1793) was the quietest in the church\'s history. The city\'s population contracted, the grain trade declined, and the Hanseatic network dissolved — but St. John\'s continued its parish function without interruption. The 19th-century Prussian era brought no confessional change.',
        whyThisMattered: 'The 388-year Lutheran phase represents the longest uninterrupted single-confession period in St. John\'s history. It produced no dramatic events, no famous parishioners, no architectural milestones — which is itself a form of historical evidence. Most of Gdańsk\'s churches had turbulent confessional careers; St. John\'s settled Lutheran identity from 1557 to 1945 reflects the stability of a working waterfront community with no great ambitions and no powerful enemies.',
      },
    },
    {
      id: 'cultural_centre',
      title: 'Ruin, Recovery, and the Baltic Cultural Centre',
      years: '1945–present',
      summary: 'The Soviet assault of 1945 gutted the interior while the Gothic walls and vaulting survived. Post-war rebuilding preserved the ruined aisles rather than reconstructing them fully — a deliberate curatorial decision. In 1995 the church was handed to the Baltic Cultural Centre, transforming a waterfront parish church into one of the most atmospherically unusual exhibition spaces in northern Europe.',
      expanded: {
        whatChanged: 'The 1945 fire destroyed the interior furnishings, roof, and all instruments. The walls and major vaulted bays survived structurally. Post-war stabilisation work preserved the ruin rather than rebuilding it completely — the aisles remain open to the sky or partially covered, giving the space a quality found in no other functioning church in Poland. The 1995 handover to the Baltic Cultural Centre formalised a cultural function that the space had informally begun to serve.',
        whyItHappened: 'The decision to preserve the ruin rather than fully restore St. John\'s was driven by a combination of resource shortage and aesthetic recognition: the damaged Gothic interior had spatial qualities — height, drama, the patina of survival — that a freshly plastered restoration would have destroyed. The Baltic Cultural Centre, when it arrived, built its programming around these qualities.',
        gdanskContext: 'Post-1945 Gdańsk was a city making choices about which ruins to rebuild faithfully, which to partially restore, and which to adapt. St. John\'s partial preservation sits between the full Gothic reconstructions of St. Mary\'s and St. Catherine\'s and the complete modernisation of some peripheral buildings. It represents a third path — adaptive reuse of a damaged historic structure that preserves the damage as part of the meaning.',
        whyThisMattered: 'St. John\'s transformation into a cultural venue is the most radical reimagining of any Gdańsk church\'s function. A building that existed for 587 years as a place of worship now hosts art exhibitions and concerts without a congregation. The atmospheric Gothic shell — the vaulting intact, the aisles partly ruined — makes it simultaneously a monument to what was destroyed and a working cultural institution. It is the most honest visible record of the 1945 catastrophe that Gdańsk has preserved.',
      },
    },
  ],

  // ─── ST. BARTHOLOMEW'S ────────────────────────────────────────────────────
  stbartholomew: [
    {
      id: 'young_town',
      title: 'The Young Town and Teutonic Planned Settlement',
      years: '1380–1455',
      summary: 'St. Bartholomew\'s was the parish church of the Young Town (Młode Miasto / Jungstadt) — a distinct Teutonic settlement north of the Old Town, chartered around 1380 with its own rights, market square, and grid plan. This was the Teutonic Order\'s last major urban initiative in Gdańsk, and it lasted less than a century before the revolt of 1454 destroyed it.',
      expanded: {
        whatChanged: 'Grand Master Winrich von Kniprode\'s charter created a new town with its own civic infrastructure: a parish church (St. Bartholomew\'s), a Carmelite monastery, a hospital (St. James\'s), and the Teutonic river castle (Bollwerk) controlling the Motława. The brick church, begun around 1382, served a mixed community of craftsmen and labourers living directly under Teutonic administration.',
        whyItHappened: 'The Young Town was a political project as much as an urban one: by establishing a new settlement with distinct legal status and direct Teutonic administration, the Order attempted to balance the growing power of the Old Town\'s Polish-civic institutions. It was a classic colonial strategy of divide-and-administer, applied to urban space.',
        gdanskContext: 'The 14th-century Gdańsk was a patchwork of legally distinct settlements: the Main Town, the Old Town, the Old Suburb, the Young Town, and various other enclaves, each with different rights, laws, and administrative relationships to the Teutonic Order. The Young Town was the newest layer in this complex urban mosaic.',
        whyThisMattered: 'The Young Town\'s destruction in 1455 demonstrated the fragility of Teutonic urban planning when it conflicted with the established city\'s interests. The revolt against the Order explicitly targeted the new settlement as a symbol of Teutonic control — it was demolished, not abandoned. St. Bartholomew\'s survived only because it was a parish church, not a military installation.',
      },
    },
    {
      id: 'rebuilding',
      title: 'Destruction, Relocation, and Canonical Status',
      years: '1455–1557',
      summary: 'The Young Town\'s 1455 destruction left the parish without a town to serve — yet Bishop Gruszczyński confirmed it as one of the six canonical Gdańsk parishes in 1456. The rebuilt church at a new location served the northern Old Town\'s tanner and dyer trades. The tower followed in 1591–1600, long after the Lutheran transition had already arrived.',
      expanded: {
        whatChanged: 'After the Young Town\'s demolition, the parish was reorganised around the surviving population who now lived within the Old Town\'s expanding northern edge. A new church structure was built at a different location — likely within the current zaułek Bartłomieja site. The congregation shifted from the Young Town\'s mixed craftsmen to the Old Town\'s peripheral trades: tanners, dyers, workers in malodorous or messy industries excluded from the more prestigious quarters.',
        whyItHappened: 'Parish identity in medieval Gdańsk was population-based, not building-based. When the Young Town was destroyed, the people it had housed were absorbed into the Old Town — they did not disappear. The 1456 canonical confirmation was practical: the new parish served a real community regardless of the institutional disruption that preceded it.',
        gdanskContext: 'The six-parish system confirmed in 1456 was a deliberate act of ecclesiastical reorganisation following the political upheaval of the Thirteen Years\' War. Bishop Gruszczyński\'s decree established the framework that would persist until 1945 — with St. Bartholomew\'s occupying the most peripheral and least prestigious slot in the canonical hierarchy.',
        whyThisMattered: 'The survival of St. Bartholomew\'s as a canonical parish despite the destruction of its founding community demonstrates the institutional resilience of the medieval parish system. Communities could be displaced; institutions could absorb the displacement and continue. The pattern established in 1455–1456 — survive the crisis, relocate if necessary, maintain the designation — would repeat in 1945.',
      },
    },
    {
      id: 'lutheran_suburban',
      title: 'Lutheran Suburban Parish and Modest Continuity',
      years: '1557–1945',
      summary: 'Lutheran worship arrived in 1557; the tower was completed in 1600. Four centuries of peripheral ministry to the northern Old Town\'s craft population followed — interrupted by Napoleonic siege damage in 1813 and ended by the Soviet assault of 1945. Between these crises, St. Bartholomew\'s was the most modestly consequential of Gdańsk\'s canonical parishes.',
      expanded: {
        whatChanged: 'The Lutheran transition brought vernacular worship and pulpit theology to a congregation already disposed to Reform. The tower completion in 1600 gave the modest building its most prominent architectural feature. Napoleonic siege activity in 1813 caused damage requiring costly repairs. The building remained physically small relative to its official canonical status throughout — a reflection of the congregation\'s limited resources.',
        whyItHappened: 'Peripheral parishes in pre-industrial cities tended toward underdevelopment: the wealthiest residents lived near the commercial centre, endowed the central churches, and left the suburban parishes to manage on modest contributions from less prosperous trades. St. Bartholomew\'s was the structural consequence of being located at the edge of the city\'s social as well as geographic map.',
        gdanskContext: 'The long Lutheran period in Gdańsk (1557–1945) was economically as well as confessionally stable for most parishes. The contraction of the grain trade in the 18th century and the Prussian annexation in 1793 changed the political and commercial framework without disrupting parish life. St. Bartholomew\'s peripheral position actually protected it from the most intense political pressures that affected more prominent churches.',
        whyThisMattered: 'The unremarkable Lutheran centuries at St. Bartholomew\'s are historically significant precisely because of their unremarkability. Most studies of Gdańsk church history focus on the dramatic: the confessional battles, the Baroque enrichment, the 1945 catastrophe. The quiet suburban parishes that simply continued their ministry through all of it are the structural evidence that city life consists mostly of continuity, not crisis.',
      },
    },
    {
      id: 'post_war',
      title: 'Post-War Reconstruction and Greek Catholic Identity',
      years: '1945–present',
      summary: 'Soviet forces destroyed the church in 1945. The post-war rebuild created a modest brick structure at the same location — far from the original medieval church. In 1996 the building was designated a co-cathedral of the Greek Catholic Church, giving it a new Eastern-rite confessional identity: the sixth denomination in a church that had already been Catholic, Lutheran, and Catholic again.',
      expanded: {
        whatChanged: 'The 1945 assault destroyed the church; post-war reconstruction produced a simple, functional Catholic parish building. The 1950 reconsecration restarted Catholic ministry for the new Polish population. The 1996 designation as a Greek Catholic (Byzantine-Ukrainian) co-cathedral added an Eastern liturgical presence to a building that had no prior connection to Eastern Christianity.',
        whyItHappened: 'The Greek Catholic community in Gdańsk — Ukrainians displaced westward by the post-war population transfers — needed worship space. The assignment of St. Bartholomew\'s as their co-cathedral reflected practical availability more than historical appropriateness. The church\'s peripheral location and modest profile made it politically uncontroversial as an allocation.',
        gdanskContext: 'Post-1945 Gdańsk became home to multiple displaced communities — Poles from Lwów, Wilno, and the Kresy borderlands, including Ukrainian Greek Catholics forcibly resettled during Operation Vistula (1947). These communities brought their Eastern Christian traditions to a city that had been almost entirely Latin Catholic and Protestant. The accommodation of Greek Catholic worship at St. Bartholomew\'s is one expression of this transformation.',
        whyThisMattered: 'The Greek Catholic designation gives St. Bartholomew\'s the most diverse confessional history of any Gdańsk church that began as a Teutonic-era parish. Six distinct confessional identities across six centuries — Catholic, Lutheran, Catholic (post-war), Greek Catholic — compress the entire complexity of Gdańsk\'s religious history into the city\'s most architecturally modest canonical parish.',
      },
    },
  ],

  // ─── ST. BARBARA'S ────────────────────────────────────────────────────────
  stbarbara: [
    {
      id: 'outer_suburb',
      title: 'Outer Suburb Parish and the Agricultural Fringe',
      years: '1387–1557',
      summary: 'Southernmost of the six canonical parishes, St. Barbara\'s served Gdańsk\'s most exposed settlement — the gardeners, charcoal burners, and agricultural workers whose labour sustained the city from outside its walls. The patron saint of those facing sudden violent death was an appropriate choice for a congregation living beyond the fortifications.',
      expanded: {
        whatChanged: 'A brick church was established around 1387–1390 to serve the outer suburb\'s modest population. Without the guild wealth of the Old Town crafts or the merchant capital of the Main Town, the church was built to a modest scale — the smallest of the six canonical parishes. It received its tower in the early 17th century. The 1456 confirmation gave it formal parish status.',
        whyItHappened: 'The outer suburb had grown organically as Gdańsk expanded beyond its walls: market gardens, charcoal burning operations, seasonal workers, and those whose trades were excluded from the city proper required spiritual infrastructure. The establishment of a parish — even a modest one — served the pastoral need that the distant city-centre churches could not efficiently address.',
        gdanskContext: 'The outer suburbs of medieval Gdańsk were functionally distinct from the walled city: less protected, less regulated, and less prosperous. Their residents paid taxes but enjoyed fewer privileges. St. Barbara\'s served a community that was economically marginal by Gdańsk standards but essential to the city\'s daily operation.',
        whyThisMattered: 'The patronage of St. Barbara — protectress against sudden death — was not chosen arbitrarily for an outer-suburb church. Artillery warfare was rapidly evolving in the 15th century, and outer settlements were the first casualties of any siege. The church\'s location outside the fortifications would prove its vulnerability repeatedly across the centuries.',
      },
    },
    {
      id: 'lutheran_outer',
      title: 'Lutheran Outer Parish and Repeated Siege Exposure',
      years: '1557–1945',
      summary: 'Lutheran worship arrived in 1557; the tower was completed around 1610. The church\'s position outside the fortifications made it the first casualty of every military approach from the south — Napoleonic-era bombardments left damage that was never fully repaired before the Soviet assault of 1945 collapsed the roof and gables entirely.',
      expanded: {
        whatChanged: 'The Lutheran transition brought no architectural investment to a parish already characterised by modest scale. The tower of circa 1610 was the only significant addition across nearly 400 years. Napoleonic siege activity around 1807–1813 caused structural damage. The 1945 assault left the roof and gables collapsed — the worst peacetime damage the building had ever sustained, and coming at the end of a long sequence of unrepaired crisis accumulation.',
        whyItHappened: 'The outer suburb\'s working population generated insufficient endowment revenue to fund the continuous maintenance cycles that kept wealthier parishes structurally sound. Each siege left damage; each post-siege period brought inadequate repair; each subsequent conflict found the building weaker. This was not neglect but poverty — the parish served those who could not afford better.',
        gdanskContext: 'Gdańsk\'s repeated role as a contested city in the Napoleonic wars — besieged by French forces in 1807, retaken by Russian and Prussian forces in 1813–1814 — left cumulative damage across all the outer parishes. St. Barbara\'s position at the southern approach made it structurally representative of the toll that a century of siege warfare extracted from the city\'s most exposed buildings.',
        whyThisMattered: 'The Lutheran outer-suburb experience at St. Barbara\'s is the clearest evidence of how geographic position shaped a church\'s physical history. The inner-city churches suffered confessional drama and architectural ambition; the outer parishes suffered structural erosion. Both types of church ended in 1945 ruins — but they arrived there by entirely different paths.',
      },
    },
    {
      id: 'catholic_return',
      title: 'Post-War Reconstruction and Catholic Return',
      years: '1945–present',
      summary: 'The Soviet assault left roof and gables collapsed. Rebuilding began in 1956 and was completed in 1967 — a decade of work restoring the church for a new Catholic Polish congregation that replaced the German Lutheran community expelled after the war. The function remained the same; the people, the language of prayer, and the liturgy changed entirely.',
      expanded: {
        whatChanged: 'Post-war stabilisation secured the surviving walls; active rebuilding from 1956 to 1967 restored the roofline, repaired the gables, and returned the building to functional use. The interior was furnished simply, reflecting both post-war scarcity and the new congregation\'s modest resources. Catholic worship resumed in 1946 for the incoming Polish settlers.',
        whyItHappened: 'The post-1945 expulsion of Gdańsk\'s German population and the arrival of Polish settlers from the east transformed every parish simultaneously. St. Barbara\'s new congregation — many of them displaced from Lwów, Wilno, or the Kresy borderlands — had no connection to the German Lutheran tradition the church had served for 388 years. Their Catholic faith was the only continuity with a medieval tradition the building\'s founders would have recognised.',
        gdanskContext: 'The reconstruction of peripheral parishes like St. Barbara\'s proceeded more slowly than the prestigious city-centre churches because resources and political attention concentrated on the visible historic core. The communist government\'s heritage policy prioritised secular monuments over religious buildings; the outer parishes received what was left.',
        whyThisMattered: 'St. Barbara\'s post-war history — demographic replacement, slow rebuilding, functional continuity under changed confessional identity — is the most typical story among Gdańsk\'s six canonical parishes. It lacks the drama of St. Bridget\'s Solidarity connection or the survival miracle of St. Nicholas\'. But it represents the ordinary experience of Gdańsk\'s rebuilt churches: continuity of place, rupture of community, gradual resumption of the service that the original builders intended.',
      },
    },
  ],

  // ─── ST. ELIZABETH'S ──────────────────────────────────────────────────────
  stelizabeth: [
    {
      id: 'hospital',
      title: 'Hospital Church and the Charitable Foundation',
      years: '1394–1557',
      summary: 'St. Elizabeth\'s was founded as the spiritual centre of an Old Town hospital complex — the institutional home of Gdańsk\'s charitable care for the sick, elderly, and destitute. Named for Elizabeth of Hungary, patron of charitable works, the church\'s function preceded its architecture: it was built for the bedridden, not for wealthy guild donors.',
      expanded: {
        whatChanged: 'A hospital chapel was established around 1394, first formally documented in 1417. The Hospital Brotherhood (Elendenbruderschaft) managed both the welfare institution and its spiritual arm. The building was modest in scale — appropriate to a hospital foundation — but its social function was central to the Old Town\'s care economy.',
        whyItHappened: 'Medieval cities required charitable institutions because there was no public welfare system. The sick, the aged without family support, the orphaned, and the desperately poor relied on hospital foundations attached to religious institutions. Wealthy citizens\' endowments of hospital churches were simultaneously acts of charity and spiritual investment: they funded care for others while securing prayers for their own souls.',
        gdanskContext: 'Gdańsk maintained several hospital churches — St. Elizabeth\'s, St. James\'s, and others — as part of the city\'s charitable infrastructure. These institutions were separate from the parish system but connected to it: hospital inmates needed sacraments, chaplains, and burial services that the hospital church provided.',
        whyThisMattered: 'The hospital origins gave St. Elizabeth\'s a social function entirely distinct from the parish churches. Its congregation was defined not by neighbourhood or trade guild membership but by vulnerability — the institutional clients of a welfare system. This distinction would persist through the confessional changes: the hospital\'s charitable purpose survived the Reformation even when the theology changed.',
      },
    },
    {
      id: 'calvinist',
      title: 'Calvinist Sanctuary and the Reformed Presence',
      years: '1651–1838',
      summary: 'The 1651 agreement allocating two churches for Reformed worship made St. Elizabeth\'s one of only two Calvinist spaces in Gdańsk. The Dutch merchant community, whose grain-banking operations were essential to the city\'s prosperity, worshipped here until the last Calvinist preacher died in 1838 — ending the Reformed presence at this church.',
      expanded: {
        whatChanged: 'After a Lutheran phase following 1557, the 1651 agreement designated St. Elizabeth\'s and Ss. Peter & Paul as the two permitted Calvinist churches in Gdańsk. The Reformed congregation — dominated by Dutch merchants and their social networks — brought a distinctive austere worship style. When the last Calvinist preacher died in 1838, the congregation consolidated at Ss. Peter & Paul, leaving St. Elizabeth\'s to revert to Lutheran use.',
        whyItHappened: 'The 1651 agreement was a pragmatic accommodation by Gdańsk\'s Lutheran majority: the city\'s Dutch commercial partners were predominantly Calvinist, and maintaining their goodwill required providing for their worship. The allocation of St. Elizabeth\'s — a hospital church, less symbolically central than the great parish churches — was a carefully calibrated concession.',
        gdanskContext: 'Calvinist presence in Gdańsk was always commercial rather than theological in its origins: the Dutch grain factors and bankers who made the Baltic trade work needed worship space. The 1651 agreement reflects Gdańsk\'s pragmatic commercial logic — religious tolerance calibrated precisely to economic need. When the Dutch commercial presence contracted, the Calvinist congregation declined with it.',
        whyThisMattered: 'The Calvinist phase gives St. Elizabeth\'s the most complex confessional history of any Gdańsk church: Catholic hospital → Lutheran hospital parish → Calvinist sanctuary → Lutheran return → Catholic (Pallottine). This sequence reflects the layered confessional pressures of a major port city accommodating multiple trading communities across three centuries.',
      },
    },
    {
      id: 'pallottine',
      title: 'Pallottine Care and Post-War Reconstruction',
      years: '1945–present',
      summary: 'Soviet forces burned the church to its outer walls in April 1945. The Pallottine Fathers (SAC), entrusted with the ruins in 1946, rebuilt it from a burned shell under communist-era material constraints. The hospital church that had served Gdańsk\'s sick and destitute for five centuries was restored to Catholic ministry by a different kind of community service.',
      expanded: {
        whatChanged: 'The 1945 fire left only the exterior walls standing. The Pallottine Fathers — the Societas Apostolatus Catholici — took over a ruin and rebuilt it across the following decade, completing the first major restoration phase in 1956. The hospital function that had defined the building for its first 160 years was not restored — St. Elizabeth\'s became a straightforward parish church rather than an institution of care.',
        whyItHappened: 'The post-war assignment of churches to religious orders was driven by practical need: the diocesan clergy were insufficient for all the churches requiring restoration. The Pallottines, an active missionary congregation, were available and willing. Their community-focused spirituality was, in its own way, continuous with the hospital church\'s original ethos of care for the vulnerable.',
        gdanskContext: 'The replacement of the German Lutheran and Calvinist congregations with Polish Catholic communities after 1945 transformed the social function of every Gdańsk church. St. Elizabeth\'s new congregation came primarily from displaced eastern Poles for whom the hospital church tradition meant nothing — their connection was to the building as a Catholic parish, not to its charitable institutional history.',
        whyThisMattered: 'The Pallottine custodianship of St. Elizabeth\'s represents the final phase of a confessional sequence that mirrors Gdańsk\'s broader trajectory from Catholic charitable institution to Protestant plurality to post-war Catholic restoration. The building survived its most severe crisis — the 1945 fire — and continues its parish function under a new guardianship whose origins are as distant from the founding Hospital Brotherhood as the 21st century is from the 14th.',
      },
    },
  ],

  // ─── CORPUS CHRISTI (CARMELITE) ───────────────────────────────────────────
  stcorpus: [
    {
      id: 'carmelite',
      title: 'Carmelite Foundation and Marian Devotion',
      years: '1350–1525',
      summary: 'The Carmelites arrived in Gdańsk\'s Old Town around 1350, establishing one of four mendicant orders in the city. Their Marian devotion and scapular confraternities — the promise of Our Lady\'s protection to members of the Brown Scapular — attracted middle-class devotees seeking accessible piety outside the formal parish system.',
      expanded: {
        whatChanged: 'A Carmelite monastery and church were established on the outer edge of the settled area, documented in 1380 as lying beyond the city walls. The brick church cornerstone dates to around 1355. The Marian confraternity organised lay devotion around the Carmelite scapular — a distinctive form of popular piety that proved remarkably durable across social classes.',
        whyItHappened: 'The mendicant orders\' strategy was to establish presences in growing urban centres and offer forms of lay devotion that were accessible, emotionally engaging, and spiritually effective. The Carmelite Marian confraternities were particularly effective in attracting the middle classes who wanted spiritual structure without monastic vows.',
        gdanskContext: 'By 1350, Gdańsk\'s institutional religious landscape included Dominicans, Franciscans, and now Carmelites — three of the four major mendicant orders competing for lay devotion, burial rights, and the testamentary bequests that funded their churches. This competition was vigorous and produced a diverse spiritual market for the city\'s growing population.',
        whyThisMattered: 'The Carmelite foundation at Corpus Christi was the most vulnerable of Gdańsk\'s mendicant institutions during the Reformation. Unlike the Dominicans — who survived through political skill and civic connections — the Corpus Christi Carmelites were expelled violently in 1525 and never returned. Their church\'s subsequent career as a Lutheran and then Polish Catholic parish is the history of a building entirely separated from its founding community.',
      },
    },
    {
      id: 'expulsion',
      title: 'Violent Expulsion and the Building\'s Survival',
      years: '1525–1557',
      summary: 'The 1525 Tumult brought the most violent dissolution of any Gdańsk mendicant community to Corpus Christi. The Carmelite monks were expelled — unlike the Dominicans, who survived through political skill — and the monastery was reassigned. The building itself survived because structures are always more durable than the institutions they house.',
      expanded: {
        whatChanged: 'The 1525 expulsion was abrupt and violent: the Carmelite community was dispersed without the negotiated survival that the Dominicans achieved at St. Nicholas\'. The monastery buildings were occupied, repurposed, and eventually assigned to Lutheran parish use. The transition from monastic house to parish church eliminated every institutional trace of the founding community.',
        whyItHappened: 'The Dominicans\' survival and the Carmelites\' expulsion from Corpus Christi resulted from different political positions. The Dominicans had spent nearly three centuries cultivating civic ties and royal connections. The Corpus Christi Carmelites, established only 175 years earlier and without equivalent social capital, lacked the protection that sustained their brethren at St. Joseph\'s and the Dominican friars across the city.',
        gdanskContext: 'The 1525 Danzig Tumult was the most concentrated episode of religious violence in the city\'s history: monasteries were attacked, altars destroyed, monks expelled. The sequence of events — Franciscans dissolved in 1524, Carmelites expelled in 1525, followed by the broader Tumult — represented a rapid de-Catholicisation of the city\'s monastic landscape in less than twelve months.',
        whyThisMattered: 'The contrast between the Corpus Christi Carmelites\' expulsion and the St. Joseph\'s Carmelites\' survival from the same Tumult is the most striking evidence of how varied the Reformation experience was across Gdańsk\'s institutions. Same order, same city, same year — entirely different outcomes. The difference was social capital, not faith.',
      },
    },
    {
      id: 'lutheran_parish',
      title: 'Lutheran Parish and Institutional Erasure',
      years: '1557–1945',
      summary: 'As a Lutheran parish for nearly four centuries, Corpus Christi served the Old Town without accumulating the architectural enrichment or institutional prestige that might have preserved the memory of its Carmelite origins. By 1945, the building was functionally defined by its most recent use — a Protestant parish church — rather than its foundational identity as a house of Marian devotion.',
      expanded: {
        whatChanged: 'The former Carmelite church functioned as a Lutheran parish for 388 years without significant architectural development. The monastic plan was adapted for Protestant congregational use; the Carmelite furnishings were removed or replaced; the scapular confraternities dissolved. The building became architecturally indistinguishable from other modest Lutheran parish churches in the Old Town.',
        whyItHappened: 'Lutheran parish churches inherited the fabric of former monastic buildings regularly across northern Europe. The process was pragmatic: a building was available, a congregation needed it, and the former institution\'s memories were no longer actively maintained. Corpus Christi\'s Carmelite history survived only in its name — preserved by linguistic habit long after the community that chose the name had departed.',
        gdanskContext: 'The Old Town\'s Lutheran parishes — St. Catherine\'s, Corpus Christi, St. Elizabeth\'s — served the craftsmen and labourers of the district for three centuries without the confessional complications that marked the Main Town\'s patrician churches. This was practical Lutheranism: Sunday services, life-cycle ceremonies, modest endowment management.',
        whyThisMattered: 'The 388-year Lutheran period at Corpus Christi demonstrates how completely an institution\'s founding identity can be erased by successive occupation. Nothing in the current building connects visually or institutionally to the Carmelite community that built it. This total erasure — more complete than at most other Gdańsk churches — is itself historically significant: it marks the difference between institutions that survive confessional change (St. Nicholas\', St. Joseph\'s) and those that are simply repurposed.',
      },
    },
    {
      id: 'polish_catholic',
      title: 'Post-War Transfer and Polish Catholic Identity',
      years: '1945–present',
      summary: 'The 1945 assault damaged the building; post-war transfer assigned it to the Polish Catholic Church — a denomination distinct from Roman Catholicism. This unusually political assignment gave Corpus Christi its fourth confessional identity in six centuries, making it an inadvertent monument to the multiplicity of Christian traditions that have occupied Gdańsk\'s ecclesiastical buildings.',
      expanded: {
        whatChanged: 'Damage from the 1945 assault was repaired; the church was assigned to the Polish Catholic Church in 1946. The Polish Catholic Church — a denomination that originated in 19th-century schism from Roman Catholicism, initially in the Polish diaspora in North America — was given several Gdańsk buildings after 1945 as part of the communist government\'s management of the city\'s religious landscape.',
        whyItHappened: 'The communist government\'s post-war religious policy preferred to assign some churches to denominations outside Roman Catholic hierarchy as a way of managing the dominant Church\'s institutional power. The Polish Catholic Church was politically useful for this purpose: ethnically Polish, liturgically familiar, but institutionally independent from the Vatican.',
        gdanskContext: 'Post-1945 Gdańsk had more empty or damaged church buildings than any single denomination could fill. The distribution of buildings among multiple religious bodies — Roman Catholic diocesan, Franciscan Conventuals, Oblates, Pallottines, Capuchins, Polish Catholic, Armenian Catholic — reflected a city constructing a new religious landscape from the wreckage of the old one.',
        whyThisMattered: 'Corpus Christi\'s Polish Catholic identity is the least-known aspect of Gdańsk\'s post-war denominational diversity. Most visitors to the city know St. Mary\'s (Roman Catholic), St. Bridget\'s (Solidarity), and St. Nicholas\' (Dominican). Corpus Christi\'s quiet life as a Polish Catholic parish is the evidence that the city\'s confessional landscape remained genuinely plural even after the Reformation-era diversity was supposedly resolved.',
      },
    },
  ],

  // ─── ST. JOSEPH'S (CARMELITE) ─────────────────────────────────────────────
  stjoseph: [
    {
      id: 'hospital_origins',
      title: 'Hospital Origins and Carmelite Arrival',
      years: '1357–1525',
      summary: 'The site began as a hospital chapel of St. George, established around 1357 for the sick and poor of the surrounding neighbourhood. When the Carmelites arrived in Gdańsk in 1391 and received this site in 1467, they absorbed a healthcare institution into a monastic one — a transition that shaped the church\'s character toward contemplative service.',
      expanded: {
        whatChanged: 'The hospital chapel predated the Carmelite foundation by over a century. When the Carmelites received the site in 1467, they began constructing their church from the chancel eastward — the eastern section completed around 1496. The monastery provided a spiritual community where the hospital had provided physical care; both addressed the needs of a vulnerable population.',
        whyItHappened: 'The Carmelites\' arrival in Gdańsk in 1391 gave them a foothold, but establishing a permanent monastery required a suitable site. The former hospital of St. George, located near the Old Town but in a quieter district, offered both the physical space and the institutional precedent of charitable service that the Carmelites could build upon.',
        gdanskContext: 'The Carmelites were the last of the mendicant orders to establish in Gdańsk. By 1391, the city already had Dominicans (since 1227), Franciscans (since 1419), and — through Corpus Christi — a separate Carmelite house. The St. Joseph\'s foundation gave the Carmelites a second Gdańsk presence and a different social character: quieter, more contemplative, less engaged with the mendicant preaching market.',
        whyThisMattered: 'The hospital origins embedded a tradition of charitable service in the physical site that the Carmelites inherited and transformed. This background may help explain why St. Joseph\'s survived the Reformation while the Corpus Christi Carmelites did not: a church associated with hospital care had social capital that a preaching community lacked when civic religion shifted.',
      },
    },
    {
      id: 'catholic_survival',
      title: 'Catholic Persistence Through Reformation and Dissolution',
      years: '1525–1945',
      summary: 'Disrupted but not destroyed by the 1525 Tumult, St. Joseph\'s maintained Catholic worship through the entire Reformation period — one of only two Gdańsk churches to do so. Prussian dissolution of the monastery in 1835 ended the Carmelite community without touching the church\'s confessional identity. It continued Catholic under secular clergy until the Oblates arrived in 1945.',
      expanded: {
        whatChanged: 'The 1525 Tumult disrupted the monastery; the community eventually returned and maintained Catholic worship. When 1557 made all Gdańsk parishes Lutheran, St. Joseph\'s and St. Nicholas\' were the sole exceptions. A damaging fire in 1668 required substantial rebuilding. Prussian secularisation in 1835 dissolved the Carmelite monastic community while preserving the church as a Catholic place of worship under diocesan administration.',
        whyItHappened: 'The dual survival of St. Joseph\'s (Carmelite) and St. Nicholas\' (Dominican) during the Reformation resulted from a combination of Polish royal interest in maintaining some Catholic presence and the specific political connections of these two communities. The Carmelites at St. Joseph\'s had ties to the Old Town that the Corpus Christi Carmelites lacked.',
        gdanskContext: 'The existence of two Catholic churches in a predominantly Lutheran city was a political arrangement, not a theological accident. The Polish Crown required Catholic spaces in its richest port city. The Dominicans and Carmelites provided these spaces; the city tolerated them because expelling them entirely would have cost more in royal displeasure than maintaining them.',
        whyThisMattered: 'St. Joseph\'s status as one of two churches to maintain Catholic identity continuously from its founding to the present is its most historically significant characteristic. This unbroken confessional continuity across 550 years, through every political transition, makes it unique in Gdańsk — and places it alongside St. Nicholas\' as a monument to Catholic institutional tenacity in a predominantly Protestant city.',
      },
    },
    {
      id: 'oblates',
      title: 'Oblate Guardianship and Memorial Function',
      years: '1945–present',
      summary: 'The Missionary Oblates of Mary Immaculate took over in 1945, continuing the unbroken Catholic identity the Carmelites had maintained for 478 years. The church also became a memorial to the civilian victims of the 1945 firestorm — connecting its tradition of care for the vulnerable to the most catastrophic event in the city\'s history.',
      expanded: {
        whatChanged: 'The post-war population transfer brought the Oblates of Mary Immaculate (OMI) to a church that had never changed confession. Restoration after 1945 damage began in 1947. The memorial function — honouring the civilian victims of the March 1945 fires — added a layer of civic memory to what had been a purely ecclesiastical institution.',
        whyItHappened: 'The Oblates\'s missionary charism — active service to communities in need — was suited to a post-war city rebuilding from catastrophe. Their arrival continued the tradition of service that had characterised the site since its hospital origins in 1357, though now directed at a different kind of vulnerability: the spiritual needs of a displaced population constructing a new urban identity.',
        gdanskContext: 'Post-1945 Gdańsk required institutions with genuine historical continuity to anchor the new Polish city\'s claims to heritage. St. Joseph\'s continuous Catholic identity since 1467 — or since 1357 if the hospital chapel is included — provided exactly this kind of continuity. In a city where most historical associations had been severed by the 1945 catastrophe and population transfer, St. Joseph\'s offered a rare line of institutional memory.',
        whyThisMattered: 'The combination of unbroken confessional continuity and memorial function makes St. Joseph\'s simultaneously a monument to what survived and a record of what was lost. Its 550-year Catholic identity is the most durable institutional continuity in Gdańsk\'s church history. The Oblates\' custodianship is the latest chapter in a story that has outlasted Teutonic Order, Hanseatic League, Polish Commonwealth, Prussian Kingdom, and German Reich.',
      },
    },
  ],

  // ─── OLIWA CATHEDRAL ─────────────────────────────────────────────────────
  oliwa: [
    {
      id: 'cistercian_foundation',
      title: 'Cistercian Foundation and the Pomeranian Sacred Landscape',
      years: '1186–1224',
      summary: 'Duke Sambor I of Pomerania invited the Cistercians from Kołbacz in 1186, establishing Oliwa as the oldest monastic foundation in the Gdańsk region — predating the Teutonic Order, the Hanseatic city, and all subsequent urban history by two generations. The white monks brought agricultural expertise, watermill technology, and the disciplined exploitation of the surrounding forest economy.',
      expanded: {
        whatChanged: 'A Cistercian abbey was established in the coastal forest village of Oliwa, several kilometres north of the existing Pomeranian settlement. The monks brought the Cistercian reform programme — strict observance, agricultural innovation, and architectural austerity — to what was then a sparsely settled coastal territory. The monastery became a centre of agricultural improvement, forest management, and fisheries development.',
        whyItHappened: 'Cistercian monasteries were instruments of Christian frontier expansion in the 12th century: the Order accepted foundations at the edge of the Christian world and transformed wilderness into productive ecclesiastical estates. Duke Sambor\'s invitation was part of the broader Christianisation of the southern Baltic coast — a project that would also bring the Teutonic Order, with catastrophic consequences, within three decades.',
        gdanskContext: 'Pomerelia in 1186 was a Polish ducal territory on the Baltic frontier. The Piast dynasty\'s invitation to the Cistercians was consistent with the broader Polish ecclesiastical programme of institutional development. The subsequent Teutonic conquest of 1308 would transform the political framework without displacing the Cistercians, who had by then established themselves too firmly to be easily removed.',
        whyThisMattered: 'The 1186 foundation made Oliwa the oldest continuously functioning sacred site in the entire Gdańsk region. Everything else — the Main Town, the Old Town, the Hanseatic merchants, the Teutonic Order — came after the Cistercians were already here. This temporal priority is not merely symbolic: the monastery\'s land holdings, legal privileges, and cultural capital accumulated across centuries gave it institutional resources no city church could match.',
      },
    },
    {
      id: 'ducal_mausoleum',
      title: 'Romanesque-Gothic Construction and Ducal Patronage',
      years: '1224–1350',
      summary: 'The distinctive elongated plan of the church — at 107 metres, longer than St. Mary\'s Basilica — reflects Cistercian liturgical requirements for a large, separated monastic choir. The Pomeranian dukes chose Oliwa as their burial church, making it the dynastic mausoleum of the family that governed the region before the Teutonic conquest.',
      expanded: {
        whatChanged: 'The first brick church, begun around 1224, incorporated both Romanesque and early Gothic elements. The elongated plan — nave, transept, and deep chancel — was dictated by Cistercian liturgical practice, which required the monks\' choir to be entirely separate from the lay nave. Tombstones of Pomeranian dukes were placed in the chancel, establishing the church as a dynastic burial site.',
        whyItHappened: 'Pomeranian dukes used monastic foundations as instruments of patronage, legitimacy, and dynastic memory. Burial in a Cistercian abbey signalled Christian piety and social status. The choice of Oliwa — their own foundation, with their ancestors\' tombs — made the church simultaneously a sacred space and a dynastic monument.',
        gdanskContext: 'The early 13th century was the critical period before the Teutonic conquest that would permanently alter the region\'s political character. The Pomeranian dukes who patronised Oliwa were building institutions they hoped would outlast any political change — and in the case of Oliwa, they were right. The church did outlast the dynasty, the Teutonic Order, and every subsequent political authority.',
        whyThisMattered: 'The ducal tombstones at Oliwa represent the only surviving physical monuments to the pre-Teutonic Pomeranian ruling dynasty. When the Teutonic Order seized control in 1308, the Pomeranian dukes\' political world ended. Their tombs at Oliwa preserve the memory of a Pomeranian Christian culture that the Order\'s conquest partially extinguished.',
      },
    },
    {
      id: 'fire_tension',
      title: 'Fire, Rebuilding, and Urban-Monastic Tension',
      years: '1350–1577',
      summary: 'A catastrophic fire in 1350 destroyed much of the complex, requiring a full Gothic rebuilding that expanded the church to its current dimensions. The Cistercians\' relationship with the growing city of Gdańsk was complex: the monastery owned lands the city coveted, and disputes over forests, fisheries, and jurisdictions generated recurring conflicts that culminated in the 1577 burning.',
      expanded: {
        whatChanged: 'The 1350 fire was catastrophic enough to require essentially a complete reconstruction. The rebuilding incorporated the Gothic basilica form and the full 107-metre length that makes Oliwa longer than any city church in the region. The expanded structure reflected both the monastery\'s wealth — accumulated through centuries of agricultural estates — and its ambitions to match the growing churches of the city below.',
        whyItHappened: 'The monastery\'s extensive land holdings — forests, fisheries, mills — put it in permanent competition with the expanding city of Gdańsk, which wanted these same resources for its own commercial development. The 1577 burning, when Gdańsk citizens torched the monastery during their rebellion against King Stefan Batory, was the most violent expression of a tension that had been building for generations.',
        gdanskContext: 'Gdańsk\'s 1577 rebellion against Stefan Batory was one of the most dramatic episodes in the city\'s relationship with Polish royal authority. The city refused to recognise Batory\'s election as king and resisted militarily. The burning of Oliwa — perceived as insufficiently supportive of the city\'s position — reflected the urban-monastic tension as much as the political crisis.',
        whyThisMattered: 'The 1577 burning was the most severe single crisis in Oliwa\'s history before 1945. The subsequent Baroque rebuilding transformed the interior entirely, giving the church its present character. The tension between city and monastery — competing for the same watershed, the same fisheries, the same forests — is the underlying dynamic of Oliwa\'s medieval history.',
      },
    },
    {
      id: 'baroque_organ',
      title: 'Baroque Transformation and the Famous Organ',
      years: '1577–1831',
      summary: 'Post-1577 rebuilding gave Oliwa its predominantly Baroque character: altars, paintings, stucco, and the theatrical staging of the long nave. The celebrated organ, built 1763–1788 by Wulff and Dalitz with 7,876 pipes and moving angels, became immediately famous across Europe — and remains the greatest single treasure of Gdańsk\'s sacred architecture.',
      expanded: {
        whatChanged: 'The rebuilt interior accumulated 23 Baroque altars, an extensive cycle of paintings, and elaborate stucco decoration across the 17th century. The organ commission of 1763 produced an instrument of unprecedented scale and sophistication: 7,876 pipes, a Rococo case with moving figures of angels and spinning stars, and a tonal range that made it one of Europe\'s most celebrated instruments within years of its completion.',
        whyItHappened: 'Counter-Reformation Catholic aesthetics drove the Baroque enrichment programme. The Cistercians, exempt from Reformation pressure due to their rural location, could invest their agricultural revenues in artistic patronage that urban churches — devastated by wars and restricted by Lutheran governance — could not. The organ commission came at the peak of Cistercian prosperity, just before Prussian secularisation extinguished it.',
        gdanskContext: 'The 18th century saw Gdańsk in slow economic decline — the grain trade shifting, the Hanseatic League dissolving, the city\'s political autonomy increasingly compromised. Yet Oliwa thrived: insulated from urban commercial pressures by its rural estate economy, it could invest in artistic magnificence while the city around it contracted. The organ is the product of this last flourishing before Prussian dissolution.',
        whyThisMattered: 'The Oliwa organ is unique among Gdańsk\'s sacred treasures because it survived 1945 intact — unlike every major city-centre instrument. This survival was purely geographic: the monastery\'s distance from the main battle zone spared it the firestorm. The organ that monks had played for Prussian kings and Habsburg visitors continues to be played today for summer concert audiences from across Europe.',
      },
    },
    {
      id: 'dissolution',
      title: 'Prussian Dissolution and Cathedral Elevation',
      years: '1831–present',
      summary: 'Prussian secularisation dissolved the Cistercian monastery in 1831 after 645 years of continuous monastic life. The church continued as a parish, then a cathedral (1925), then an archcathedral (1992). The extraordinary survival of the Baroque interior intact through 1945 left Oliwa as the repository of everything the burning city centre had lost.',
      expanded: {
        whatChanged: 'The 1831 Prussian secularisation ended the Cistercian community. The monastery buildings became a palace (later a museum). The church served as a parish until 1925, when the newly established Diocese of Gdańsk for the Free City elevated it to cathedral status. The Archdiocese\'s creation in 1992 made it the Archcathedral — the senior church of the diocese alongside St. Mary\'s as co-cathedral.',
        whyItHappened: 'Prussian secularisation of monastic properties was systematic across all formerly Polish territories — Oliwa was dissolved at the same time as dozens of other monasteries in the region. The elevation to cathedral status in 1925 was a practical necessity: the Free City of Danzig needed a diocesan seat, and Oliwa — the largest intact church, historically significant, and outside the city centre\'s political complications — was the natural choice.',
        gdanskContext: 'The 1920 creation of the Free City of Danzig required a new ecclesiastical structure. The Diocese of Gdańsk was established simultaneously, and Oliwa\'s elevation to cathedral gave the diocese a physical anchor outside the politically contested city centre. When WWII ended and Gdańsk became Polish, the cathedral structure was inherited by the new Archdiocese.',
        whyThisMattered: 'Oliwa\'s survival of 1945 intact made it the sole repository of pre-war Gdańsk\'s artistic wealth in its original context. The 23 Baroque altars, the Cistercian tombstones, the Rococo organ — all of it preserved while the city below burned. This survival transformed Oliwa from a peripheral rural monastery to the most important surviving monument of Gdańsk\'s pre-modern cultural history.',
      },
    },
  ],

  // ─── IMMACULATE CONCEPTION ────────────────────────────────────────────────
  immaculate: [
    {
      id: 'reformati',
      title: 'Franciscan Reformati Foundation in the Lower Town',
      years: '1700–1835',
      summary: 'The Franciscan Reformati — the strictest observant branch of the Franciscans — established Gdańsk\'s last monastic foundation at the turn of the 18th century, when the city was already in economic decline. The Lower Town had no parish church of its own; the Reformati filled this pastoral gap with a Baroque church entirely unlike the Gothic towers dominating the rest of the city.',
      expanded: {
        whatChanged: 'A Franciscan Reformati monastery was established on Łagiewniki Street in the Lower Town around 1700. The Baroque church, completed in 1765, broke conspicuously from Gdańsk\'s architectural norm: a domed, southern-European-inflected building in a city of brick Gothic towers. Prussian secularisation dissolved the monastery in 1835, but the church continued as a parish.',
        whyItHappened: 'The Lower Town\'s pastoral need was genuine: a densely populated working-class district without a parish church. The Reformati\'s arrival responded to this need at a moment — the early 18th century — when new monastic foundations were unusual in the Catholic world. Their strict observance and commitment to poverty suited a district of modest means.',
        gdanskContext: 'Gdańsk in 1700 was past its commercial zenith: the grain trade declining, the Swedish wars having damaged the city\'s infrastructure, the population contracting. The Lower Town, always the city\'s most industrial and least prestigious district, was growing as workers displaced from more expensive quarters settled there. The Reformati ministry addressed a real pastoral vacuum.',
        whyThisMattered: 'The Immaculate Conception is the only Baroque church in Gdańsk — a architectural anomaly that dates the building more precisely than any inscription. It demonstrates that even at the end of Gdańsk\'s Hanseatic era, the city\'s religious landscape was still capable of absorbing new institutions and new aesthetics. The Reformati foundation closed the book on Gdańsk\'s monastic history.',
      },
    },
    {
      id: 'prussian_parish',
      title: 'Prussian Dissolution and Secular Parish Life',
      years: '1835–1945',
      summary: 'Prussian secularisation dissolved the Reformati monastery in 1835, severing the institutional connection between the church and its founding order. The building continued as a Lower Town parish under diocesan administration — serving the district\'s industrial and working-class population through the Prussian era, the Free City period, and into the Nazi occupation.',
      expanded: {
        whatChanged: 'The dissolution ended monastic life at the Immaculate Conception without closing the church. Diocesan clergy replaced the Reformati friars; the monastic buildings were repurposed or demolished; the parish continued serving the same working-class Lower Town community the Reformati had ministered to since 1700. The church building itself was maintained but not enriched — a functional parish serving a modest district.',
        whyItHappened: 'The Prussian dissolution of 1835 was systematic across all remaining monastic properties in the region. The Reformati had already survived for 135 years at a time when new religious foundations were unusual; their dissolution, when it came, was part of a broad secularisation wave rather than a targeted suppression.',
        gdanskContext: 'The 19th century brought Gdańsk into the orbit of Prussian state institutions: education, welfare, and civic life were increasingly organised by the state rather than by the Church. The dissolution of monasteries was consistent with this broader secularisation tendency. The Lower Town\'s parish life continued, but without the Reformati\'s distinctive pastoral intensity.',
        whyThisMattered: 'The Prussian dissolution removed the institutional anchor that had made the Immaculate Conception more than a parish church. Without the Reformati community, the building became simply the Lower Town\'s parish church — significant to its congregation but no longer an expression of a distinct spiritual tradition. The architectural uniqueness remained; the institutional distinctiveness did not.',
      },
    },
    {
      id: 'post_war',
      title: 'Post-War Recovery and Baroque Survival',
      years: '1945–present',
      summary: 'The Lower Town\'s position relative to the main battle zone partially spared the church the total destruction that hit the historic centre. Repairs completed by 1955 restored the only Baroque church in Gdańsk to active use. The building serves today as an architectural anomaly in a Gothic city — and as the Lower Town\'s primary parish church for over three centuries.',
      expanded: {
        whatChanged: 'The 1945 Soviet assault caused significant damage to the Lower Town but less total destruction than in the historic centre. The church was repaired rather than fully rebuilt; the Baroque fabric survived with sufficient integrity to be restored rather than reconstructed. Polish Catholic worship for the new post-war population began in 1946; repairs were completed by 1955.',
        whyItHappened: 'The firestorm patterns of March 1945 were driven by the densely built Main Town\'s timber roof structures. The Lower Town\'s somewhat different building stock and position downstream from the main fire zones meant that damage, while serious, was less comprehensive. The Immaculate Conception\'s modest scale and solid Baroque masonry also contributed to its relative survival.',
        gdanskContext: 'The post-war Lower Town was resettled by displaced Poles from the eastern borderlands, as was the rest of the city. The Immaculate Conception served this new community in a district that retained more of its pre-war physical fabric than the historic centre, giving the Lower Town a slightly different character from the extensively reconstructed neighbourhoods around the Long Market.',
        whyThisMattered: 'The Immaculate Conception\'s survival makes it the sole evidence of Gdańsk\'s 18th-century Counter-Reformation aesthetic in its original setting. The Gothic city that surrounds it was largely rebuilt after 1945; this Baroque church was repaired. The distinction matters: it is the only building in Gdańsk\'s historic centre that shows what the city looked like before the postwar reconstruction programme imposed a unified Gothic aesthetic on the rebuilt urban fabric.',
      },
    },
  ],

  // ─── ROYAL CHAPEL ─────────────────────────────────────────────────────────
  royalchapel: [
    {
      id: 'minority_context',
      title: 'Catholic Minority and the Politics of Worship',
      years: '1589–1678',
      summary: 'For over a century after 1557, Gdańsk\'s Catholic minority — royal officials, Polish nobility passing through, and a small devout community — worshipped without a permanent, prestigious space of their own. A precursor chapel existed from 1589, but the political conditions for a royal Catholic foundation required a king willing to press the Protestant city council into compliance.',
      expanded: {
        whatChanged: 'A precursor chapel on or near the eventual chapel site existed from 1589, providing rudimentary Catholic worship space. It lacked permanence, prestige, and royal endorsement. The Catholic community it served was small, socially diverse (Polish officials alongside local converts), and politically subordinate to the Lutheran city government.',
        whyItHappened: 'Gdańsk\'s city council had no institutional incentive to provide for Catholic worship: the city\'s political identity was Lutheran, its commercial relationships were with Protestant northern Europe, and its relationship with the Polish Crown was managed diplomatically rather than through confessional accommodation. A royal commission was the only force capable of overcoming this resistance.',
        gdanskContext: 'The Polish-Lithuanian Commonwealth\'s relationship with Gdańsk was one of the most complex in early modern European politics: the city was formally a Polish Crown city, yet it governed itself with almost complete autonomy. The compromise between royal Catholic authority and urban Protestant self-government was perpetually negotiated. The chapel question was one battleground in this ongoing negotiation.',
        whyThisMattered: 'The century of Catholic minority existence before the Royal Chapel\'s foundation demonstrates that presence without institutional power is fragile. The Catholic community survived in Gdańsk — barely — without a permanent landmark. The chapel\'s eventual construction transformed that survival from precarious to architectural: a dome in a city of Gothic towers that proclaimed permanent Catholic royal presence.',
      },
    },
    {
      id: 'royal_foundation',
      title: 'Royal Foundation and Tylman van Gameren\'s Baroque Statement',
      years: '1678–1693',
      summary: 'King Jan III Sobieski — fresh from his victory at Vienna against the Ottoman Empire — commissioned a Catholic chapel in Protestant Gdańsk as a combined act of religious piety and political assertion. Tylman van Gameren\'s design placed a Baroque dome directly adjacent to St. Mary\'s Gothic bulk: the most deliberate architectural confrontation in the city\'s history.',
      expanded: {
        whatChanged: 'Construction began in 1678 on a narrow plot between St. Mary\'s and the royal granaries — the only space the Protestant city council would allocate. Tylman van Gameren designed a domed Baroque structure of remarkable sophistication given the spatial constraint. The chapel was completed in 1681 and formally consecrated in 1685, funded by Primate Andrzej Olszowski\'s bequest and 20,000 złoty from the king.',
        whyItHappened: 'Sobieski\'s commission was simultaneously devotional and political. The Holy Roman Emperor Leopold I had refused to pay Sobieski for the military alliance that saved Vienna — a slight that poisoned their relationship. Commissioning a Catholic chapel in Gdańsk, a city that had long resisted royal Catholic authority, was one way to assert his sovereignty without military action.',
        gdanskContext: 'Gdańsk in the 1670s was navigating the aftermath of the Polish-Swedish wars and the beginning of its long economic decline. The city needed Polish royal goodwill for trade privileges and military protection. Accepting the chapel commission was the price of continued royal favour — not a voluntary gesture of confessional accommodation but a calculated political concession.',
        whyThisMattered: 'The dome of the Royal Chapel is the single most architecturally alien element in Gdańsk\'s Gothic cityscape — a Baroque intrusion that makes its presence felt among the brick towers. This was intended: the chapel was designed to be visible, legible, and challenging as a statement of royal Catholic authority in a Protestant city. It succeeded, and continues to succeed, in exactly this function.',
      },
    },
    {
      id: 'baroque_survival',
      title: 'Catholic Symbol Through Prussian Rule and Post-War Restoration',
      years: '1693–present',
      summary: 'Prussian annexation removed the political rationale that had created the chapel — there was no longer a Polish Catholic king whose authority it symbolised. Yet the building survived intact through Prussian rule, two world wars, and the Soviet assault of 1945. Rebuilt by 1948, it continues as the only Baroque domed structure in a city of Gothic towers.',
      expanded: {
        whatChanged: 'The 1793 Prussian annexation made the Royal Chapel politically irrelevant as a symbol of Polish royal authority. The building survived because it was small, structurally sound, and architecturally distinctive enough to be valued as a curiosity in the Gothicizing city. An extensive renovation in 1844 preserved the Baroque interior. The 1945 assault damaged but did not destroy the thick-walled structure; rebuilding was completed by 1948.',
        whyItHappened: 'The chapel\'s compact form — dictated by the narrow plot — was accidentally protective: less roof area to catch fire, thicker walls relative to volume, fewer structural vulnerabilities. The 1945 survival was partly structural. Post-war restoration was faster than for larger churches precisely because the scale was manageable.',
        gdanskContext: 'Post-war Catholic Gdańsk needed its Catholic monuments restored quickly. The Royal Chapel, as the city\'s only Baroque church in the historic centre (the Immaculate Conception being in the Lower Town), had a symbolic importance beyond its modest size. Restoration by 1948 demonstrated a capacity for rapid heritage recovery that larger projects could not match.',
        whyThisMattered: 'The Royal Chapel\'s survival is historically significant because it preserves the memory of Gdańsk\'s confessional politics in permanent form. Every person who walks along Mariacka Street and notices the Baroque dome squeezed between Gothic façades encounters the evidence of 17th-century power negotiation rendered in stone. The building continues to argue, silently, for the complexity of Gdańsk\'s religious history.',
      },
    },
  ],

  // ─── ST. JAMES ────────────────────────────────────────────────────────────
  stjames: [
    {
      id: 'young_town_hospital',
      title: 'Young Town, Hospital Church, and Pilgrimage Connections',
      years: '1380–1455',
      summary: 'St. James\'s hospital church was established in the Young Town (Młode Miasto) around 1432 — a settlement chartered by Grand Master Winrich von Kniprode as a distinct Teutonic enclave north of the Old Town. The dedication to St. James connected the church to the Camino de Santiago pilgrimage network; Gdańsk was a departure point for Baltic pilgrims heading overland to Santiago de Compostela.',
      expanded: {
        whatChanged: 'The Young Town chartered around 1380 included a hospital church of St. James alongside the Teutonic river castle (Bollwerk), a Carmelite monastery, and civic infrastructure for an independent settlement. The hospital church was rebuilt in 1436 after Hussite damage. It served both the hospital community — caring for the sick and possibly for pilgrims — and the Young Town\'s resident population.',
        whyItHappened: 'The Teutonic Order\'s establishment of the Young Town was a political project: creating a loyalist settlement directly under Order administration as a counterweight to the Old Town\'s growing civic autonomy. The hospital and church were standard institutional infrastructure for such a settlement, providing welfare and spiritual services that gave the new town its civic character.',
        gdanskContext: 'The Young Town existed for fewer than 80 years before the revolt of 1454–1455 destroyed it. Its institutional life — the castle, the hospital, the church — was built quickly and destroyed quickly. Yet the hospital church of St. James survived the destruction of the settlement and was eventually rebuilt within the expanding Old Town framework.',
        whyThisMattered: 'The pilgrimage connection to St. James gives this modest hospital church a geographical reach far beyond its actual size and importance. Gdańsk pilgrims departing for Santiago — Baltic merchants and craftsmen undertaking one of medieval Europe\'s longest journeys — would have sought the blessing of their patron saint here before departure. The building is a Baltic terminus of the Camino network.',
      },
    },
    {
      id: 'rebuilding_lutheran',
      title: 'Rebuilding After Destruction and Lutheran Transition',
      years: '1455–1557',
      summary: 'The Young Town\'s destruction in 1455 ended the settlement the hospital church had served, but not the church itself. Rebuilt within the expanding Old Town framework and confirmed as a Gdańsk parish, St. James\'s adopted Lutheran worship in 1557 along with the rest of the city\'s churches — ending the hospital church\'s brief Catholic phase.',
      expanded: {
        whatChanged: 'After the Young Town\'s demolition, St. James\'s hospital church was reconstructed at its current site and reassigned to serve the northern Old Town\'s population. The pilgrimage function that the dedication to St. James had originally implied — care for those travelling the Camino de Santiago route — was probably lost during this transition, as the hospital\'s original charitable purpose was reshaped by the new parish organisation. The Lutheran transition of 1557 brought Reformed worship to a congregation that had only recently found its new institutional footing.',
        whyItHappened: 'The 1455–1456 reorganisation of Gdańsk\'s parishes absorbed former Young Town institutions into the expanded city\'s administrative structure. The hospital and its church were too useful to demolish; their reassignment to the northern Old Town served a genuine pastoral need. The Lutheran transition came later, following the general pattern of all Gdańsk\'s parish churches.',
        gdanskContext: 'The post-Teutonic reorganisation of Gdańsk between 1454 and 1466 created the institutional framework that would govern the city for the next four centuries. The six-parish system, the expanded civic rights, and the new relationship with the Polish Crown all dated from this period. St. James\'s reconstruction was one small piece of this larger institutional rebuilding.',
        whyThisMattered: 'The transition from Teutonic hospital church to Lutheran Old Town parish represents the complete erasure of St. James\'s founding identity: the pilgrimage church, the hospital, the Young Town community. What survived was the building and the parish designation, but not the institutional memory that had given them meaning. The church\'s subsequent history would be defined by successive communities who brought entirely new identities to an old shell.',
      },
    },
    {
      id: 'lutheran_centuries',
      title: 'Lutheran Parish and the Gunpowder Explosion',
      years: '1557–1945',
      summary: 'Three centuries of Lutheran parish ministry in the northern Old Town were punctuated by a dramatic peacetime crisis: the 1815 explosion of a nearby gunpowder tower that caused significant structural damage. The cumulative effect of this and the general deterioration of the 19th century left the church in poor repair before the Soviet assault of 1945 destroyed it entirely.',
      expanded: {
        whatChanged: 'St. James\'s Lutheran period was characterised by modest continuity: serving the northern Old Town\'s population without the confessional drama of the city\'s more prominent churches. The gunpowder-tower explosion of 1815 — a peacetime industrial accident rather than a siege casualty — caused structural damage that tested the parish\'s resources. Repairs were made, but the church\'s physical condition was not strong entering the 19th century\'s later decades.',
        whyItHappened: 'The gunpowder tower that exploded in 1815 was part of Gdańsk\'s extensive fortification infrastructure, which included powder magazines distributed through the city. The explosion was accidental — the result of post-Napoleonic-siege military disorganisation — but its consequences were borne by the adjacent church. St. James\'s position near the fortification zone made it structurally vulnerable to exactly this kind of peacetime military accident.',
        gdanskContext: 'The Napoleonic period (1807–1814) left Gdańsk in administrative and physical chaos. The city had been a French Free City, besieged twice, and stripped of resources. In the aftermath, the maintenance of both military installations and ecclesiastical buildings suffered. The 1815 explosion was one consequence of this neglect.',
        whyThisMattered: 'The gunpowder explosion of 1815 is a reminder that churches in fortified cities faced risks beyond religious conflict. Proximity to military infrastructure created structural vulnerabilities that had nothing to do with confessional politics or enemy action. St. James\'s position near the Bollwerk — the site of the former Teutonic castle — made it a neighbour to military hazard from the Young Town\'s foundation until the fortifications were finally decommissioned.',
      },
    },
    {
      id: 'capuchin',
      title: 'Capuchin Guardianship and Kresy Memory',
      years: '1945–present',
      summary: 'Capuchin Franciscans expelled from their Lwów monastery by Soviet annexation arrived in Gdańsk in 1946, rebuilding the destroyed church and reconsecrating it in 1957. Their community brought the spiritual traditions of the eastern Kresy to a western Baltic city — connecting two worlds whose geographic distance was matched only by the violence that had united them.',
      expanded: {
        whatChanged: 'The Soviet assault destroyed the church in 1945. Capuchin Franciscans (OFMCap) from Lwów — displaced westward by the Soviet annexation of the Polish eastern borderlands — arrived in Gdańsk in 1946 and took over the ruins. They rebuilt the church under their care, reconsecrating it in 1957, and have served the parish continuously since. Their congregation includes many Poles from the same eastern territories, creating a community defined by shared displacement.',
        whyItHappened: 'The displacement of religious communities from Soviet-annexed territories was systematic. The Capuchins\' Lwów monastery was confiscated; the community was relocated; they needed a new home. The assignment to St. James\'s was part of the same post-war distribution logic that brought Armenian Catholics to Ss. Peter & Paul, Oblates to St. Joseph\'s, and Pallottines to St. Elizabeth\'s.',
        gdanskContext: 'Post-1945 Gdańsk was a city constructed from the intersection of two catastrophic displacements: the expulsion of the German population westward and the relocation of Polish eastern communities westward to fill the vacuum. The Capuchins from Lwów were one community among many who brought eastern Polish Catholic traditions to a city that had been German Lutheran for four centuries.',
        whyThisMattered: 'St. James\'s Capuchin period gives the building its most layered identity: a medieval Teutonic hospital church, a Young Town relic, a Lutheran Old Town parish, and now a spiritual home for the displaced community of a lost eastern city. The building that once blessed pilgrims departing for Santiago de Compostela now houses the memory of Lwów — two long journeys from very different worlds, both expressed through the same sacred geography.',
      },
    },
  ],

  // ── Sacred Heart, Wrzeszcz ────────────────────────────────────────────────
  sacredheart: [
    {
      id: 'catholicAwakening',
      title: 'Catholic Awakening in Protestant Wrzeszcz',
      years: '1894–1911',
      summary: 'In a city-state that had been overwhelmingly Lutheran for three centuries, the rapidly industrialising suburb of Wrzeszcz developed a growing Catholic minority — workers, soldiers, and immigrants without a parish closer than 4 km away in the Old Town. Over thirteen years of fundraising, a community society built a brick basilica that consciously echoed the medieval Catholic skyline of Gdańsk.',
      expanded: {
        whatChanged: 'A Catholic parish was established in Wrzeszcz (Langfuhr) for the first time. The Society for Building a Church, founded in 1896, accepted donated land from the Jantzen brothers and raised over 300,000 marks over thirteen years. Architect Karl Zillmer of Kartuzy designed a Neo-Gothic three-nave brick basilica with a 66-metre tower; construction took less than two years. The church was consecrated on 18 April 1911, and the parish canonically erected on 1 April 1911.',
        whyItHappened: 'Late 19th-century Wrzeszcz industrialised rapidly, drawing Catholic workers from Pomerania, Polish-speaking labourers, and German Catholic soldiers garrisoned in the new barracks. The Diocese of Chełmno, which administered Wrzeszcz, recognised that thousands of Catholics had no practical access to the sacraments. The Kulturkampf of the 1870s had ended; German Catholic institutions in the Reich could expand again. But this was not a state project — it was funded by working-class parishioners, brick by brick.',
        gdanskContext: 'Wrzeszcz at the turn of the 20th century was the most dynamic suburb of Imperial German Danzig. Streetcar lines, the new Technische Hochschule (founded 1904), villas and tenements transformed a rural village into an urban district. The city remained overwhelmingly Protestant — the great medieval brick churches of the Old Town had been Lutheran for over 350 years. A new Catholic basilica in Wrzeszcz was a quiet but unmistakable statement.',
        whyThisMattered: 'The deliberate echo of medieval Pomeranian brick Gothic was no accident. Zillmer\'s design placed a 66-metre Catholic tower on the Wrzeszcz skyline that visually claimed continuity with [[stmary]], St. Catherine\'s, and St. John\'s — Catholic churches lost to the Reformation. For the city\'s Catholic minority, the basilica was both functional parish infrastructure and an architectural manifesto about who they were and where they belonged.',
      },
    },
    {
      id: 'freeCityParish',
      title: 'Free City Years and a Famous Baptism',
      years: '1911–1939',
      summary: 'Sacred Heart served as the principal Catholic church of Wrzeszcz through the Imperial twilight, World War I requisitions, and the constitutional limbo of the Free City of Danzig. Among the thousands baptised here was Günter Grass, the future Nobel laureate whose novels would make this district one of the most literarily-documented neighbourhoods in 20th-century Europe.',
      expanded: {
        whatChanged: 'The parish grew rapidly: roughly 9,000 souls at consecration in 1911, around 17,000 by the 1930s — one of the largest Catholic communities in the Free City of Danzig. In 1916, three of the four original Lübeck-cast bells and the tin pipes of the 1911 organ were requisitioned by the German military for war materiel. On 30 October 1927 Günter Grass was baptised here; his later novels — above all Die Blechtrommel (The Tin Drum, 1959) — would set their action in this district and at this church.',
        whyItHappened: 'The Treaty of Versailles (1919) created the Free City of Danzig: a semi-autonomous, League-of-Nations-supervised polity that was neither German nor Polish. Catholic parishes in the Free City retained their German-language character but were jurisdictionally complicated. Sacred Heart\'s growth reflected continued industrial migration into Wrzeszcz throughout the interwar period.',
        gdanskContext: 'The interwar Free City period (1920–1939) was politically anomalous and increasingly tense. The Catholic community of Wrzeszcz lived between German cultural identity, Polish minority pressure, and the encroaching radicalism of the late 1930s. Yet for ordinary parish life — baptisms, marriages, funerals — the church functioned as it always had. Grass\'s baptism in 1927 was utterly ordinary at the time; only literary posterity gave the event its significance.',
        whyThisMattered: 'Sacred Heart became a hinge between two ways of remembering 20th-century Gdańsk: the lived experience of a parish congregation, and the literary memory of a vanished German city preserved through one of the great novelists of the post-war era. Grass\'s baptism here is a documented link between the parish register and the world\'s reading of the city\'s tragic 20th century.',
      },
    },
    {
      id: 'martyrdom',
      title: 'Martyrdom and the Soviet Assault',
      years: '1939–1945',
      summary: 'On the first day of World War II, parish vicar Franciszek Rogaczewski was arrested by Nazi forces as part of a coordinated sweep targeting Polish Catholic leadership in Danzig. Within months he and fellow vicar Bronisław Komorowski had been executed at Stutthof, 35 km away. The church itself was damaged by Soviet artillery in March 1945 but survived to be reconsecrated within a year.',
      expanded: {
        whatChanged: 'On 1 September 1939 Fr. Franciszek Rogaczewski, vicar of the parish since 1922, was arrested in a pre-planned operation against Polish Catholic clergy in Danzig. Fr. Rogaczewski was shot at Stutthof on 11 January 1940; Fr. Bronisław Komorowski was executed there on Good Friday, 22 March 1940. In March 1945, Soviet artillery fire collapsed the transept vault and burned the sacristy. Emergency repairs allowed services in the nave by February 1946.',
        whyItHappened: 'The September 1939 arrests of Catholic clergy in Danzig were not random violence but the execution of pre-existing kill lists compiled by Nazi security services in the 1930s. Polish-speaking priests, civic leaders, teachers, and activists were the explicit targets. Sacred Heart\'s vicars — both ethnically Polish and active in Polish minority pastoral work — were marked men before the first shot was fired. Stutthof, opened on 2 September 1939, was purpose-built for exactly this elimination.',
        gdanskContext: 'The Nazi takeover of Danzig in September 1939 was carried out without significant urban combat — the city was incorporated administratively rather than conquered. But the absence of military destruction in 1939 was matched by intensive ideological violence: the systematic murder of Polish and Catholic civic leadership. The 1945 Soviet assault, by contrast, was conventional warfare; roughly 60% of the historic city centre was destroyed, though Wrzeszcz suffered comparatively less.',
        whyThisMattered: 'In 1999 Pope John Paul II beatified both vicars in Warsaw among the 108 Polish Martyrs of WWII. Sacred Heart is therefore not only a parish church but a shrine of the Beatified — one of a small number of Gdańsk parishes that can identify named martyrs from its own clergy. The wartime story of this church is inseparable from the wider Nazi extermination of Polish Catholic leadership in occupied Pomerania.',
      },
    },
    {
      id: 'collegiateRise',
      title: 'Polish Wrzeszcz and Collegiate Elevation',
      years: '1945–present',
      summary: 'The Polish population that arrived in Gdańsk after 1945 inherited a damaged but standing Sacred Heart, which became one of the principal Catholic parishes of the rebuilt city. Communist-era arrests, papal visits, and the beatification of its own martyrs all converged in the church\'s elevation to collegiate status in 2001 — second in rank only to the cathedral.',
      expanded: {
        whatChanged: 'After 1945 the parish served the newly arrived Polish Catholic population. Fr. Józef Zator-Przytocki, wartime Home Army chaplain, led reconstruction but was arrested by the communist UB security service in 1948 and sentenced to 15 years; released 1955. The future Pope John Paul II celebrated Mass here on 28 May 1966 during the Millennium of Polish Christianity. In 1987 the Ostra Brama shrine (a copy of the Vilnius icon placed in 1947) was formally crowned. On 24 June 2001 Archbishop Tadeusz Gocłowski elevated the church to collegiate status, constituting the Gdańsk Collegiate Chapter with 12 capitular canons.',
        whyItHappened: 'The post-war demographic transformation of Gdańsk made Wrzeszcz, formerly a Protestant German suburb, into a predominantly Polish Catholic district. Sacred Heart\'s pre-existing infrastructure, its martyred clergy, and its survival of the wartime destruction made it a natural focus for the rebuilt Polish Catholic city. Communist authorities saw the church\'s Home Army connections and active clergy as threats — hence the persecution of Fr. Zator-Przytocki. The 2001 collegiate elevation recognised decades of accumulated significance.',
        gdanskContext: 'Post-war Gdańsk Catholicism had to invent itself almost from scratch as a Polish institution in a city whose Catholic infrastructure had been German for over a century. Sacred Heart\'s combination of physical survival, martyrology, and active leadership made it one of the formative centres of this new Polish Catholic Gdańsk. The Solidarity decade (1980s) further reinforced its prominence: like several Gdańsk parishes, it sheltered opposition activity.',
        whyThisMattered: 'The 2001 collegiate elevation gave a building constructed barely a century earlier — and built by a Catholic minority in a Protestant city — a rank previously associated with the medieval foundations of the Old Town. Sacred Heart\'s trajectory from 1894 fundraising petition to 2001 collegiate status compresses the entire 20th-century reversal of Gdańsk\'s religious geography into a single parish history.',
      },
    },
  ],

  // ── Mater Redemptrix / Garrison Church, Wrzeszcz ──────────────────────────
  mater: [
    {
      id: 'lutherkirche',
      title: 'Wilhelmine Garrison Church',
      years: '1896–1914',
      summary: 'The Lutherkirche of Wrzeszcz was a flagship project of late-imperial Prussian religious architecture: a Neo-Gothic brick church whose 66-metre tower was raised, at Kaiser Wilhelm II\'s personal insistence, to be visible from the sea. From 1901 it served the elite Black Hussars cavalry regiment, fusing parish church and garrison chapel into a single Wilhelmine monument.',
      expanded: {
        whatChanged: 'On 31 May 1896 Pastor Johannes Eduard Karl Lutze was appointed to lead a new evangelical parish in Wrzeszcz. The Neo-Gothic red-brick church, designed by Mecklenburg architect Gotthilf Ludwig Möckel, was consecrated on 6 October 1899 as the "Lutherkirche". Its tower stood 66 metres — the height demanded personally by Wilhelm II so the clock tower would be visible from the Bay of Gdańsk. Empress Augusta Victoria funded the stained-glass cycle of Christ\'s life by Ferdinand Müller\'s Quedlinburg workshop. In 1901 the Leib-Husaren Regiment Nr. 1 — the "Black Hussars", commanded by August von Mackensen — was stationed in Wrzeszcz, making the church a regimental garrison chapel.',
        whyItHappened: 'Late Wilhelmine Germany invested heavily in symbolic Protestant architecture as an instrument of imperial self-presentation. The Kaiser personally took interest in major garrison-town churches; his and the Empress\'s patronage of the Lutherkirche was part of a broader pattern that included the Berliner Dom and the Kaiser Wilhelm Memorial Church. Wrzeszcz had also grown into a major garrison district, requiring religious infrastructure for both civilian Protestants and military personnel.',
        gdanskContext: 'Wrzeszcz around 1900 was transforming from rural village to major suburb of Imperial Danzig. The Technical University was about to be founded (1904); cavalry barracks lined the new boulevards; villas multiplied. The construction of two great churches within walking distance — the Lutheran Lutherkirche (1899) and the Catholic [[sacredheart]] (1911) — captures the parallel growth of Protestant and Catholic communities in the rapidly urbanising suburb.',
        whyThisMattered: 'The Lutherkirche of 1899 is a high-water mark of imperial Protestant church-building in the Gdańsk region. Its dual character — parish church for the Wrzeszcz Protestant community, garrison chapel for the Black Hussars — embodied the Wilhelmine fusion of throne, altar, and army. The fact that the tower was built to the Kaiser\'s specified height makes it a literal monument to Wilhelmine self-image.',
      },
    },
    {
      id: 'twoEmpires',
      title: 'Two World Wars and a Free City',
      years: '1914–1945',
      summary: 'The Black Hussars departed for the Eastern Front in 1914 and the church lost its primary military congregation, though parish life continued through the Free City years. When German forces returned in 1939, the building reverted to garrison use under the Wehrmacht. Almost uniquely among Gdańsk churches, it survived the 1945 Soviet assault virtually intact — and was immediately handed to the Polish Army.',
      expanded: {
        whatChanged: 'In August 1914 the Leib-Husaren regiment mobilised for the Eastern Front. Through the Free City years (1920–1939) the church continued as an ordinary Protestant parish for the predominantly German population of Wrzeszcz. After 1 September 1939, with Danzig annexed to the Reich, the building reverted to full garrison use for Wehrmacht units. In March 1945 the Red Army captured Gdańsk in fierce street fighting; the German Protestant congregation fled westward with retreating forces. The former Lutherkirche was one of the very few historic Gdańsk churches to survive the assault almost entirely intact. The Polish state immediately assigned it to the Polish Army.',
        whyItHappened: 'The Free City period made German Protestant institutions in Wrzeszcz politically anomalous but operationally normal; the church functioned without interruption. The 1939 annexation restored its full garrison status overnight. The lack of damage in 1945 reflects geography: Wrzeszcz was on the northern edge of Gdańsk\'s urban combat zone and was overrun rapidly rather than fought over street by street. The transfer to the Polish Army in 1945 mirrored countless property transitions across the recovered territories: surviving German religious buildings were reassigned to incoming Polish institutions.',
        gdanskContext: 'The 1945 capture of Gdańsk destroyed roughly 60% of the historic city centre. Most great medieval and Baroque churches were burnt-out shells. The Lutherkirche\'s near-complete survival made it an exceptional asset — a functioning, intact, fully equipped large church in a city of ruins. This rarity dictated its post-war fate: it was too important not to use, and its German Protestant congregation had ceased to exist.',
        whyThisMattered: 'The church\'s physical survival across two world wars and a regime change is itself a historical fact of significance. Most of its 1899 furnishings — including the Augusta Victoria stained glass and the Terlecki organ — passed continuously from German Protestant congregation to Polish Catholic military use. Few churches in Gdańsk preserve so much late-19th-century material in situ. The 1945 handover marks the moment a Wilhelmine garrison chapel became a Polish military church.',
      },
    },
    {
      id: 'postwarMilitary',
      title: 'Post-War Garrison and Catholic Reordering',
      years: '1945–1991',
      summary: 'For nearly half a century after 1945, the church served first the Soviet-allied Polish Army and then, after 1989, a Catholic Poland with its own restored military ordinariate. The Wilhelmine stained glass, Mackensen\'s former regimental chapel, and the Sunday Mass for Polish soldiers occupied the same building — an extraordinary continuity of military use under successive regimes.',
      expanded: {
        whatChanged: 'From 1945 the church served as a Polish Army garrison church under the Archdiocese of Gdańsk. Through the communist period (1945–1989) its military use was preserved despite the regime\'s general hostility to clerical institutions. After the 1989 transition, the church\'s role as a military parish was formalised: on 28 March 1991 Bishop Sławoj Leszek Głódź (later Cardinal-Archbishop of Warsaw) established the Catholic military parish of Saints Peter and Paul at the garrison church — the first post-communist military parish in Gdańsk.',
        whyItHappened: 'The Polish People\'s Republic suppressed the Polish Armed Forces Ordinariate (which had existed in interwar Poland) but did not prevent individual garrison churches from functioning. The fall of communism in 1989 allowed restoration of formal Catholic military structures, and the Wrzeszcz garrison church — already in continuous military use for half a century — was a natural seat for the first post-communist military parish.',
        gdanskContext: 'Post-1945 Gdańsk Catholicism had to find institutional form rapidly: dozens of damaged or undamaged former Protestant churches needed reassignment to Catholic use; new parishes for the incoming Polish population had to be defined; communist authorities had to be navigated. The garrison church was one of the simpler cases: a surviving building, a clear military client, no significant displacement issues. Its 1991 elevation reflects the broader post-communist reconstruction of Polish Catholic military pastoral care.',
        whyThisMattered: 'The garrison church\'s continuous military use from 1899 (Black Hussars) through 1939 (Wehrmacht) and 1945 (Polish People\'s Army) to 1991 (Catholic Polish Army) makes it one of the few European churches to have served the militaries of four very different states without interruption — a rare institutional continuity that the building\'s confessional change (Lutheran to Catholic) did not break.',
      },
    },
    {
      id: 'dualOrdinariate',
      title: 'The Civilian-Military Parish',
      years: '2009–present',
      summary: 'In 2009 the Archdiocese of Gdańsk separated a new civilian-military parish — Matki Odkupiciela (Mother of the Redeemer) — from the adjacent Sacred Heart parish, giving the garrison church its unusual contemporary status: simultaneously a regular territorial parish under the archdiocese and a military church under the Polish Armed Forces Ordinariate.',
      expanded: {
        whatChanged: 'On 1 July 2009 the Metropolitan Archbishop of Gdańsk separated the civilian-military parish of Matki Odkupiciela (Mater Redemptoris) from the adjacent [[sacredheart]] parish. The new parish acquired dual-ordinariate status: subject simultaneously to the Archdiocese of Gdańsk (as a territorial parish) and to the Polish Armed Forces Ordinariate (as a military parish). Two neighbouring churches — Sacred Heart, 500 m away, and the former Lutherkirche — now serve as two distinct collegiate and military-civilian foci of Wrzeszcz Catholicism.',
        whyItHappened: 'Twenty-first-century Polish Catholic administration has increasingly subdivided large urban parishes to bring pastoral resources closer to the laity. Sacred Heart in the 1990s and 2000s served upwards of 20,000 parishioners; carving out a daughter parish was demographically rational. The military character of the garrison church gave the new parish a distinct identity rather than being a simple territorial division. The dual ordinariate is unusual but not unique — similar arrangements exist for other Polish garrison churches.',
        gdanskContext: 'Contemporary Wrzeszcz is one of the most religiously dense districts of Gdańsk: Sacred Heart Collegiate, Mater Redemptoris, the academic chaplaincy at Gdańsk University of Technology. The 2009 reorganisation reflected the maturation of post-communist Polish Catholic infrastructure: with active vocations, restored properties, and stable funding, the church could afford to refine its parish geography rather than simply maintain inherited arrangements.',
        whyThisMattered: 'The dual ordinariate gives the former Lutherkirche its current ecclesiastical profile: a church whose Wilhelmine military origins (Black Hussars, 1901) and contemporary military function (Polish Armed Forces Ordinariate, 2009) bracket the building\'s entire 125-year history. Few churches in Europe display such symmetric continuity of military function across three regimes and two confessions.',
      },
    },
  ],

  // ── Pelplin Cathedral ─────────────────────────────────────────────────────
  pelplin: [
    {
      id: 'cistercianFoundation',
      title: 'Cistercian Foundation in Pomerelia',
      years: '1258–1289',
      summary: 'Cistercian monks from Bad Doberan in Mecklenburg were invited into Pomerelia by Duke Sambor II in 1258, settling first at Pogódki before relocating to Pelplin in 1276 under the patronage of Mestwin II of Gdańsk. Within a generation they had begun construction of one of the largest brick Gothic churches in northern Europe.',
      expanded: {
        whatChanged: 'In 1258 Duke Sambor II of Pomerelia invited Cistercian monks from Bad Doberan (Mecklenburg) to settle in his territory; the community initially established itself at Pogódki near Kościerzyna. In 1274 Duke Mestwin II of Gdańsk — the same ruler whose town charter shaped medieval Gdańsk — granted the village of Pelplin and surrounding marshland to the Cistercians. Under Abbot Werner the community relocated permanently to Pelplin in 1276 and began draining the Wierzyca marshes. By 1289 construction of the great Gothic brick cathedral had commenced.',
        whyItHappened: 'Thirteenth-century Pomeranian dukes used Cistercian foundations as instruments of land development, religious legitimation, and political stabilisation. The Cistercian order, with its proven agricultural expertise and reliable diplomatic neutrality, was ideally suited to drain marshlands, organise tenant agriculture, and provide a respected religious counterweight to local rivalries. Mestwin II\'s grant to Pelplin was part of a wider Pomeranian Cistercian network that included [[oliwa]] (founded 1186) and several smaller houses.',
        gdanskContext: 'Mestwin II was the last Pomerelian duke before the territory passed, after his death in 1294, into a contested sequence of rulers culminating in the Teutonic Order\'s seizure of Gdańsk in 1308. His simultaneous patronage of Gdańsk\'s urban development and the Pelplin Cistercian foundation links the two sites at their origins. Pelplin and Gdańsk would remain in the same political space — Pomerelia, then Teutonic territory, then Royal Prussia under the Polish Crown — for the next five centuries.',
        whyThisMattered: 'The Pelplin foundation is one of the formative religious institutions of medieval Pomerelia and a sister foundation to Oliwa. Its scale of ambition — a brick Gothic cathedral begun within fifteen years of arrival — speaks to the ducal patronage and Cistercian resources behind the project. The architectural and political link to Gdańsk is foundational: the same dukes, the same religious order, the same brick Gothic tradition.',
      },
    },
    {
      id: 'longConstruction',
      title: 'Two Centuries of Construction',
      years: '1289–1476',
      summary: 'The Gothic cathedral took nearly two hundred years to complete, interrupted by structural collapses, Hussite raids, and the upheavals that turned Pomerelia from a Pomerelian duchy into Teutonic territory and then into Polish Royal Prussia. Its primary consecration in 1476 brought one of the great brick Gothic churches of northern Europe into liturgical use.',
      expanded: {
        whatChanged: 'Construction of the Gothic brick cathedral, begun in 1289, continued across the 14th and 15th centuries. A section of vaults collapsed in 1399, requiring major structural repair. In 1433 Hussite raiders invaded the region and plundered the abbey. Under Abbot Sanderus in 1476 the main body and high altar were officially consecrated — the primary consecration, nearly two centuries after the cornerstone was laid. The finished church measures 84 metres long with 26-metre vaults — one of the largest brick Gothic churches in Poland.',
        whyItHappened: 'Long construction timelines were typical of major Gothic projects, but Pelplin\'s programme was particularly extended because of regional instability. The 1308 Teutonic seizure of Gdańsk and the subsequent annexation of Pomerelia placed the abbey under new political rule; the 1410 Battle of Grunwald and the Thirteen Years\' War (1454–1466) disrupted construction; the 1466 Treaty of Toruń returned the region to the Polish Crown. Each transition required renegotiation of the abbey\'s relationships with secular authorities — without which large construction projects could not be funded.',
        gdanskContext: 'The same political ruptures that shaped Pelplin\'s construction also shaped Gdańsk: the 1308 Teutonic conquest, the 1410 Polish-Lithuanian victory at Grunwald, the 1454 Gdańsk uprising against Teutonic rule, the 1466 incorporation into the Polish Crown as Royal Prussia. The 1433 Hussite raids reached the outskirts of Gdańsk as well. Pelplin\'s construction was contemporary with major construction phases at [[stmary]] in Gdańsk; both projects shared the brick Gothic vocabulary of the Pomeranian-Baltic tradition.',
        whyThisMattered: 'Pelplin\'s long construction places it firmly within the great brick Gothic family — the same architectural tradition as Gdańsk\'s St. Mary\'s, Toruń\'s churches, Malbork Castle, and the Hanseatic Baltic. Its 1476 consecration marked the completion of one of the largest examples of this tradition in the Polish kingdom, and one whose finished interior would remain Catholic without interruption — a rare continuity in a region where most great urban churches passed through Lutheran centuries.',
      },
    },
    {
      id: 'baroqueTransformation',
      title: 'Baroque Transformation by Gdańsk Masters',
      years: '1557–1700',
      summary: 'As Gdańsk\'s parish churches converted to Lutheranism in 1557, Pelplin remained firmly Catholic and entered its great Baroque transformation. The Gdańsk master Antoni Schultes completed the final Gothic vaults that same year; Herman Han\'s painted altarpieces and Jan Jerzy Wulff\'s monumental organ followed — converting a Cistercian Gothic interior into one of the most opulent Baroque ensembles in northern Europe, all by craftsmen drawn from Gdańsk.',
      expanded: {
        whatChanged: 'In 1557 master builder Antoni Schultes of Gdańsk completed the transept vaults — the last Gothic structural element. Over the following century the interior was transformed in Baroque style: the monumental wooden main altar (begun 1623, completed 1640) rises 25 metres — the largest wooden gilded Baroque altar in Poland. The central painting, "Coronation of the Virgin", is by Herman Han (Hahn), the leading painter of Catholic Royal Prussia. In 1677–1680 Jan Jerzy Wulff of Gdańsk built the Baroque organ front (42 voices, 3 keyboards). Twenty-two side altars and carved choir stalls completed the transformation.',
        whyItHappened: 'The Counter-Reformation in Royal Prussia took a distinctive form: the Polish Crown was Catholic, Gdańsk\'s urban patriciate was Lutheran, but the Pomeranian countryside — including major monastic foundations like Pelplin and [[oliwa]] — remained Catholic and increasingly visible as Catholic counterweights to Lutheran cities. Royal patronage and noble bequests funded major Baroque reordering of these monastic churches in the 17th century. Pelplin\'s scale of patronage reflected the abbey\'s wealth and the strategic importance of preserving a magnificent Catholic presence near a Lutheran Gdańsk.',
        gdanskContext: 'The paradox is striking: the very craftsmen — Schultes, Han, Wulff — whose Gdańsk workshops produced this Catholic Baroque masterpiece for Pelplin were the same artisans whose Gdańsk-based work was largely commissioned by Lutheran patrons in the city. Gdańsk\'s artistic culture, regardless of confessional boundaries, was the dominant Baroque workshop in Royal Prussia. Pelplin\'s Baroque interior is therefore one of the largest surviving collections of 17th-century Gdańsk craft outside Gdańsk itself.',
        whyThisMattered: 'The Pelplin Baroque ensemble is the most complete surviving example of 17th-century Catholic Royal Prussian church furnishing. Because most of Gdańsk\'s own great church interiors were damaged or destroyed in 1945, Pelplin now preserves the most coherent body of work by Gdańsk\'s Baroque masters in its original setting. The 25-metre Han altarpiece and the Wulff organ are, in effect, surviving Gdańsk masterpieces in Pelplin — refugees in place from the destruction of their home city.',
      },
    },
    {
      id: 'partitionsToDiocese',
      title: 'From Cistercian Abbey to Prussian Cathedral',
      years: '1772–1939',
      summary: 'The First Partition of 1772 placed Pelplin under Prussian rule; a Prussian decree of 1823 dissolved the Cistercian community after 547 years; the following year the building became the diocesan cathedral of Chełmno. A century and a half of episcopal rather than monastic life prepared the cathedral for the trauma it would face in 1939.',
      expanded: {
        whatChanged: 'After the First Partition of Poland in 1772 Pelplin fell under Prussian administration. By royal Prussian decree of 5 March 1823 the Cistercian abbey was formally suppressed, ending 547 years of monastic life. On 3 August 1824 the Bishop of Chełmno officially relocated his see to Pelplin, and the former abbey church became a diocesan cathedral. Over the following decades the cathedral acquired the institutional infrastructure of a diocesan seat: seminary, chapter, museum. On 18 January 1965 Pope Paul VI elevated it to Basilica Minor.',
        whyItHappened: 'Prussian policy after the partitions systematically dissolved monastic orders across acquired Polish territories, treating monasteries as financial and political assets to be redirected. The Cistercians\' extensive landed estates were absorbed into the Prussian state. But the church building itself was too valuable as a religious resource to be closed; converting it into a diocesan cathedral preserved its use while removing it from monastic control. The relocation of the Bishop of Chełmno to Pelplin in 1824 was the formal mechanism of this transition.',
        gdanskContext: 'The 1772 First Partition placed both Pelplin and (after 1793) Gdańsk under Prussian rule, ending Royal Prussian autonomy. The 19th century in Prussian Pomerelia was characterised by Kulturkampf pressures on Catholic institutions, but also by the consolidation of a Polish Catholic identity in the rural areas around Gdańsk — for which Pelplin Cathedral and its seminary became important centres. By the late 19th century the Pelplin diocesan seminary trained much of the Polish-speaking clergy serving the Gdańsk region\'s Catholic minority, including some of the future [[sacredheart]] vicars who would be martyred in 1940.',
        whyThisMattered: 'The 1823–1824 transformation from abbey to cathedral redirected the institution\'s entire purpose: from a self-contained Cistercian community to an outward-facing diocesan apparatus serving Pomerelian Catholics. This new institutional character — diocese, seminary, museum — is what made the events of 1939 so catastrophic: the building was no longer simply a monastic church but a centre of Polish Catholic intellectual and clerical life, which made it a prime Nazi target.',
      },
    },
    {
      id: 'twentiethCentury',
      title: 'The Gutenberg Bible and a New Diocese',
      years: '1939–present',
      summary: 'In the days before the Nazi invasion, Pelplin\'s priceless Gutenberg Bible was evacuated by ship to Canada — minutes ahead of the occupying forces who would soon murder most of the diocesan clergy. The Bible returned in 1959; in 1992 John Paul II reorganised the Polish church, creating the Diocese of Pelplin as a suffragan of the Archdiocese of Gdańsk.',
      expanded: {
        whatChanged: 'In August 1939 Fr. Antoni Liedtke evacuated the cathedral\'s Gutenberg Bible — one of only 48 surviving copies, printed c. 1452–1455 — by ship via Romania, Paris, and London to the Bank of Montreal in Ottawa, Canada, aboard the liner MS Batory. Days later Nazi forces occupied Pelplin and carried out mass killings of the diocesan clergy. Fr. Liedtke personally returned the Bible to Pelplin in 1959 in the same leather bag he had used to evacuate it. On 25 March 1992 Pope John Paul II reorganised Polish church territories: the Diocese of Chełmno became the Diocese of Pelplin, with Pelplin as named seat — placed as a suffragan of the new Archdiocese of Gdańsk.',
        whyItHappened: 'The evacuation of the Gutenberg Bible was an extraordinary individual act made possible by the cathedral\'s status as guardian of a documented world-class treasure: a route via Baltic-Romanian transit was prepared in advance. The 1939 clergy killings followed the same Nazi pattern as the [[sacredheart]] vicars in Gdańsk: Polish Catholic leadership had been targeted in advance. The 1992 reorganisation by John Paul II — himself the architect of much of post-communist Polish ecclesiastical structure — placed the historic Pomerelian cathedral under Gdańsk\'s archdiocesan supervision, restoring ecclesiastically the old Pomerelian unity that Mestwin II had embodied in the 13th century.',
        gdanskContext: 'The 1939 Nazi murder of Pelplin\'s diocesan clergy is the rural and episcopal counterpart to the same campaign that killed Frs. Rogaczewski and Komorowski at Sacred Heart in Gdańsk. The 1992 placement of the Diocese of Pelplin under the Archdiocese of Gdańsk ecclesiastically reunited two communities — Cistercian Pelplin and ducal-then-Hanseatic Gdańsk — whose origins lay in the same 13th-century Pomerelian ducal patronage.',
        whyThisMattered: 'Pelplin\'s 20th century compresses an extreme range: the saving of one of the world\'s most precious printed books, the murder of much of an entire diocesan presbyterate, and the post-1989 restoration of Polish Catholic structures culminating in the 1992 elevation. The contemporary Diocese of Pelplin — suffragan to the Archdiocese of Gdańsk — is the institutional echo of Mestwin II\'s original 13th-century patronage of both sites.',
      },
    },
  ],

};
