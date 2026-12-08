const q=(id,q,a,correct,fact,more,source)=>({id,q,a,correct,fact,more,source});
const hif='https://www.hif.se/om-hif/historik/';
const henke='https://svff.svenskfotboll.se/nyheter/2020/11/hall-of-fame-2020/';
const hifYouth='https://www.hif.se/matchens-forening-hogaborgs-bk/';
const louise='https://sok.se/idrottare/idrottare/l/louise-hansson.html';
const hanssons='https://sok.se/olympiskaspel/tavlingar/spelen/paris2024/svenskaosguiden/simningfinalpass.4.213f476418fe79a09377208.html';
const lundqvist='https://www.nhl.com/sv/news/henrik-lundqvist-hyllades-av-frolunda-339259498';
const ifk='https://ifkgoteborg.se/om-ifk-goteborg/var-historia/';
const glenn='https://ifkgoteborg.se/nyheter/nyheter/2020/grattis-glenn/';
const dam='https://www.svenskfotboll.se/nyheter/serier/2020/11/guld-till-goteborg/';
export const variants={
 Helsingborg:{
  easy:[
   q('henke-sport','Vilket skotskt fotbollslag spelade Henrik ”Henke” Larsson för?',['Rangers','Celtic','Aberdeen'],1,'Henrik Larsson spelade för Celtic från 1997 till 2004.','Han började i Högaborgs BK i Helsingborg. Efter åren i Skottland gick han vidare till Barcelona i Spanien.',henke),
   q('louise-sport','På vilken distans tog Louise Hansson sig till OS-final i fjärilsim i både Tokyo och Paris?',['200 meter','50 meter','100 meter'],2,'Hon tog sig till final på 100 meter fjärilsim.','Hennes syster Sophie är också OS-simmare, men tävlar i bröstsim.',louise),
  ],
  family:[
   q('hif-arena','Vad heter Helsingborgs IF:s hemmaarena?',['Olympia','Gamla Ullevi','Eleda Stadion'],0,'Helsingborgs IF spelar på Olympia.','Olympia var platsen där HIF vann den svenska supercupen 2012. Finalen mot AIK slutade 2–0.',hif),
   q('louise-style','Vilket simsätt använde Louise Hansson i sin individuella OS-final på 100 meter i Paris 2024?',['Bröstsim','Ryggsim','Fjärilsim'],2,'Louise Hansson tog sig till final på 100 meter fjärilsim.','Systrarna tävlade på samma distans men i olika simsätt. Louise blev åtta på 100 meter fjäril, medan Sophie blev trettonde på 100 meter bröstsim.',hanssons),
  ],
  tricky:[
   q('henke-youth','Vilken Helsingborgsklubb fostrade Henrik Larsson innan han gick till HIF?',['Råå IF','Högaborgs BK','Eskilsminne IF'],1,'Henrik Larsson fostrades i Högaborgs BK.','Högaborg har haft Harlyckans idrottsplats som hemmaplan sedan 1942. Även Henriks son Jordan har en bakgrund i klubben.',hifYouth),
   q('hif-supercup','Vilket lag besegrade Helsingborgs IF i supercupen på Olympia 2012?',['Malmö FF','IFK Göteborg','AIK'],2,'HIF vann mot AIK med 2–0.','Supercuptiteln blev enligt klubbens historik Helsingborgs femte titel i rad.',hif),
  ],
 },
 Göteborg:{
  easy:[
   q('ifk-nick','Vilken Göteborgsklubb brukar kallas ”Blåvitt”?',['GAIS','IFK Göteborg','BK Häcken'],1,'Blåvitt är IFK Göteborg.','Smeknamnet kommer från klubbfärgerna. IFK Göteborg vann UEFA-cupen både 1982 och 1987.',ifk),
   q('lundqvist-position','Vilken position hade Henrik Lundqvist när han spelade ishockey för Frölunda?',['Back','Center','Målvakt'],2,'Henrik Lundqvist var målvakt.','Han vann SM-guld med Frölunda 2003 och 2005 innan han flyttade till New York Rangers.',lundqvist),
  ],
  family:[
   q('gbg-dam-gold','Vilket lag vann Damallsvenskan 2020?',['Kopparbergs/Göteborg FC','FC Rosengård','Linköpings FC'],0,'Kopparbergs/Göteborg FC tog hem mästerskapet.','Det var klubbens första SM-guld. Laget säkrade titeln med en omgång kvar att spela.',dam),
   q('lundqvist-club','Vilken svensk klubb vann Henrik Lundqvist sina två SM-guld med?',['Färjestad','Frölunda','Luleå Hockey'],1,'Henrik Lundqvist vann sina svenska mästerskap med Frölunda.','Titlarna kom 2003 och 2005. I NHL spelade han för New York Rangers.',lundqvist),
  ],
  tricky:[
   q('ifk-uefa','Vilka två år vann IFK Göteborg UEFA-cupen?',['1980 och 1985','1983 och 1988','1982 och 1987'],2,'IFK Göteborg vann UEFA-cupen 1982 och 1987.','Det är klubbens två titlar i turneringen. År 1982 vann IFK också både svenska mästerskapet och Svenska cupen.',ifk),
   q('stromberg-europe','Vilken Glenn var med och vann UEFA-cupen med IFK Göteborg 1982 och gjorde sedan en lång spelarkarriär i Atalanta?',['Glenn Hysén','Glenn Strömberg','Glenn Holm'],1,'Det var Glenn Strömberg.','Han debuterade i Allsvenskan för IFK Göteborg 1979. På vägen till sin långa period i Atalanta spelade han också för Benfica.',glenn),
  ],
 },
};
export const deeper={
 'Landskrona:tricky':'Stjärneborg var ett komplement till Uraniborg. Genom att placera instrumenten under marknivå skyddade Tycho Brahe dem bättre från vinden.',
 'Lund:tricky':'Grundandet och den högtidliga invigningen skedde inte samma år. Det är därför 1666, trots att universitetet invigdes först 1668.',
};
