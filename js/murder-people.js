/* People, stories and dialogue, both languages side by side: "English~Czech".
   {K} killer, {V} victim, {M} whoever is speaking, {O} somebody they talk about; {k:his|her} picks by that person's gender (man|woman),
   and {p:..|..} takes the second form only when speaker and victim are both women (Czech plurals).
   Czech names never change their form, so they are only ever used as the subject.
   Nothing here may say where anyone stood or who they were with: that is what the statements are for.
   Changing how long a list is changes which case a code opens. After a release, freeze the old lengths the way D.V1 does. */
(function (root) {
  const SM = (root.SM = root.SM || {}), D = SM.murderData, C = SM.murderCs;
  const rows = (s) => s.trim().split("\n").map((x) => x.trim().split("~"));
  const KEYS = ["MOTIVES", "TELLS", "EXITS", "TITLES", "TITLE_ADJ", "TITLE_NOUN", "TIMES"];

  /* how long the lists were in version 1, so that old codes still open the same case */
  D.V1 = { themes: 20, f: D.NAMES.f.length, m: D.NAMES.m.length, last: D.NAMES.last.length, places: D.NAMES.places.length };
  for (const k of KEYS) D.V1[k] = D[k].length;

  const names = (k, s) => { for (const x of s.trim().split(/\s+/)) if (!D.NAMES[k].includes(x)) D.NAMES[k].push(x); };
  names("f", `Adéla Alma Anouk Astrid Aurora Barbora Bella Birgit Blanka Brigitte Cecilia Celeste Chiara Chloe Clara Cleo Dagmar Daniela Diana Dolores Dora Edna Eliška Eloise Emilia Erika Eva Evelyn Fatima Faye Fern Flora Frances Frida Gabriela Georgia Gilda Gina Gloria Grace Gwen Hannah Harriet Heather Hedvika Helena Hilda Holly Ida Ilona Ingrid Irena Isla Ivana Ivy Jana Jasmine Jitka Joan Jolana Judita Julie June Karin Karolína Kateřina Klára Kristýna Lada Lara Laura Lenka Lola Lotte Lucie Lydia Magda Mara Margot Markéta Marlene Marta Matilda Mei Mila Milena Miriam Monika Nancy Naomi Natálie Nela Nicole Nina Nora Nova Olga Opal Ophelia Otylie Patricie Paula Pavlína Penelope Petra Pippa Poppy Queenie Radka Raquel Rebecca Regina Renata Rita Roxana Sabina Sadie Sandra Sasha Sienna Silvie Simona Stella Sunniva Svetlana Sylvia Tabitha Talia Tatiana Tereza Tilda Tina Tove Trudy Ulla Una Valeria Vanda Vendula Vera Veronika Victoria Viola Vivian Wendy Wilma Winifred Xandra Yolanda Yvette Yvonne Zara Zaneta Zita Zoe Zora Zuzana`);
  names("m", `Abel Adam Albert Aldo Alfred Alois Amir Anatole Andrei Anton Archie Arnold Arthur August Barnaby Bartoloměj Ben Bernard Bertram Bohdan Boris Boyd Callum Cassius Cecil Charles Clarence Clark Claude Conrad Cyril Damian Daniel Dario David Declan Dexter Dimitri Dominik Dorian Duncan Eduard Elias Elliot Emanuel Enzo Erik Ernest Evander Fabian Ferdinand Fergus Filip Frank Franz Frederick Gabriel Gaston George Gilbert Gregor Günther Hank Harold Harvey Hector Henry Herbert Horace Howard Ignác Isaac Ismael Ivo Jack Jakub Jan Jaromír Jerome Jiří Josef Julian Kamil Karel Kasper Kenji Kilian Kryštof Kurt Laszlo Leon Leonard Lev Lionel Lorenzo Louis Ludvík Lukáš Malcolm Marcel Marek Marius Matěj Max Maxim Michal Miles Miroslav Morris Nathan Nelson Nestor Nicholas Norbert Norman Oliver Olaf Oldřich Orlando Oswald Otto Owen Patrik Pavel Pedro Petr Philip Pierre Quinn Radek Ralph Raymond Remy Richard Robin Roland Roman Rostislav Rudolf Rupert Salvador Samuel Sergei Simon Stanley Stefan Sven Tadeáš Terence Thaddeus Thomas Timur Tomáš Tristan Tycho Uriah Uwe Valentin Vasil Viktor Vincent Vladimir Vojtěch Vilém Waldo Warren Wesley William Winston Wolfgang Xaver Yann Yuri Zachary Zdeněk Zeno`);
  names("last", `Abbott Achterberg Adler Almeida Amsel Anand Appleby Arkwright Bachman Baptiste Barlow Beaumont Bergström Blanchard Bloom Bonetti Bramwell Brandt Brightwell Calloway Carmichael Castro Cavendish Cho Clifton Cordero Cromwell Dankworth Darling Delacroix Devereux Diallo Duarte Eberhardt Eklund Emerson Esposito Falk Farouk Fenwick Ferreira Finch Flint Fontaine Frost Garza Gershwin Goldberg Grey Grimm Haddad Hájků Halloran Hansen Hartmann Hemlock Herrera Hollis Horn Iglesias Ingram Jansen Janků Jensen Kaminski Kane Keller Khan Kimura Klein Krejčí Kruger Lafayette Lambert Laurent Leclerc Lind Lombardi Lund MacLeod Mancini Martinů Mbeki Mendoza Mercer Mireaux Moon Morgenstern Murakami Nakamura Nash Navarro Nguyen Nielsen Oakley Obi Oduya Olsen Orlov Pacheco Park Pascal Patel Penhaligon Petrů Pickering Popov Quigley Ramos Rasmussen Reyes Rhodes Romano Rook Rousseau Salazar Santos Savage Schneider Schwarz Shah Silva Singh Sokolov Sorensen Steele Stone Strand Suzuki Swan Takahashi Tanaka Teller Thistlewood Torres Trapp Ungar Urban Van der Berg Vargas Vega Vidal Vogel Voss Wagner Ward Weiss Westwood Wilde Winter Wolfe Wong Woodhouse York Young Zapata Ziegler Zimmermann`.replace("Van der Berg", "Vandenberg"));
  names("places", `Alderbrook Amberley Aurelia Bellamy Briarwood Calypso Cinderford Copperfield Crowmarsh Dovecote Driftwood Ebony Elysium Emberton Fairwater Falcon Fernsby Frostholm Gallows Goldcrest Greywick Halcyon Harrow Hawkmoth Hazelmere Honeywell Ivory Jackdaw Kingfisher Lantern Lavender Lockwood Lunaria Magpie Meridian Merlin Mistral Mulberry Nettle Nightjar Oakhurst Obsidian Osprey Paragon Peacock Pomona Primrose Raven Redcliff Rosewood Saffron Sapphire Scarlet Seraphine Shadowbrook Solitaire Sorrel Sparrow Tamarind Tempest Thistle Topaz Umberfield Valerian Velvet Vermilion Violet Willow Windermoor Wisteria Wren`);

  const more = (k, s) => { for (const [en, cs] of rows(s)) { D[k] = D[k] || []; C[k] = C[k] || []; D[k].push(en); C[k].push(cs); } };

  /* ---------- roles, weapons and victims that fit anywhere ---------- */
  more("JOBS", `
    tax accountant~daňový poradce|daňová poradkyně
    piano tuner~ladič pian|ladička pian
    crossword champion~mistr křížovek|mistryně křížovek
    private detective~soukromý detektiv|soukromá detektivka
    retired teacher~učitel v důchodu|učitelka v důchodu
    insurance broker~pojišťovací agent|pojišťovací agentka
    tarot reader~vykladač karet|vykladačka karet
    dog trainer~cvičitel psů|cvičitelka psů
    locksmith~zámečník|zámečnice
    marriage counsellor~manželský poradce|manželská poradkyně
    taxi driver~taxikář|taxikářka
    tattoo artist~tatér|tatérka
    travelling salesperson~obchodní cestující
    amateur astronomer~hvězdář amatér|hvězdářka amatérka
    sleepwalker~náměsíčník|náměsíčnice
    bankrupt baron~zkrachovalý baron|zkrachovalá baronka
    podcast host~moderátor podcastu|moderátorka podcastu
    hypnotist~hypnotizér|hypnotizérka
    tea importer~dovozce čaje|dovozkyně čaje
    chess grandmaster~šachový velmistr|šachová velmistryně
    lottery winner~výherce loterie|výherkyně loterie
    plumber~instalatér|instalatérka
    amateur taxidermist~preparátor amatér|preparátorka amatérka
    mathematician~matematik|matematička
    wedding crasher~nezvaný svatebčan|nezvaná svatebčanka
    violin maker~houslař|houslařka
    pickpocket, retired~kapsář ve výslužbě|kapsářka ve výslužbě
    language tutor~učitel jazyků|učitelka jazyků
    tightlipped notary~mlčenlivý notář|mlčenlivá notářka
    bus driver~řidič autobusu|řidička autobusu
    puppy breeder~chovatel štěňat|chovatelka štěňat
    ventriloquist~břichomluvec|břichomluvkyně
    bookshop owner~knihkupec|knihkupkyně
    marathon runner~maratonec|maratonkyně
    conspiracy theorist~konspirátor|konspirátorka
    nanny~hlídač dětí|chůva
    beauty-contest winner~vítěz soutěže krásy|vítězka soutěže krásy
    umbrella repairer~opravář deštníků|opravářka deštníků
    sudoku author~autor sudoku|autorka sudoku
    amateur poet~básník amatér|básnířka amatérka
    ghostwriter~nájemný pisatel|nájemná pisatelka
    furniture restorer~restaurátor nábytku|restaurátorka nábytku
    spice merchant~obchodník s kořením|obchodnice s kořením
    perfume tester~zkoušeč parfémů|zkoušečka parfémů
    unlucky inventor~smolařský vynálezce|smolařská vynálezkyně
    retired spy~špion v důchodu|špionka v důchodu
    stamp dealer~obchodník se známkami|obchodnice se známkami
    opera fanatic~operní nadšenec|operní nadšenkyně`);
  more("WEAPONS", `
    a letter opener~nůž na dopisy
    a cast-iron doorstop~litinová zarážka do dveří
    a poisoned cup of tea~šálek otráveného čaje
    a marble bookend~mramorová zarážka na knihy
    a silk cord~hedvábná šňůra
    a snow globe~skleněné těžítko se sněhem
    a pair of knitting needles~pletací jehlice
    an antique pistol~starožitná pistole
    a brass telescope~mosazný dalekohled
    a poisoned chocolate~otrávený bonbon
    a walking stick with a hidden blade~hůl s ukrytou čepelí
    a heavy ashtray~těžký popelník
    a hatpin~jehlice do klobouku
    a wrench~klíč na matky
    a jar of the wrong pills~lahvička nesprávných prášků
    a bronze owl~bronzová sova
    a champagne bottle, unopened~neotevřená láhev šampaňského
    a pair of garden shears~zahradnické nůžky
    a swapped insulin pen~vyměněné inzulinové pero
    a length of piano wire~struna z piana
    an encyclopedia, volume M to P~encyklopedie, svazek M až P
    a rusty anchor hook~rezavý hák
    a doctored thermos~upravená termoska
    a croquet mallet~kroketová palička
    a stone garden frog~kamenná žába ze zahrady
    a sharpened umbrella~nabroušený deštník
    a poisoned stamp~otrávená poštovní známka
    a pocket watch on a long chain~kapesní hodinky na dlouhém řetízku`);
  more("VICTIMS", `
    a retired judge with a long memory~soudce ve výslužbě s dlouhou pamětí|soudkyně ve výslužbě s dlouhou pamětí
    a blackmailer with a tidy filing system~vyděrač s vzorně vedeným archivem|vyděračka s vzorně vedeným archivem
    a property tycoon~realitní magnát|realitní magnátka
    a bestselling novelist~autor bestsellerů|autorka bestsellerů
    a private banker~soukromý bankéř|soukromá bankéřka
    a collector of rare debts~sběratel cizích dluhů|sběratelka cizích dluhů
    a politician on the rise~politik na vzestupu|politička na vzestupu
    a beloved television doctor~oblíbený televizní lékař|oblíbená televizní lékařka
    a lottery millionaire~milionář z loterie|milionářka z loterie
    a feared divorce lawyer~obávaný rozvodový právník|obávaná rozvodová právnička
    a society matchmaker~společenský dohazovač|společenská dohazovačka
    a famous mind reader~slavný čtenář myšlenek|slavná čtenářka myšlenek
    an heir who came back from the dead~dědic, který byl prohlášen za mrtvého|dědička, která byla prohlášena za mrtvou
    a gossip columnist~společenský klevetník|společenská klevetnice
    a self-made millionaire~milionář, který začínal od nuly|milionářka, která začínala od nuly
    a chess rival of half the room~šachový soupeř poloviny přítomných|šachová soupeřka poloviny přítomných
    a private detective who knew too much~soukromý detektiv, který věděl příliš|soukromá detektivka, která věděla příliš
    a charity patron with two passports~dobrodinec se dvěma pasy|dobrodinka se dvěma pasy
    a retired spy~špion ve výslužbě|špionka ve výslužbě
    a guest nobody admits inviting~host, k jehož pozvání se nikdo nehlásí`);

  /* ---------- the crime ---------- */
  more("MOTIVES", `
    {V} had bought up {K}'s debts one by one and was about to collect them all.~{V} po jednom {v:skoupil|skoupila} cizí dluhy a {v:chtěl|chtěla} je vybrat najednou. Všechny {k:nadělal|nadělala} {K}.
    {K} had confessed to {V} years ago. Tonight {V} threatened to repeat it out loud.~{K} se kdysi {k:přiznal|přiznala} k něčemu hroznému. {V} to {v:chtěl|chtěla} dnes říct nahlas.
    {V} had won the house in a card game. {K} had grown up in it.~{V} {v:vyhrál|vyhrála} v kartách dům. {K} v něm {k:vyrostl|vyrostla}.
    {K} had been paid to scare {V}. Nobody had explained where scaring ends.~{K} {k:dostal|dostala} zaplaceno za to, že oběť vyděsí. Nikdo {k:mu|jí} neřekl, kde děšení končí.
    {V} kept a diary. {K} was on nearly every page.~{V} si {v:vedl|vedla} deník. Skoro na každé stránce v něm byl{k:|a} {K}.
    {K} needed one signature. {V} would not lift the pen.~{K} {k:potřeboval|potřebovala} jediný podpis. {V} {v:odmítal|odmítala} vzít pero do ruky.
    {V} had voted against {K}, publicly, by raising a hand and smiling.~{V} při hlasování {v:zvedl|zvedla} ruku proti a ještě se {v:usmíval|usmívala}. {K} kvůli tomu {k:přišel|přišla} o všechno.
    {V} had switched the test results. {K} had spent ten years grieving over a mistake.~{V} kdysi {v:zaměnil|zaměnila} výsledky vyšetření. {K} kvůli té chybě {k:truchlil|truchlila} deset let.
    {K} had a double life, and {V} had just been introduced to the other half.~{K} {k:vedl|vedla} dvojí život a {V} se právě {v:seznámil|seznámila} s tou druhou polovinou.
    {V} had found the painting's real owner. {K} had already spent the money.~{V} {v:našel|našla} skutečného majitele obrazu. {K} už ty peníze {k:utratil|utratila}.
    {V} meant to tear down the old theatre. {K} had buried something under the stage.~{V} {v:chtěl|chtěla} zbourat staré divadlo. {K} tam {k:měl|měla} pod jevištěm něco zakopaného.
    {K} had been cut out of the photograph, then out of the story, then out of the profits.~{K} nejdřív {k:zmizel|zmizela} z fotografie, pak z příběhu a nakonec i ze zisku. Nůžky {v:držel|držela} {V}.
    {V} had testified against {K}'s brother. The brother was innocent.~{V} {v:svědčil|svědčila} proti nevinnému člověku. Byl to bratr, kterého {K} {k:miloval|milovala} nejvíc na světě.
    {V} knew the winning ticket had been stolen, and from whom.~{V} {v:věděl|věděla}, že výherní los je kradený. {K} ho {k:měl|měla} v peněžence.
    {K} had written {V} a hundred letters. {V} had them read aloud at parties.~{K} {k:napsal|napsala} sto milostných dopisů. {V} je {v:předčítal|předčítala} hostům na večírcích.
    {V} had promised to retire for eleven years. {K} was next in line, and tired of waiting.~{V} už jedenáct let {v:sliboval|slibovala} odchod do důchodu. {K} {k:byl|byla} další na řadě a {k:přestal|přestala} mít trpělivost.
    {V} had ruined the business with one review.~{V} {v:zničil|zničila} jednou recenzí celý podnik. {K} do něj {k:vložil|vložila} všechny úspory.
    {K} had discovered who was driving the car that night.~{K} {k:zjistil|zjistila}, kdo té noci řídil auto. {v:Byl to|Byla to} {V}.
    {V} had sold the same land twice. The second buyer was {K}.~{V} {v:prodal|prodala} stejný pozemek dvakrát. Druhým kupcem byl{k:|a} {K}.
    {K} had copied one key too many, and {V} had counted.~{K} si {k:nechal|nechala} vyrobit o jeden klíč víc. {V} je {v:spočítal|spočítala}.
    {V} had recognised {K} from an old wanted poster.~{V} {v:poznal|poznala} obličej ze starého zatykače. Na zatykači byl{k:|a} {K}.
    {K} had promised a dying friend to settle the score.~{K} {k:slíbil|slíbila} umírajícímu příteli, že vyrovná účty. Na účtu {v:stál|stála} {V}.
    {V} had hidden a letter that would have changed {K}'s whole life. It was nineteen years late.~{V} devatenáct let {v:tajil|tajila} dopis, který by změnil jeden celý život. Adresát: {K}.
    {K} and {V} had both been promised the same inheritance.~Jedno dědictví někdo slíbil dvakrát. Jednou ho {k:měl dostat|měla dostat} {K}, podruhé {V}.
    {V} had caught {K} cheating, and named a price that went up every month.~{V} {v:přišel|přišla} na podvod a za mlčení si {v:účtoval|účtovala} každý měsíc víc. {K} už {k:neměl|neměla} z čeho platit.
    {K} had faked an entire career. {V} had asked to see the diploma.~{K} si {k:vymyslel|vymyslela} celou kariéru. {V} {v:chtěl|chtěla} vidět diplom.
    {V} was going to marry into the family. {K} knew what had happened to the last family.~{V} se {v:chystal|chystala} přivdat nebo přiženit do rodiny. {K} {k:věděl|věděla}, jak dopadla ta předchozí.
    {V} had thrown away the only photograph {K} had of {k:his|her} mother.~{V} {v:vyhodil|vyhodila} jedinou fotografii matky, kterou {k:měl|měla} {K}.
    {K} had been following {V} for a year. Tonight {V} finally turned round.~{K} oběť rok {k:sledoval|sledovala}. {V} se dnes poprvé {v:otočil|otočila}.
    The smuggling had gone well until {V} wanted to stop and tell someone about it.~Pašování šlo skvěle, dokud {V} {v:nechtěl|nechtěla} přestat a někomu o tom povědět. {K} {k:chtěl|chtěla} pokračovat.
    {V} owned the patent. {K} owned the idea.~{V} {v:měl|měla} patent. {K} {k:měl|měla} ten nápad.
    {V} had returned {K}'s ring by post, without a note.~{V} {v:vrátil|vrátila} prsten poštou a bez jediného slova. {K} ho {k:daroval|darovala} s vážnými úmysly.
    {K} had sworn an oath to a secret society. {V} was writing a book about it.~{K} {k:přísahal|přísahala} věrnost tajnému spolku. {V} o něm {v:psal|psala} knihu.
    {V} had moved the fence by one metre every spring for thirty years.~{V} třicet let {v:posouval|posouvala} každé jaro plot o metr. {K} {k:byl|byla} na druhé straně.
    {K} wanted to be famous for something. {V} said it would never happen.~{K} {k:chtěl|chtěla} být něčím {k:slavný|slavná}. {V} {v:řekl|řekla}, že se to nikdy nestane.
    {V} knew that the fire at the factory had not been an accident.~{V} {v:věděl|věděla}, že požár v továrně nebyla nehoda. {K} to {k:věděl|věděla} ještě lépe.
    {V} had taught {K} everything, including how to do this.~{V} {v:byl učitelem|byla učitelkou}, od které{v:ho|} se {K} {k:naučil|naučila} všechno. I tohle.
    {K} had bet everything on {V} losing. {V} was about to win.~{K} {k:vsadil|vsadila} všechno na to, že {V} prohraje. A {V} zrovna {v:vyhrával|vyhrávala}.
    {V} had sworn the necklace was fake. {K} found out too late that it wasn't.~{V} {v:přísahal|přísahala}, že náhrdelník je falešný. {K} ho lacino {k:prodal|prodala}. Falešný nebyl.
    {V} had borrowed a cello in 1998 and denied it ever since.~{V} si v roce 1998 {v:půjčil|půjčila} violoncello a od té doby to {v:popíral|popírala}. {K} {k:nezapomněl|nezapomněla}.
    {K} had been the anonymous benefactor for years. {V} had never said thank you, and then asked for more.~{K} léta tajně {k:platil|platila} cizí účty. {V} nikdy {v:nepoděkoval|nepoděkovala} a ještě si {v:řekl|řekla} o víc.
    {V} had a recording. {K} had heard the first ten seconds, and that was enough.~{V} {v:měl|měla} nahrávku. {K} {k:slyšel|slyšela} prvních deset vteřin a to stačilo.
    {V} had been pretending to be ill, and {K} had given up everything to help.~{V} jen {v:předstíral|předstírala} nemoc. {K} se kvůli tomu {k:vzdal|vzdala} všeho.
    {K} was the last member of a family {V} had cheated out of its name.~{V} kdysi {v:připravil|připravila} jednu rodinu o jméno i o majetek. {K} z ní {k:zbyl|zbyla} jako poslední.`);
  more("TELLS", `
    A receipt for the weapon was folded inside {K}'s wallet, neatly, for tax purposes.~{K} {k:měl|měla} v peněžence úhledně složenou účtenku za vražednou zbraň. Kvůli daním.
    {K} had two different accounts of the same five minutes, and mixed them up.~{K} {k:měl|měla} pro stejných pět minut dvě verze a obě si {k:popletl|popletla}.
    A single thread from {K}'s sleeve was caught on {V}'s bracelet.~Na náramku oběti uvízla jediná nitka. Přesně taková chyběla na rukávu, který {k:měl|měla} {K}.
    {K} turned pale at the word “fingerprints” and asked for gloves.~{K} při slově „otisky“ {k:zbledl|zbledla} a {k:požádal|požádala} o rukavice.
    A muddy footprint matched {K}'s left shoe, including the chewing gum.~Zablácená stopa seděla na levou botu, kterou {k:měl|měla} {K}. I se žvýkačkou.
    {K} had already packed.~{K} už {k:měl|měla} sbaleno.
    {K} laughed at the wrong moment, and only once.~{K} se {k:zasmál|zasmála} v nevhodnou chvíli. Stačilo to jednou.
    The dog refused to go near {K}.~Pes odmítal jít tam, kde {k:stál|stála} {K}.
    {K}'s coffee was still full. {k:He|She} had been holding it for two hours.~{K} dvě hodiny {k:držel|držela} v ruce plný šálek kávy a ani jednou se {k:nenapil|nenapila}.
    {K} described the victim's last expression a little too well.~{K} až moc přesně {k:popsal|popsala} poslední výraz oběti.
    The missing page of the guest book was in {K}'s pocket.~Chybějící stránku z knihy hostů {k:měl|měla} v kapse {K}.
    {K} signed the statement with the wrong name, crossed it out and smiled.~{K} {k:podepsal|podepsala} výpověď cizím jménem, {k:přeškrtl|přeškrtla} ho a {k:usmál|usmála} se.
    {V} had saved one last message. It was addressed to {K}.~{V} {v:stihl|stihla} napsat poslední vzkaz. Adresát: {K}.
    {K} knew that the window had been open. Nobody else had noticed.~{K} {k:věděl|věděla}, že bylo otevřené okno. Nikdo jiný si toho nevšiml.
    A smear of {K}'s lip balm was on the wrong glass.~Na nesprávné sklenici byl balzám na rty. Takový tu {k:používal|používala} jen {K}.
    {K} asked for a lawyer before anyone had asked a question.~{K} {k:chtěl|chtěla} právníka dřív, než se kdokoli na cokoli zeptal.
    {K}'s umbrella was wet, and it hadn't rained in a week.~{K} {k:měl|měla} mokrý deštník. A týden nepršelo.
    {K} was humming the tune from the music box that only {V} owned.~{K} si {k:pobrukoval|pobrukovala} melodii z hrací skříňky, kterou {v:vlastnil|vlastnila} jen {V}.
    The cleaning bill had been paid in advance. The name on it was {K}.~Účet za čištění byl zaplacený předem. Jméno na účtu: {K}.
    {K} had scratches on {k:his|her} wrist and a story about a cat. Nobody here owns a cat.~{K} {k:měl|měla} škrábance na zápěstí a historku o kočce. Nikdo tu kočku nemá.
    A theatre ticket gave {K} an alibi for last Tuesday, which nobody had asked about.~{K} {k:vytáhl|vytáhla} lístek do divadla jako alibi na minulé úterý. Na úterý se nikdo neptal.
    {K} put {k:his|her} hand up when asked who was innocent, but slowly.~Na otázku, kdo je nevinný, {k:zvedl|zvedla} {K} ruku. Ale pomalu.
    The wax on the candle and the wax on {K}'s cuff were the same rare green.~Vosk na svíčce a vosk na manžetě měly stejnou vzácnou zelenou barvu. Tu manžetu {k:měl|měla} {K}.
    {K} had rehearsed the phone call. The notes were still in {k:his|her} hand.~{K} si telefonát předem {k:nacvičil|nacvičila}. Poznámky {k:držel|držela} pořád v ruce.
    {K}'s pen was missing its cap. The cap was under {V}.~Peru, které {k:nosil|nosila} {K}, chybělo víčko. Leželo pod tělem.
    {K} kept checking the one drawer nobody had opened yet.~{K} se pořád {k:díval|dívala} na jedinou zásuvku, kterou ještě nikdo neotevřel.
    A child's drawing on the wall showed everything, including {K}'s hat rack of a posture.~Všechno prozradila dětská kresba na zdi. Nejlíp se povedl{k:|a} {K}.
    {K} had thanked everyone for coming to the funeral. It hadn't been arranged yet.~{K} všem {k:poděkoval|poděkovala}, že přijdou na pohřeb. Žádný ještě nikdo nenaplánoval.`);
  more("EXITS", `
    “Do I get to keep the hat?” asked {K}.~„A klobouk si můžu nechat?“ {k:zeptal|zeptala} se {K}.
    {K} held out both hands for the cuffs and complimented the detective's shoes.~{K} {k:natáhl|natáhla} ruce k poutům a {k:pochválil|pochválila} detektivovi boty.
    “Ask me again in ten years,” said {K}. “I might even be sorry.”~„Zeptejte se mě za deset let,“ {k:řekl|řekla} {K}. „Třeba mě to bude mrzet.“
    {K} wept, checked whether anyone was watching, and stopped.~{K} se {k:rozplakal|rozplakala}, {k:zkontroloval|zkontrolovala}, jestli se někdo dívá, a {k:přestal|přestala}.
    “It took you long enough,” yawned {K}.~„To vám to trvalo,“ {k:zívl|zívla} {K}.
    {K} asked for one phone call and used it to cancel the milk.~{K} {k:chtěl|chtěla} jediný telefonát a {k:odhlásil|odhlásila} si jím noviny.
    “I should have gone to bed early,” said {K}. Nobody disagreed.~„Měl{k:|a} jsem jít dřív spát,“ {k:řekl|řekla} {K}. Nikdo neprotestoval.
    {K} confessed in rhyme. It wasn't good, but it was thorough.~{K} se {k:přiznal|přiznala} ve verších. Nebyly dobré, zato důkladné.
    “Everyone wanted to. I just had a free evening,” shrugged {K}.~„Chtěli to všichni. Já {k:měl|měla} jen volný večer,“ {k:pokrčil|pokrčila} rameny {K}.
    {K} finished the crossword first. The last word was “guilty”.~{K} si nejdřív {k:doluštil|doluštila} křížovku. Poslední slovo bylo „vina“.
    “Tell my plants I love them,” whispered {K}.~„Vyřiďte mým kytkám, že je mám {k:rád|ráda},“ {k:zašeptal|zašeptala} {K}.
    {K} offered a bribe. It was mostly coins.~{K} {k:zkusil|zkusila} úplatek. Většinou v drobných.
    “At least I was never boring,” said {K}, and went quietly.~„Aspoň jsem nikdy {k:nebyl nudný|nebyla nudná},“ {k:řekl|řekla} {K} a {k:odešel|odešla} bez odporu.
    {K} fainted. It would have been more convincing without the cushion.~{K} {k:omdlel|omdlela}. S připraveným polštářem to nebylo moc přesvědčivé.
    “I want it noted that I was polite throughout,” said {K}.~„Zapište si, že jsem {k:byl|byla} celou dobu {k:slušný|slušná},“ {k:řekl|řekla} {K}.
    {K} applauded slowly, then remembered the handcuffs.~{K} pomalu {k:zatleskal|zatleskala}, dokud {k:mu|jí} to nepřekazila pouta.
    “{V} would have done the same,” muttered {K}.~„{V} by {v:udělal|udělala} totéž,“ {k:zamumlal|zamumlala} {K}.
    {K} blamed the moon, the wine and the detective, in that order.~{K} to {k:sváděl|sváděla} na měsíc, na víno a na detektiva. V tomhle pořadí.
    “Can we say it was love?” asked {K}. “It sounds better.”~„Můžeme říct, že to bylo z lásky?“ {k:zeptal|zeptala} se {K}. „Zní to líp.“
    {K} asked whether the cell had a view.~{K} se {k:zeptal|zeptala}, jestli je z cely hezký výhled.
    “I practised that speech for weeks, and now I've forgotten it,” sighed {K}.~„Týdny jsem si {k:nacvičoval|nacvičovala} proslov a teď si ho nepamatuju,“ {k:povzdechl|povzdechla} si {K}.
    {K} stared at the floor and finally said {V}'s name.~{K} se dlouho {k:díval|dívala} do země. Nakonec {k:řekl|řekla} jediné jméno: {V}.
    {K} left a very good tip on the way out.~{K} cestou ven {k:nechal|nechala} moc pěkné spropitné.
    “There was a much better plan B,” said {K}.~„Plán B byl mnohem lepší,“ {k:řekl|řekla} {K}.`);
  more("TITLES", `
    What Happened at {P}~{P}: co se tu stalo
    {P} After Dark~{P} po setmění
    The {A} {N} of {P}~{P}: {a} {N}
    One Guest Too Many at {P}~{P}: o jednoho hosta víc
    No Way Out of {P}~{P}: odsud není úniku
    A {N} for Two~{N} pro dva
    Everyone Lies at {P}, Except Tonight~{P}: noc, kdy nikdo nelhal
    The Secret of {P}~Tajemství: {P}
    Blood and {N}~{N} a krev
    The {A} Hour at {P}~{P}: hodina pravdy`);
  more("TITLE_ADJ", `
    Poisoned~Otrávený|Otrávená|Otrávené|Otrávené
    Frozen~Zmrzlý|Zmrzlá|Zmrzlé|Zmrzlé
    Golden~Zlatý|Zlatá|Zlaté|Zlaté
    Hidden~Skrytý|Skrytá|Skryté|Skryté
    Scarlet~Šarlatový|Šarlatová|Šarlatové|Šarlatové
    Suspicious~Podezřelý|Podezřelá|Podezřelé|Podezřelé
    Innocent~Nevinný|Nevinná|Nevinné|Nevinné
    Stolen~Ukradený|Ukradená|Ukradené|Ukradené
    Sleepless~Bezesný|Bezesná|Bezesné|Bezesné
    Unexpected~Nečekaný|Nečekaná|Nečekané|Nečekané
    Burning~Hořící|Hořící|Hořící|Hořící
    Forbidden~Zakázaný|Zakázaná|Zakázané|Zakázané
    Glass~Skleněný|Skleněná|Skleněné|Skleněné
    Bitter~Hořký|Hořká|Hořké|Hořké
    Seventh~Sedmý|Sedmá|Sedmé|Sedmé
    Secret~Tajný|Tajná|Tajné|Tajné
    Cursed~Prokletý|Prokletá|Prokleté|Prokleté
    Paper~Papírový|Papírová|Papírové|Papírové
    Blue~Modrý|Modrá|Modré|Modré
    Dangerous~Nebezpečný|Nebezpečná|Nebezpečné|Nebezpečné
    Lonely~Osamělý|Osamělá|Osamělé|Osamělé
    Double~Dvojitý|Dvojitá|Dvojité|Dvojité`);
  more("TITLE_NOUN", `
    Secret~tajemství|2
    Umbrella~deštník|0
    Letter~dopis|0
    Shadow~stín|0
    Mirror~zrcadlo|2
    Dinner~večeře|1
    Portrait~portrét|0
    Farewell~rozloučení|2
    Necklace~náhrdelník|0
    Mask~maska|1
    Debt~dluh|0
    Visitor~návštěva|1
    Key~klíč|0
    Bouquet~kytice|1
    Silence~ticho|2
    Waltz~valčík|0
    Candle~svíčka|1
    Diary~deník|0
    Handshake~podání ruky|2
    Photograph~fotografie|1
    Ticket~lístek|0
    Ring~prsten|0
    Whisper~šepot|0
    Truth~pravda|1`);
  more("TIMES", `
    at ten past seven~deset minut po sedmé
    during a power cut that lasted four minutes~během čtyřminutového výpadku proudu
    between the soup and the main course~mezi polévkou a hlavním chodem
    just as the clocks went back~zrovna když se přetáčely hodiny na zimní čas
    in the longest hour before sunrise~v té nejdelší hodině před úsvitem
    at noon, in full daylight~v pravé poledne, za bílého dne
    while everybody was looking for a missing cat~zatímco všichni hledali ztracenou kočku
    halfway through a toast nobody remembers~uprostřed přípitku, který si nikdo nepamatuje
    at twenty to three~ve dvě hodiny čtyřicet
    during the second verse of “Happy Birthday”~během písničky k narozeninám
    on the last night before everyone was due to leave~poslední noc před společným odjezdem
    a minute after midnight, on a Friday the thirteenth~minutu po půlnoci v pátek třináctého
    right after the group photograph~hned po společném focení
    while the kettle was boiling~zatímco se vařila voda na čaj
    at half past eleven~v půl dvanácté
    in the first silence of the evening~v první tiché chvíli celého večera
    during a storm loud enough to cover anything~za bouřky, která by přehlušila cokoli
    before anybody had finished breakfast~dřív, než kdokoli dojedl snídani
    at teatime~v čase odpoledního čaje
    seconds after the fireworks started~pár vteřin po začátku ohňostroje`);
  more("SCENES", `
    somebody has cut every phone line~někdo přestřihl všechny telefonní kabely
    all the keys were swapped around in the night~v noci někdo zpřeházel všechny klíče
    three people have already asked for the same lawyer~tři lidé už si řekli o stejného právníka
    a typed note was found under every door, and all of them say “I know”~pod každými dveřmi ležel napsaný vzkaz a na všech stojí „Já to vím“
    the guest list has one more name on it than there are guests~na seznamu hostů je o jedno jméno víc, než kolik je hostů
    the nearest police officer is four hours away and the car won't start~nejbližší policista je čtyři hodiny daleko a auto nejde nastartovat
    a safe has been emptied too, and nobody wants to say what was in it~někdo vybral i trezor a nikdo nechce říct, co v něm bylo
    every mirror has been turned to the wall~všechna zrcadla jsou otočená ke zdi
    the security camera filmed forty minutes of ceiling~bezpečnostní kamera natočila čtyřicet minut stropu
    the victim had changed the will that very morning~závěť se změnila teprve dnes ráno
    a bag of cash turned up in the flowerpot~v květináči se našla taška plná peněz
    somebody has been sending threatening letters for a month~někdo už měsíc posílá výhružné dopisy
    the only witness is a parrot, and it wants a biscuit~jediným svědkem je papoušek a ten chce jen sušenku
    everybody's shoes are wet~všichni mají mokré boty
    two of the guests are using false names~dva z hostů se představili falešným jménem
    the clocks all stopped at different times~všechny hodiny se zastavily, každé v jiný čas
    the birthday cake has a slice missing, and so has the evidence bag~z dortu chybí kousek a z důkazů taky
    the press has heard, and the first van is already outside~novináři už to vědí a první dodávka stojí venku
    a priceless necklace vanished in the same minute~ve stejné minutě zmizel i náhrdelník nevyčíslitelné ceny
    nobody will admit to having screamed~nikdo se nechce přiznat, že křičel
    someone tidied up before the detective arrived~někdo stihl uklidit, než dorazil detektiv
    the insurance policy was signed yesterday~pojistná smlouva je podepsaná teprve od včerejška
    everybody is being terribly polite~všichni jsou až podezřele zdvořilí
    the last three detectives on this case resigned~poslední tři detektivové ten případ vzdali
    a second glass was washed, dried and put back in the wrong place~někdo umyl druhou skleničku, utřel ji a vrátil na špatné místo
    the generator is failing and there are only two candles left~generátor dosluhuje a zbývají poslední dvě svíčky`);
  more("FOUND", `
    A dropped tray raised the alarm.~Poplach spustil upuštěný tác.
    The soup was still warm. The victim wasn't.~Polévka byla ještě teplá. Oběť ne.
    At first everybody thought it was a joke.~Nejdřív si všichni mysleli, že je to vtip.
    The music kept playing for another ten minutes.~Hudba hrála ještě dalších deset minut.
    One shoe was missing, and it still is.~Jedna bota chyběla a chybí dodnes.
    A chair had been knocked over and politely put back.~Někdo převrhl židli a zdvořile ji zase postavil.
    There was a half-written postcard in one pocket.~V kapse byla rozepsaná pohlednice.
    The victim's watch was ten minutes fast.~Hodinky oběti šly o deset minut napřed.
    There was a smell of almonds and expensive soap.~Ve vzduchu byly cítit mandle a drahé mýdlo.
    A single red rose lay beside the body.~Vedle těla ležela jediná rudá růže.
    Somebody had closed the victim's eyes.~Někdo oběti zavřel oči.
    The scream was heard twice, a minute apart.~Křik se ozval dvakrát, minutu po sobě.
    One of the wine glasses had never been touched.~Jedné sklenice vína se nikdo ani nedotkl.
    The light bulb had been unscrewed by a careful hand.~Žárovku někdo pečlivě vyšrouboval.
    The victim had a train ticket for the next morning.~Oběť měla v kapse jízdenku na příští ráno.
    A torn photograph was found, and the missing half matters.~Našla se roztržená fotografie a důležitá je ta polovina, která chybí.
    Nothing was stolen, which made it worse.~Nic se neztratilo, a to bylo horší.
    A playing card had been left behind: the queen of spades.~Na místě zůstala hrací karta: piková dáma.
    Someone had set the table for one more.~Někdo prostřel pro jednoho navíc.
    There was chalk on the victim's sleeve, and nobody can explain it.~Na rukávu oběti byla křída a nikdo neví proč.
    The last word heard was “finally”.~Poslední slovo, které někdo zaslechl, bylo „konečně“.
    A diary lay open at a page that had been cut out.~Ležel tam otevřený deník. Právě ta stránka byla vystřižená.
    The telephone was off the hook and somebody was still breathing on the line.~Sluchátko viselo ze šňůry a na druhém konci někdo pořád dýchal.
    A key to nothing in particular was clutched in one hand.~Oběť svírala v ruce klíč, který tu k ničemu nepasuje.
    The victim's coat was buttoned wrongly.~Kabát oběti byl špatně zapnutý.
    The cat knows, but the cat isn't talking.~Kočka to ví, ale kočka mlčí.
    The victim had just won an argument.~Oběť zrovna vyhrála hádku.
    A thank-you card was found, signed by nobody.~Našlo se děkovné přání bez podpisu.`);

  /* ---------- what people say when questioned ---------- */
  more("LEADS", `
    Write this down.~Tohle si zapište.
    I've nothing to hide.~Nemám co skrývat.
    I remember it exactly.~Pamatuju si to přesně.
    You won't like it, but it's true.~Nebude se vám to líbit, ale je to pravda.
    Fine, I'll tell you.~Tak dobře, povím vám to.
    Must we do this now?~Musíme to řešit zrovna teď?
    I'd swear to it.~Na to bych {m:přísahal|přísahala}.
    Look, it's simple.~Podívejte, je to jednoduché.
    I've said this twice already.~Už jsem to říkal{m:|a} dvakrát.
    My hands are still shaking.~Ještě se mi třesou ruce.
    Officially or unofficially?~Oficiálně, nebo neoficiálně?
    I counted, I always count.~Počítal{m:|a} jsem to, já počítám vždycky.
    Between you and me.~Mezi námi.
    Let me think.~Moment, vzpomínám.
    I'm a very observant person.~Já jsem velmi {m:všímavý|všímavá}.
    Is this being recorded?~Nahrává se to?
    I'll only say this once.~Řeknu to jenom jednou.
    What a dreadful evening.~To byl ale hrozný večer.
    With pleasure.~S radostí.
    Ask anyone.~Zeptejte se kohokoli.`);
  more("LINKS", `
    We were at school together. {V} copied my homework, then my haircut.~{p:Chodili|Chodily} jsme spolu do školy. {V} ode mě {v:opisoval|opisovala} úkoly a pak i účes.
    {V} owed me money. Not enough to kill for, before you ask.~{V} mi {v:dlužil|dlužila} peníze. Než se zeptáte: na vraždu to nebylo dost.
    We exchanged Christmas cards. Mine were nicer.~{p:Posílali|Posílaly} jsme si přání k Vánocům. Moje byla hezčí.
    We were once a week away from getting married.~Kdysi nás dělil od svatby jediný týden. Jeden víkend.
    {V} once saved my life and never let me forget it.~{V} mi kdysi {v:zachránil|zachránila} život a pořád mi to {v:připomínal|připomínala}.
    Business. Boring business. The best kind.~Obchodně. Nudný obchod, ten je nejlepší.
    {V} got the job I had applied for.~{V} {v:dostal|dostala} místo, o které jsem {m:stál|stála} já.
    We played chess by post. It was my move.~{p:Hráli|Hrály} jsme šachy po poště. Zrovna jsem {m:byl|byla} na tahu.
    I admired {V}. From a safe distance.~{V} pro mě {v:byl|byla} vzorem. Z bezpečné vzdálenosti.
    We hadn't spoken for eight years, and tonight we managed a whole hello.~Osm let jsme spolu {p:nemluvili|nemluvily}. Dnes jsme {p:zvládli|zvládly} celé jedno dobrý den.
    {V} was my neighbour. The drums were not my fault.~{V} {v:bydlel|bydlela} vedle mě. Za ty bubny jsem nemohl{m:|a}.
    I used to work for {V}. Everyone used to work for {V}.~Kdysi mě {v:zaměstnával|zaměstnávala} {V}. Kdysi tam pracovali všichni.
    We share a dentist. You learn a lot in a waiting room.~Máme stejného zubaře. V čekárně se člověk dozví ledacos.
    {V} was my best friend. Go on, write that down properly.~{V} {v:byl můj nejlepší přítel|byla moje nejlepší přítelkyně}. Jen si to zapište pořádně.
    A cousin of a cousin. We met mostly at funerals.~Bratranec z desátého kolena mi {V} {v:nebyl|nebyla}, ale skoro. {p:Vídali|Vídaly} jsme se hlavně na pohřbech.
    {V} bought a painting from me. It was a nice frame.~{V} si ode mě {v:koupil|koupila} obraz. Měl moc pěkný rám.
    We were rivals. It kept us both young.~{p:Byli jsme soupeři|Byly jsme soupeřky}. Drželo nás to v kondici.
    I sent {V} an invitation by mistake, and here we all are.~Pozvánku jsem {m:poslal|poslala} omylem. {V} {v:přišel|přišla} a teď jsme tady.
    {V} knew my mother. That is all I'm going to say.~{V} {v:znal|znala} moji matku. Víc k tomu neřeknu.
    We met in a lift that got stuck. You find out who people are.~{p:Seznámili|Seznámily} jsme se v zaseklém výtahu. Tam poznáte, jaký kdo je.
    We were in a band. {V} sang. That is why it was over quickly.~{p:Hráli|Hrály} jsme spolu v kapele. {V} {v:zpíval|zpívala}, proto kapela dlouho nevydržela.
    {V} had borrowed my favourite book. In 2009.~{V} si ode mě {v:půjčil|půjčila} oblíbenou knížku. V roce 2009.
    I was {V}'s alibi once. It was a parking matter.~Jednou jsem {V} {m:potvrdil|potvrdila} alibi. Šlo o parkování.
    {V} always remembered my birthday and always got my name wrong.~{V} si vždycky {v:pamatoval|pamatovala} moje narozeniny a nikdy moje jméno.
    We took the same dance class. My toes still hurt.~{p:Chodili|Chodily} jsme do stejných tanečních. Prsty mě bolí dodnes.
    {V} wrote me a reference. It was honest, unfortunately.~{V} mi {v:napsal|napsala} doporučení. Bohužel upřímné.
    I taught {V} to swim. It seemed important at the time.~{V} se ode mě {v:naučil|naučila} plavat. Tehdy to vypadalo důležitě.
    We were in love with the same person. So was half the town.~{p:Milovali|Milovaly} jsme stejného člověka. Spolu s půlkou města.`.replace("Jednou jsem {V} {m:potvrdil|potvrdila} alibi.", "{V} ode mě jednou {v:dostal|dostala} alibi."));
  more("DOINGS", `
    I was trying to open a jar of olives. It won.~Snažil{m:|a} jsem se otevřít sklenici oliv. Vyhrála ona.
    Doing a crossword. Six letters, “sudden end”.~Luštil{m:|a} jsem křížovku. Pět písmen, „náhlý konec“.
    Writing a letter I'll never send.~Psal{m:|a} jsem dopis, který nikdy nepošlu.
    Looking for my other glove.~Hledal{m:|a} jsem druhou rukavici.
    Practising a speech. Nobody will want to hear it now.~Cvičil{m:|a} jsem si proslov. Teď už ho nikdo nebude chtít slyšet.
    Counting to a hundred. It's for my temper.~Počítal{m:|a} jsem do sta. Kvůli nervům.
    Thinking about leaving. I should have.~Přemýšlel{m:|a} jsem, že půjdu domů. Měl{m:|a} jsem jít.
    Eating a sandwich. A good one, if that helps.~Jedl{m:|a} jsem chlebíček. Dobrý, jestli to pomůže.
    Regretting the shoes.~Litoval{m:|a} jsem, že jsem si vzal{m:|a} tyhle boty.
    Trying to remember somebody's name while smiling at them.~Usmíval{m:|a} jsem se na někoho a vzpomínal{m:|a}, jak se jmenuje.
    Repairing my watch. You'd think I'd know the time.~Opravoval{m:|a} jsem si hodinky. Člověk by čekal, že budu vědět, kolik bylo.
    Reading the last page first. I always do.~Četl{m:|a} jsem poslední stránku. Já začínám vždycky od konce.
    Pretending to be on the telephone.~Předstíral{m:|a} jsem, že telefonuju.
    Doing a sudoku. I was one number away.~Luštil{m:|a} jsem sudoku. Zbývalo mi jediné číslo.
    Sewing on a button. This one, look.~Přišíval{m:|a} jsem si knoflík. Tenhle, podívejte.
    Arguing with myself. I was winning.~Hádal{m:|a} jsem se sám{m:| a sama} se sebou. A vyhrával{m:|a} jsem.
    Listening to the rain, until somebody told me it was the pipes.~Poslouchal{m:|a} jsem déšť. Pak mi někdo řekl, že je to potrubí.
    Hiding from small talk.~Schovával{m:|a} jsem se před společenskou konverzací.
    Planning a surprise party. It isn't the right moment any more.~Plánoval{m:|a} jsem oslavu s překvapením. Už se to nějak nehodí.
    Having a small cry. Allergies.~Trochu jsem {m:brečel|brečela}. Alergie.
    Learning Italian. So far I can order fish.~Učil{m:|a} jsem se italsky. Zatím si umím objednat rybu.
    Deciding between two desserts.~Rozhodoval{m:|a} jsem se mezi dvěma zákusky.
    Admiring the ceiling. It's a very honest ceiling.~Obdivoval{m:|a} jsem strop. Je to velmi poctivý strop.
    Texting my sister about how boring the evening was.~Psal{m:|a} jsem sestře, jaká je to nuda.
    Drawing. I'll show you, but don't laugh.~Kreslil{m:|a} jsem si. Ukážu vám to, ale nesmějte se.
    Humming. I only do it when I'm nervous. I'm often nervous.~Broukal{m:|a} jsem si. To dělám, jen když jsem nervózní. Jsem nervózní často.
    Checking whether I'd left the iron on. I had.~Přemýšlel{m:|a} jsem, jestli jsem {m:vypnul|vypnula} žehličku. Nevypnul{m:|a}.
    Nothing. I'm extremely good at it.~Nic. Jde mi to výborně.`.replace("sám{m:| a sama} se sebou", "{m:sám|sama} se sebou"));
  more("GOSSIP", `
    {O} hasn't blinked since you arrived.~{O} od vašeho příchodu ani jednou {o:nemrkl|nemrkla}.
    {O} smiles too much. Nobody's that happy.~{O} se moc usmívá. Tak šťastný není nikdo.
    Ask {O} about the money. Then watch the left eyebrow.~{O} by vám {o:mohl|mohla} povídat o penězích. Sledujte přitom levé obočí.
    {O} told me “sometimes people get what they deserve”. We were talking about cake, but still.~{O} mi {o:řekl|řekla}, že každý jednou dostane, co si zaslouží. Mluvili jsme o dortu, ale stejně.
    Not {O}. Too lazy.~{O} to určitě {o:nebyl|nebyla}. Na to je moc {o:líný|líná}.
    {O} borrowed a shovel last week. We don't have a garden.~{O} si minulý týden {o:půjčil|půjčila} lopatu. Zahradu přitom nemá.
    I'd trust {O} with my life, but not with my umbrella.~{O} by mi {o:mohl|mohla} hlídat život, ale deštník bych {o:mu nesvěřil|jí nesvěřil}{m:|a}.
    {O} was arguing with {V} all week. In whispers, which is worse.~{O} se celý týden {o:hádal|hádala} s obětí. Šeptem, a to je horší.
    {O} has changed clothes twice today.~{O} se dnes už dvakrát {o:převlékl|převlékla}.
    I once saw {O} cheat at a children's board game.~{O} jednou {o:podváděl|podváděla} v Člověče, nezlob se. S dětmi.
    {O} cried first. Remember that. Or don't.~{O} se {o:rozplakal|rozplakala} jako první. To si pamatujte. Nebo ne.
    Somebody should ask {O} why {o:he|she} knows so much about poison.~{O} toho ví až moc o jedech. Někdo by se na to měl zeptat.
    {O} is hiding something. Probably just the good biscuits.~{O} něco skrývá. Nejspíš jen ty dobré sušenky.
    {O} never liked {V}. Then again, it was a long queue.~{O} oběť nikdy {o:neměl|neměla} v lásce. Ale takových nás tu bylo víc.
    I don't like to accuse anyone. So, {O}.~Nerad{m:|a} někoho obviňuju. Takže: {O}.
    {O} is the kind of person who reads other people's postcards.~{O} je ten typ, co čte cizí pohlednice.
    {O} asked me what time it was four times. I think it was for the alibi.~{O} se mě čtyřikrát {o:zeptal|zeptala}, kolik je hodin. Podle mě kvůli alibi.
    My horoscope warned me about {O}.~Horoskop mě varoval, že {O} přinese potíže.
    {O} couldn't hurt a fly. I've seen {o:him|her} apologise to one.~{O} by {o:neublížil|neublížila} ani mouše. Jednou se dokonce jedné {o:omluvil|omluvila}.
    {O} has a very expensive watch for somebody with that job.~{O} má na svou práci hodně drahé hodinky.
    I heard {O} practising a surprised face in front of a mirror.~{O} si před zrcadlem {o:cvičil|cvičila} překvapený výraz.
    {O} and I don't speak. {o:He knows|She knows} why.~{O} se mnou nemluví. A {o:sám|sama} moc dobře ví proč.
    If this were a novel, it would be {O}.~Kdyby tohle byl román, {o:udělal|udělala} by to {O}.
    {O} keeps a list. I'm on it. {V} was on it.~{O} si vede seznam. Jsem na něm já. A {v:byl|byla} na něm i {V}.
    I'd look at {O}'s shoes, if I were you.~Podívejte se, jaké boty má {O}. Já být vámi, tak začnu tam.
    {O} is far too calm. I'd be calm too, if I'd finished.~{O} je až moc {o:klidný|klidná}. To bych {m:byl|byla} taky, kdybych {m:měl|měla} hotovo.
    {O} is wonderful. Write that down, {o:he's|she's} listening.~{O} je naprosto {o:báječný|báječná}. Zapište to, poslouchá nás.
    {O} still owes me an apology and a casserole dish.~{O} mi pořád dluží omluvu a zapékací mísu.`);
  more("NERVES", `
    Everybody hides something. Mine is a tattoo.~Každý něco skrývá. Já tetování.
    I'd like that question in writing.~Tu otázku bych {m:chtěl|chtěla} písemně.
    Yes, but it's about cake.~Ano, ale týká se to dortu.
    I snore. There, now you know everything.~Chrápu. Tak, a teď víte všechno.
    Not from you. From my mother.~Před vámi ne. Před maminkou.
    You'd be disappointed how little.~{m:Byl|Byla} byste {m:zklamaný|zklamaná}, jak málo.
    I sweat when I'm innocent too.~Já se potím, i když jsem {m:nevinný|nevinná}.
    That isn't my suitcase, if that's what you mean.~Ten kufr není můj, jestli narážíte na tohle.
    I told one lie today. It was about a haircut.~Dnes jsem {m:lhal|lhala} jen jednou. Kvůli něčímu účesu.
    I'll answer that when the others have gone.~Na to vám odpovím, až ostatní odejdou.
    My glasses are for show. That's the whole scandal.~Tohle není moje přirozená barva vlasů. A to je celý skandál.
    I have a rather large library fine.~Dlužím dost velkou pokutu v knihovně.
    I came here to break up with someone. It can wait.~Přijel{m:|a} jsem se sem s někým rozejít. To počká.
    Define “something”.~Upřesněte „něco“.
    I ate the last biscuit. I'd do it again.~Snědl{m:|a} jsem poslední sušenku. A udělal{m:|a} bych to znovu.
    I'm not who I say I am. I'm slightly older.~Nejsem {m:ten|ta}, za koho se vydávám. Jsem o něco starší.
    I read other people's newspapers over their shoulders.~Čtu lidem noviny přes rameno.
    I'm terrified of geese. It's irrelevant, but it's off my chest.~Děsně se bojím hus. S případem to nesouvisí, ale ulevilo se mi.
    I have a second telephone. It's for the crossword line.~Mám druhý telefon. Volám z něj do křížovkářské soutěže.
    If I were, I'd be better at it.~Kdybych něco {m:skrýval|skrývala}, šlo by mi to líp.
    My lawyer blinked twice, so no comment.~Právník na mě dvakrát mrkl, takže bez komentáře.
    I was thinking of quitting my job. Please don't tell them.~Chtěl{m:|a} bych dát výpověď. Prosím, neříkejte jim to.
    I'm in love. It's inconvenient.~Jsem {m:zamilovaný|zamilovaná}. Hrozně se to nehodí.
    I've been wearing two different socks all day.~Mám celý den každou ponožku jinou.`.replace("My glasses are for show. That's the whole scandal.", "This isn't my natural hair colour. That's the whole scandal.").replace("{m:Byl|Byla} byste {m:zklamaný|zklamaná}, jak málo.", "Zklamalo by vás, jak málo toho je."));

  /* revealed at the end: what the innocent ones were so nervous about */
  more("SECRETS", `
    {S} had been stealing the silver spoons, one per visit.~{S} při každé návštěvě {s:ukradl|ukradla} jednu stříbrnou lžičku.
    {S} was writing a novel about everybody here, and the names had not been changed.~{S} {s:psal|psala} o všech přítomných román a jména {s:nechal|nechala} skutečná.
    {S} had entered the lottery with everyone's money and forgotten to mention it.~{S} {s:vsadil|vsadila} společné peníze v loterii a {s:zapomněl|zapomněla} se o tom zmínit.
    {S} was planning to elope at dawn.~{S} {s:chystal|chystala} za úsvitu útěk kvůli lásce.
    {S} had never learned to do the job, and everyone else had been too polite to say so.~{S} svou práci nikdy {s:neuměl|neuměla} a všichni byli moc slušní, než aby to řekli.
    {S} was two people's anonymous admirer, and had mixed up the envelopes.~{S} {s:posílal|posílala} anonymní vyznání dvěma lidem a {s:popletl|popletla} obálky.
    {S} had accidentally broken the most expensive vase and glued it back together.~{S} omylem {s:rozbil|rozbila} nejdražší vázu a {s:slepil|slepila} ji.
    {S} was working for a newspaper the whole time.~{S} celou dobu {s:pracoval|pracovala} pro noviny.
    {S} had smuggled in a kitten.~{S} sem {s:propašoval|propašovala} kotě.
    {S} had bet on who the murderer would be, and lost.~{S} si {s:vsadil|vsadila} na to, kdo je vrah, a {s:prohrál|prohrála}.
    {S} was secretly the best cook in the building.~{S} {s:tajil|tajila}, že skvěle vaří. Nikdo by {s:mu|jí} pak nedal pokoj.
    {S} had been reading everybody's letters and correcting the spelling.~{S} {s:četl|četla} cizí dopisy a {s:opravoval|opravovala} v nich chyby.
    {S} had a one-way ticket to Lisbon and a goodbye speech.~{S} {s:měl|měla} jednosměrnou letenku do Lisabonu a připravenou řeč na rozloučenou.
    {S} was allergic to nearly everything on the menu and too shy to say it.~{S} {s:měl|měla} alergii skoro na celé menu a {s:styděl|styděla} se to říct.
    {S} had been living in the attic since March.~{S} od března tajně {s:bydlel|bydlela} na půdě.
    {S} was the author of the terrible anonymous poems.~{S} {s:psal|psala} ty příšerné anonymní básně.
    {S} had won the cards by cheating and was trying to lose the money back.~{S} {s:vyhrál|vyhrála} v kartách podvodem a celou dobu se {s:snažil|snažila} peníze zase prohrát.
    {S} had a famous grandmother and was tired of hearing about her.~{S} {s:měl|měla} slavnou babičku a už o ní {s:nechtěl|nechtěla} nic slyšet.
    {S} had been practising to become a magician. The rabbit is fine.~{S} se tajně {s:učil|učila} kouzlit. Králík je v pořádku.
    {S} had returned a library book thirty-one years late.~{S} {s:vrátil|vrátila} knihu do knihovny po jednatřiceti letech.
    {S} owed the bar a sum that made the barman emotional.~{S} {s:dlužil|dlužila} na baru částku, ze které šly oči přecházet.
    {S} had left the anonymous flowers, every single week.~{S} tu každý týden anonymně {s:nechával|nechávala} květiny.
    {S} had been auditioning for a reality show with a hidden camera.~{S} se skrytou kamerou {s:natáčel|natáčela} konkurz do reality show.
    {S} had already forgiven {V}, and wished there had been time to say so.~{S} už dávno všechno {s:odpustil|odpustila}. {V} se to bohužel nestihl{v:|a} dozvědět.
    {S} was the tooth-marks-in-the-cheese person. The case had been open since May.~{S} {s:okusoval|okusovala} sýr v lednici. Ten případ byl otevřený od května.
    {S} had a twin, and they had been taking turns.~{S} má dvojče a celou dobu se {s:střídali|střídaly}.
    {S} had been hiding a job offer from the competition.~{S} {s:tajil|tajila} nabídku práce od konkurence.
    {S} had painted a moustache on the portrait in the hall.~{S} {s:přikreslil|přikreslila} portrétu na chodbě knír.
    {S} was learning to dance in secret, and was not good.~{S} se tajně {s:učil|učila} tančit. Nešlo {s:mu|jí} to.
    {S} had been feeding the neighbour's peacock.~{S} {s:krmil|krmila} sousedovic páva.
    {S} had planned the surprise party that nobody noticed.~{S} {s:uspořádal|uspořádala} oslavu s překvapením, které si nikdo nevšiml.
    {S} was afraid of the dark and slept with the radio on.~{S} se {s:bál|bála} tmy a {s:spal|spala} se zapnutým rádiem.`);
  more("CARRY", `
    a pocket watch that runs backwards~kapesní hodinky, které jdou pozpátku
    three train tickets to the same town~tři jízdenky do stejného města
    a pressed flower in an envelope~vylisovaná květina v obálce
    a bag of liquorice~pytlík lékořice
    a key with no label~klíč bez štítku
    a half-finished sudoku~napůl vyluštěné sudoku
    a love letter, unsent~neodeslaný milostný dopis
    opera glasses~divadelní kukátko
    a lucky coin~mince pro štěstí
    a tiny screwdriver~maličký šroubovák
    someone else's business card~cizí vizitka
    a silver whistle~stříbrná píšťalka
    a folded map of Vienna~složená mapa Vídně
    a notebook full of initials~zápisník plný iniciál
    a handkerchief that isn't theirs~kapesník s cizím monogramem
    smelling salts~čichací sůl
    a pack of cards with fifty-one cards~balíček jednapadesáti karet
    a photograph of a horse~fotografie koně
    a very old mobile phone~prastarý mobil
    a magnifying glass~lupa
    a ball of blue wool~klubko modré vlny
    a pawnshop ticket~lístek ze zastavárny
    a harmonica~foukací harmonika
    a tin of mints~plechovka mentolek
    a spare moustache~náhradní knír
    a compass that points south~kompas, který ukazuje na jih
    a shopping list with one odd item~nákupní seznam s jednou podivnou položkou
    a theatre programme~program z divadla
    a thimble~náprstek
    a rubber duck~gumová kachnička
    a bus timetable from 1987~jízdní řád z roku 1987
    a small glass vial, empty~prázdná skleněná lahvička
    a birthday card for tomorrow~přání k zítřejším narozeninám
    a penknife with a corkscrew~nožík s vývrtkou
    a fan with peacock feathers~vějíř z pavích per
    a dog biscuit, but no dog~psí suchar, ale žádný pes`);

  /* ---------- clothes: colour, garment and hat, in step with portraits.js ---------- */
  D.COLOURS = "blue green burgundy mustard purple black orange teal pink cream brown grey".split(" ");
  C.COLOURS = "modrý|modrá|modré zelený|zelená|zelené vínový|vínová|vínové hořčicový|hořčicová|hořčicové fialový|fialová|fialové černý|černá|černé oranžový|oranžová|oranžové tyrkysový|tyrkysová|tyrkysové růžový|růžová|růžové krémový|krémová|krémové hnědý|hnědá|hnědé šedý|šedá|šedé".split(" ");
  D.GARMENTS = ["jumper", "striped top", "spotted shirt", "checked shirt", "jacket", "turtleneck", "waistcoat", "raincoat", "cardigan", "uniform with gold buttons"];
  C.GARMENTS = ["svetr|0", "pruhované tričko|2", "puntíkovaná košile|1", "kostkovaná košile|1", "sako|2", "rolák|0", "vesta|1", "pláštěnka|1", "pletený kabátek|0", "uniforma se zlatými knoflíky|1"];
  D.HATS = ["fedora", "beret", "top hat", "cowboy hat", "bobble hat", "bowler hat", "straw hat", "flat cap", "chef's hat", "sailor's cap", "party hat", "deerstalker"];
  C.HATS = ["měkký klobouk", "baret", "cylindr", "kovbojský klobouk", "čepice s bambulí", "buřinka", "slaměný klobouk", "bekovka", "kuchařská čepice", "námořnická čepice", "papírová čepička", "lovecká čapka"];
})(typeof globalThis !== "undefined" ? globalThis : window);
