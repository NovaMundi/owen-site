// Moppen voor Owen de Moppenkoning.
// Regels: de grap moet in het Nederlands werken (geen vertaald Engels), geschikt voor
// kinderen, en liever minder moppen dan slechte moppen.
const jokes = [

  // DIEREN DIE PRATEN
  { setup: "Een olifant en een muis lopen samen over een houten brug. Wat zegt de muis?", punchline: "Wat stampen we lekker, hè?" },
  { setup: "Een olifant ligt in het zwembad. \"Kom er eens uit!\" roept de muis. De olifant klimt eruit. \"Ga er maar weer in\", zegt de muis. \"Waarom moest ik eruit?\" vraagt de olifant.", punchline: "\"Ik ben mijn zwembroek kwijt. Ik dacht dat jij hem aanhad!\"" },
  { setup: "Twee koeien staan in de wei. \"Boe!\" zegt de ene koe. Wat zegt de andere?", punchline: "\"Hé, dat wilde ik ook net zeggen!\"" },
  { setup: "Een kleine egel botst in het donker tegen een cactus. Wat zegt hij?", punchline: "\"Mama, ben jij dat?\"" },
  { setup: "\"Mama, ben ik echt een ijsbeer?\" vraagt een klein ijsbeertje. \"Ja hoor\", zegt mama. \"En papa en opa ook?\" \"Ja, allemaal. Waarom vraag je dat?\"", punchline: "\"Omdat ik het zo koud heb!\"" },
  { setup: "\"Mama, zijn wij giftige slangen?\" vraagt een kleine slang. \"Ja, heel giftig. Hoezo?\"", punchline: "\"Ik heb net op mijn tong gebeten!\"" },
  { setup: "Een slak is beroofd door twee schildpadden. \"Hoe zagen ze eruit?\" vraagt de agent.", punchline: "\"Geen idee, het ging allemaal zo snel!\"" },
  { setup: "Twee zandkorrels lopen door de woestijn. Wat zegt de ene?", punchline: "\"Niet omkijken, volgens mij worden we gevolgd!\"" },

  // DIEREN
  { setup: "Waarom legt een kip eieren?", punchline: "Als ze ermee gooit, gaan ze stuk!" },
  { setup: "Wie heeft er altijd kippenvel, zelfs als het warm is?", punchline: "Een kip!" },
  { setup: "Waarom staat een flamingo op één poot?", punchline: "Als hij die ook optilt, valt hij om!" },
  { setup: "Waarom vliegen ganzen in de winter naar het zuiden?", punchline: "Omdat lopen veel te lang duurt!" },
  { setup: "Waarom zijn vissen zo slim?", punchline: "Ze zwemmen hun hele leven in een school!" },
  { setup: "Waarom zoemen bijen?", punchline: "Ze zijn de tekst van het liedje vergeten!" },
  { setup: "Waarom kwam de duizendpoot te laat bij voetbal?", punchline: "Hij moest zijn veters nog strikken!" },
  { setup: "Wat zegt een duizendpoot als hij nieuwe schoenen krijgt?", punchline: "Duizendmaal dank!" },
  { setup: "Wat is erger dan een giraf met keelpijn?", punchline: "Een duizendpoot met zere voeten!" },
  { setup: "Wat is erger dan een worm in je appel?", punchline: "Een halve worm in je appel!" },
  { setup: "Hoe vang je een konijn?", punchline: "Je gaat achter een boom zitten en doet een wortel na!" },
  { setup: "Welk dier loopt de hele dag op zijn hoofd?", punchline: "Een hoofdluis!" },
  { setup: "Kan een kangoeroe hoger springen dan een huis?", punchline: "Ja, want een huis kan helemaal niet springen!" },
  { setup: "Welk dier leest de meeste boeken?", punchline: "De boekenwurm!" },
  { setup: "Welke vogel werkt op een bouwplaats?", punchline: "Een kraanvogel!" },
  { setup: "Hoe ver kan een hond het bos in rennen?", punchline: "Tot het midden. Daarna rent hij er weer uit!" },

  // OLIFANTEN
  { setup: "Hoe weet je dat er een olifant in je koelkast heeft gezeten?", punchline: "Er staan pootafdrukken in de boter!" },
  { setup: "Hoe krijg je vier olifanten in een klein autootje?", punchline: "Twee voorin en twee achterin!" },
  { setup: "Waarom lakt een olifant zijn nagels rood?", punchline: "Dan kan hij zich in een kersenboom verstoppen. Nog nooit een olifant in een kersenboom gezien? Zie je wel, het werkt!" },
  { setup: "Een olifant gaat op je hek zitten. Hoe laat is het dan?", punchline: "Tijd voor een nieuw hek!" },

  // KRUISINGEN
  { setup: "Wat krijg je als je een slang kruist met een egel?", punchline: "Prikkeldraad!" },
  { setup: "Wat krijg je als je een egel kruist met een giraf?", punchline: "Een tandenborstel van vijf meter!" },
  { setup: "Wat krijg je als je een schaap kruist met een kangoeroe?", punchline: "Een wollen trui met een grote zak!" },
  { setup: "Wat krijg je als je een papegaai kruist met een duizendpoot?", punchline: "Een walkietalkie!" },

  // WELKE...?
  { setup: "Welke hond hoef je nooit uit te laten?", punchline: "Een zeehond!" },
  { setup: "Welk paard eet nooit hooi?", punchline: "Een zeepaardje!" },
  { setup: "Welke ezel lust geen wortels?", punchline: "Een schildersezel!" },
  { setup: "Welke slang bijt nooit?", punchline: "Een tuinslang!" },
  { setup: "Welke haan kraait nooit?", punchline: "Een weerhaan!" },
  { setup: "Welke muis is niet bang voor de kat?", punchline: "Een computermuis!" },
  { setup: "Op welke stoel kun je beter niet gaan zitten?", punchline: "Op een paddenstoel!" },
  { setup: "Welke bril zet je nooit op je neus?", punchline: "Een wc-bril!" },
  { setup: "Welk vlees heeft zelfs een vegetariër in zijn mond?", punchline: "Tandvlees!" },
  { setup: "Welke schoenen trek je nooit aan je voeten?", punchline: "Handschoenen!" },
  { setup: "Welke hoed past op niemands hoofd?", punchline: "Een vingerhoed!" },
  { setup: "In welke bus kun je niet meerijden?", punchline: "In een brievenbus!" },
  { setup: "Uit welke kraan komt nooit water?", punchline: "Uit een hijskraan!" },
  { setup: "Met welke bal kun je niet voetballen?", punchline: "Met een gehaktbal!" },
  { setup: "Welke noten kun je niet eten?", punchline: "Muzieknoten!" },
  { setup: "Welke sleutel past in geen enkel slot?", punchline: "Een muzieksleutel!" },
  { setup: "Welke appel groeit niet aan een boom?", punchline: "Een aardappel!" },
  { setup: "Welk ei kijkt de hele dag naar zichzelf?", punchline: "Een spiegelei!" },
  { setup: "Welke man is bang voor de lente?", punchline: "Een sneeuwman!" },
  { setup: "Welke letter kun je drinken?", punchline: "De T!" },
  { setup: "Wat is de lievelingsletter van een piraat?", punchline: "De C!" },
  { setup: "In welke stad wonen de meeste apen?", punchline: "In Apeldoorn!" },
  { setup: "In welke plaats wonen de meeste katten?", punchline: "In Katwijk!" },

  // HET IS...
  { setup: "Het is groen en het glijdt van een berg. Wat is het?", punchline: "Een skiwi!" },
  { setup: "Het is wit en het ontploft. Wat is het?", punchline: "Een boemkool!" },
  { setup: "Het is blauw en het weegt bijna niks. Wat is het?", punchline: "Lichtblauw!" },
  { setup: "Het is rood en heel slecht voor je tanden. Wat is het?", punchline: "Een baksteen!" },
  { setup: "Het is geel en het kan niet zwemmen. Wat is het?", punchline: "Een graafmachine!" },
  { setup: "Het is groen en als het uit een boom valt, moet je hard wegrennen. Wat is het?", punchline: "Een biljarttafel!" },

  // SCHOOL EN JANTJE
  { setup: "\"Jantje, noem eens vijf dieren die in Afrika wonen\", zegt de juf.", punchline: "\"Een leeuw en vier olifanten!\"" },
  { setup: "\"Jantje, ik heb zes appels in mijn ene hand en zeven in mijn andere. Wat heb ik dan?\" vraagt de juf.", punchline: "\"Heel grote handen, juf!\"" },
  { setup: "\"Juf, kun je straf krijgen voor iets wat je niet hebt gedaan?\" vraagt Jantje. \"Nee, natuurlijk niet\", zegt de juf.", punchline: "\"Gelukkig, want ik heb mijn huiswerk niet gedaan!\"" },
  { setup: "\"Jantje, waarom ben je zo laat?\" vraagt de meester.", punchline: "\"Er stond een bord op straat: School, langzaam rijden!\"" },
  { setup: "\"Jantje, wat is de toekomende tijd van 'ik gaap'?\" vraagt de meester.", punchline: "\"Ik slaap!\"" },
  { setup: "Waarom neemt Jantje een ladder mee naar school?", punchline: "Hij wil naar de hogeschool!" },
  { setup: "Waarom neemt Jantje een liniaal mee naar bed?", punchline: "Hij wil weten hoe lang hij slaapt!" },
  { setup: "Waarom gooit Jantje de klok uit het raam?", punchline: "Hij wil de tijd zien vliegen!" },
  { setup: "Jantje komt bij de slager. \"Hebt u kikkerbillen?\" vraagt hij. \"Jazeker!\" zegt de slager.", punchline: "\"Spring dan eens over de toonbank!\"" },
  { setup: "Waarom mocht de boom niet meer naar school?", punchline: "Hij was geschorst!" },
  { setup: "Wat is het leukste vak van school?", punchline: "Vakantie!" },

  // BIJ DE DOKTER EN IN HET RESTAURANT
  { setup: "\"Dokter, niemand luistert naar mij!\" Wat zegt de dokter?", punchline: "\"De volgende!\"" },
  { setup: "\"Dokter, ik vergeet de laatste tijd alles!\" \"Sinds wanneer hebt u dat?\"", punchline: "\"Sinds wanneer heb ik wat?\"" },
  { setup: "\"Dokter, als ik thee drink, krijg ik pijn in mijn oog!\" Wat zegt de dokter?", punchline: "\"Haal dan eerst het lepeltje uit uw kopje!\"" },
  { setup: "\"Dokter, ik zie de hele dag stippen!\" \"Hebt u al een oogarts gezien?\"", punchline: "\"Nee, alleen maar stippen!\"" },
  { setup: "\"Ober, wat doet die vlieg in mijn soep?\"", punchline: "\"Zo te zien de schoolslag, meneer!\"" },

  // BEROEPEN
  { setup: "Waarom is de slager altijd als eerste thuis?", punchline: "Hij snijdt een stukje af!" },
  { setup: "Waarom kent een elektricien zoveel mensen?", punchline: "Hij heeft overal contacten!" },
  { setup: "Waarom werd de timmerman ontslagen?", punchline: "Hij sloeg steeds de plank mis!" },
  { setup: "Waarom stopte de bakker met zijn winkel?", punchline: "Hij kon er geen droog brood mee verdienen!" },
  { setup: "Wat zegt een boer die zijn trekker kwijt is?", punchline: "\"Waar is mijn trekker?\"" },
  { setup: "Wat doet een politieagent onder de dekens?", punchline: "Hij is undercover!" },

  // SPOKEN, VAMPIERS EN SPROOKJES
  { setup: "Wat eet een spook het liefst?", punchline: "Spooketti!" },
  { setup: "Hoe noem je een babyvampier?", punchline: "Een zuigeling!" },
  { setup: "Waarom mag Assepoester niet meedoen met voetbal?", punchline: "Ze rent altijd weg van het bal!" },

  // DINGEN DIE PRATEN
  { setup: "Wat zegt de ene kaars tegen de andere?", punchline: "\"Zullen we vanavond samen uitgaan?\"" },
  { setup: "Wat zegt de ene muur tegen de andere?", punchline: "\"Ik zie je bij de hoek!\"" },
  { setup: "Wat zegt een 0 tegen een 8?", punchline: "\"Mooie riem heb jij om!\"" },
  { setup: "Waarom heeft de computer het zo koud?", punchline: "Windows staat open!" },
  { setup: "Wat eet een computer het liefst?", punchline: "Chips!" },
  { setup: "Hoe noem je een boemerang die niet terugkomt?", punchline: "Een stok!" },

  // HET TOPPUNT VAN...
  { setup: "Wat is het toppunt van kracht?", punchline: "Een straat inslaan!" },
  { setup: "Wat is het toppunt van snelheid?", punchline: "Zo hard om een boom rennen dat je jezelf op je rug kunt tikken!" },
  { setup: "Ken je de mop van de twee mannen die naar Parijs gingen?", punchline: "Ze gingen niet!" },
  { setup: "Ken je de mop van de wc?", punchline: "Die kan ik nu niet vertellen, hij is bezet!" },

  // RAADSELS
  { setup: "Welk woord wordt korter als je er twee letters bij zet?", punchline: "Kort!" },
  { setup: "Welk woord schrijft iedereen verkeerd?", punchline: "Verkeerd!" },
  { setup: "Hoe schrijf je 'droog gras' met vier letters?", punchline: "Hooi!" },
  { setup: "Wat zit er precies in het midden van water?", punchline: "De letter T!" },
  { setup: "Het zit één keer in een minuut, twee keer in een moment en nooit in een uur. Wat is het?", punchline: "De letter M!" },
  { setup: "Hoeveel maanden hebben 28 dagen?", punchline: "Allemaal!" },
  { setup: "Iemand valt van een ladder met twintig sporten, maar heeft helemaal geen pijn. Hoe kan dat?", punchline: "Hij viel van de onderste sport!" },
  { setup: "Hoeveel zand zit er in een kuil van één meter diep?", punchline: "Niks, anders was het geen kuil!" },
  { setup: "Wat gaat altijd omhoog en nooit meer omlaag?", punchline: "Je leeftijd!" },
  { setup: "Het is van jou, maar anderen gebruiken het veel vaker dan jij. Wat is het?", punchline: "Je naam!" },
  { setup: "Wat wordt natter, hoe meer het droogt?", punchline: "Een handdoek!" },
  { setup: "Wat wordt groter als je er iets van weghaalt?", punchline: "Een gat!" },
  { setup: "Wat heeft tanden, maar kan niet bijten?", punchline: "Een kam!" },
];

export default jokes;
