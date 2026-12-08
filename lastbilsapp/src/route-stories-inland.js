const story=(text,...sources)=>({text,sources});

export const inlandPlaceStories={
 eksjo:story(
  'En stadsbrand 1856 blev vägskälet som gav Eksjö två olika stadsmiljöer. Efter branden planerades de förstörda delarna för mer ljus och luft och mindre risk att elden spred sig. Samtidigt fanns den äldre trästaden kvar på andra sidan. År 1997 uppmärksammades arbetet med att rusta upp Gamla stan av Europa Nostra. En promenad genom centrum blir därför också en promenad genom två olika sätt att bygga stad.',
  'https://eksjo.se/download/18.1d2a7c7616342fe18eca02e5/1527162987016/Stadsmilj%C3%B6program%20f%C3%B6r%20Eksj%C3%B6%20centrum.pdf#page=10'),
 tranas:story(
  'Mössor var en stor sak i Tranås. Wigéns verksamhet började 1906 med päls och specialiserade sig snart på pälsmössor. När fabriken var som störst jobbade drygt 340 personer där, uppdelade på tre avdelningar för bland annat skinn och mössor. Det gjorde Wigéns till ortens största arbetsplats vid den tiden. En mössa kunde alltså vara slutprodukten av ett helt litet industrisamhälle.',
  'https://www.tranas.se/download/18.1b23cff619a22ab872db87/1762957915983/Planbeskrivning%202025-10-20.pdf#page=21'),
 mjolby:story(
  'I det gamla Mjölby kom bönder till forsarna i Svartån för att mala sin säd. Med tiden slogs två kvarnar ihop och blev företaget Mjölby kvarn. År 1928 byggde företaget en ny tegelkvarn intill järnvägen i stället för vid fallen. Järnvägen gjorde det lättare att frakta stora mängder säd och mjöl. På kartan går det därmed att följa hur kvarnens läge flyttade från vattenvägen till spåren.',
  'https://www.mjolby.se/uppleva-och-gora/arkiv-och-slaktforskning/lokalhistoria',
  'https://www.mjolby.se/download/18.54c5d1318acbd1f5c927d87/1699860410614/Utredning%20Marie%20Hagsten%20Byggnadsv%C3%A5rd%20%282021%29.%20Kvarnomr%C3%A5det%20i%20Mj%C3%B6lby%2C%20antikvarisk%20utredning.%20Siktf%C3%A4ltsanalys%20Kvarnomr%C3%A5det%20i%20Mj%C3%B6lby..pdf#page=6'),
 motala:story(
  'Det räckte inte att gräva ett dike för att få Göta kanal på plats. Slussportar måste byggas och ångmaskiner och mudderverk behövde monteras och skötas. För det arbetet anlades Motala Verkstad vid kanalen 1822, på initiativ av Baltzar von Platen. När kanalen blev färdig fanns människorna, maskinerna och kunnandet kvar. Ett byggprojekt hade gett Motala en verkstad som kunde leva vidare.',
  'https://www.motala.se/media/uploads/kulturmiljoutredning-kanaljorden-3-1.pdf#page=17','https://www.gotakanal.se/sv/en-vacker-historia/motala-verkstad'),
 askersund:story(
  'Askersunds landskyrka heter som den gör för att den äldre kyrkan hamnade utanför gränsen när staden bildades. Efter en brand byggdes dagens kyrka på 1600-talet. På godset Stjärnsund, som syns på andra sidan vattnet, bodde Johan Oxenstierna och hans hustru Christina. Kyrkans tre klockor hänger nu i tornet, men tidigare ringde de från en särskild klockstapel utanför.',
  'https://www.svenskakyrkan.se/askersunds-pastorat/askersunds-landskyrka','https://www.visitaskersund.se/gora/kultur/kyrkor/landskyrkan'),
 orebro:story(
  'Svampen i Örebro byggdes inte för utsiktens skull. Det 58 meter höga tornet kunde lagra nio miljoner liter vatten högt över marken, så att höjden hjälpte till att hålla trycket i ledningarna. Utsikten blev en bonus för invånarna. Nyare säkerhetskrav innebär att tornet inte samtidigt kan vara öppet för besökare och fungera som vattenreservoar. Formen är kvar, men uppgiften har alltså förändrats.',
  'https://www.orebro.se/kultur--fritid/kultur--sevardheter/vattentornet-svampen.html','https://www.orebro.se/download/18.251597011735c586d6030ae7/1611916466971/L%C3%A5ngen%20runt%20cykelkarta.pdf#page=2'),
 lindesberg:story(
  'Lindesberg hette tidigare Lindesås. Handel och bergsbruk gjorde att orten fick större betydelse, och när den fick stadsprivilegier 1643 ändrades också namnet. Stadsprivilegierna handlade bland annat om rätten att bedriva handel. Namnbytet till Lindesberg markerade på så sätt en förändring i vad platsen var, inte bara i vad människor kallade den.',
  'https://www.lindesberg.se/kommun-och-politik/kommunfakta/om-kommunen/fakta'),
 kopparberg:story(
  'Innan huset i centrala Kopparberg blev tingshus behövde traktens gruvfolk en plats att samlas på. Därför byggdes en gruvstuga på platsen redan 1641. Huset byggdes om flera gånger och fick sin roll som tingshus vid en större ombyggnad 1893. Samma adress har alltså rymt två helt olika delar av samhället: först bergsbrukets samlingsplats, långt senare en plats för rättskipning.',
  'https://www.lansstyrelsen.se/orebro/besoksmal/kulturmiljoer/tingshuset-i-kopparberg.html'),
 ludvika:story(
  'Ludvikas elhistoria började med ett problem: hur får man elkraften från platsen där den produceras till platsen där den behövs? År 1893 togs en tidig kommersiell trefasöverföring i drift mellan Hällsjön och Grängesberg. Flera av personerna bakom den startade sedan Elektriska AB Magnet år 1900. Det blev början på en lång historia av elkraftteknik i Ludvika.',
  'https://www.ludvika.se/download/18.aea92b016f1a90e6c22f286/1577711461742/KSau2020-01-07-Kallelse-och-handlingar.pdf#page=186'),
 borlange:story(
  'Under några få år på 1870-talet förändrades förutsättningarna för Borlänge. Järnvägen mellan Falun och Ludvika blev klar 1875, och två år senare blåstes den första masugnen vid Domnarvets järnverk igång. Järnverket byggdes intill en fors i Dalälven. Älven och spåren kom på så sätt att forma samma växande samhälle: järnverket behövde både kraft och transporter.',
  'https://www.borlange.se/kommun-och-politik/kommunfakta/historia','https://www.borlange.se/uppleva-och-gora/sevardheter/borlanges-arkitekturhistoria/missionskyrkan'),
 linkoping:story(
  'Ett av de största föremålen på Flygvapenmuseum i Linköping får inte plats i en vanlig glasmonter. Det är en bärgad DC-3:a som försvann 1952, och museet har en särskilt byggd monter för flygplanet. Här är själva vraket lika viktigt som texten på väggen. När man ser storleken på ett verkligt plan blir det lättare att förstå vilket arbete det krävde att hitta och bärga det.',
  'https://flygvapenmuseum.se/kalender/20-ar-sedan-bargningen-av-dc-3an/','https://flygvapenmuseum.se/utstallning/hemliga-handlingar/'),
 norrkoping:story(
  'När det gamla industribygget Strykjärnet skulle bli museum behövde man komma åt själva grunden. Bilder i Arbetets museums arkiv visar hur området kring huset var torrlagt under renoveringen 1990. I december året därpå öppnade museet. Bland sakerna som arkivet sparat finns gratulationskort från invigningen. De berättar om hur en tidigare industribyggnad fick en ny roll i staden.',
  'https://www.arbetetsmuseum.se/utstallning/minnen-kring-strykjarnet/'),
 nykoping:story(
  'Små skärvor kan berätta om stora hus. När Nyköpingshus undersöktes och restaurerades på 1920-talet hittade man både bitar av fönsterglas och skärvor från glasbägare. Slottet hade redan skadats vid stadsbranden 1665 och i samband med ryssarnas härjningar 1719. Glaset som blev kvar hjälper forskare att se spår av hur slottet användes före bränderna.',
  'https://sormlandsmuseum.se/globalassets/utforska---innehall/amne-nykopingshus/hertig-karls-glas-1580--2024.pdf#page=8'),
 sodertalje:story(
  'I Södertälje började en av Scanias föregångare med fordon för räls, inte för landsväg. Vabis grundades 1891 och tillverkade bland annat järnvägsvagnar och hästdragna spårvagnar. Först 1911 gick Södertäljeföretaget ihop med Scania från Malmö. Det är en oväntad början för ett namn vi i dag förknippar med lastbilar: de första kunderna satt ofta i vagnar på spår.',
  'https://www.scania.com/group/en/home/newsroom/news/2025/a-century-of-innovation-scanias-legacy-in-defence.html',
  'https://www.scania.com/group/en/home/about-scania/heritage/corporate-milestones/1911-scania-vabis-is-created.html'),
 stockholm:story(
  'När Vasa sjönk 1628 började en oväntat lång väntan. Skeppet låg på ungefär 32 meters djup i centrala Stockholm i 333 år. Bärgningen 1961 var bara början på nästa problem: trä som legat så länge under vatten reagerar när det kommer i kontakt med luften, och ett så stort skepp behöver stöd för att inte ändra form. Att rädda Vasa är alltså ett arbete som fortsätter långt efter att hon kom upp.',
  'https://www.vasamuseet.se/utforska/forskning/sa-bevaras-vasa/tidslinje-bevarande'),
 uppsala:story(
  'Olof Rudbeck den äldre lät bygga en anatomisk teater på Gustavianums tak på 1660-talet. Publiken kunde stå på branta avsatser runt en plats för demonstrationer i mitten, så att många kunde titta samtidigt. Kupolen sticker upp över resten av taket av en praktisk anledning: fönstren släpper in det dagsljus som är teaterns enda ljuskälla. Hela rummet är byggt för att man ska kunna se.',
  'https://www.uu.se/om-uu/historia/historiska-kulturmiljoer/gustavianums-historia'),
};
