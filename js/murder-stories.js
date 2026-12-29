/* Many more story lines, added in 1.6.0, in the format of murder-people.js: "English~Czech".
   D.V2 keeps the list lengths of versions 1.2 to 1.5, so codes from then still open the same case. */
(function (root) {
  const SM = (root.SM = root.SM || {}), D = SM.murderData, C = SM.murderCs;
  D.V2 = { themes: 42 };
  for (const k in D) if (Array.isArray(D[k])) D.V2[k] = D[k].length;
  const more = (k, s) => {
    D[k] = D[k] || []; C[k] = C[k] || [];
    for (const x of s.trim().split("\n")) { const [en, cs] = x.trim().split("~"); D[k].push(en); C[k].push(cs); }
  };

  /* ---------- roles, weapons and victims that fit anywhere ---------- */
  more("JOBS", `
    clock repairer~opravář hodin|opravářka hodin
    handwriting analyst~grafolog|grafoložka
    professional mourner~profesionální truchlící
    cheese importer~dovozce sýrů|dovozkyně sýrů
    beekeeper on leave~včelař na dovolené|včelařka na dovolené
    failed magician~neúspěšný kouzelník|neúspěšná kouzelnice
    cloud photographer~fotograf mraků|fotografka mraků
    retired ballet dancer~baletní mistr v penzi|baletka v penzi
    button manufacturer~výrobce knoflíků|výrobkyně knoflíků
    amateur detective~detektiv amatér|detektivka amatérka
    rare-orchid breeder~pěstitel orchidejí|pěstitelka orchidejí
    travelling optician~kočovný optik|kočovná optička
    speech writer~autor projevů|autorka projevů
    former child prodigy~bývalé zázračné dítě
    mattress tester~tester matrací|testerka matrací
    wine blogger~vinný bloger|vinná blogerka
    dream interpreter~vykladač snů|vykladačka snů
    puzzle maker~tvůrce hlavolamů|tvůrkyně hlavolamů
    lift inspector~revizní technik výtahů|revizní technička výtahů
    family-tree researcher~rodopisec|rodopiskyně
    organ tuner~ladič varhan|ladička varhan
    kite designer~návrhář draků|návrhářka draků
    crime novelist~autor detektivek|autorka detektivek
    honorary consul~čestný konzul|čestná konzulka
    toy-train collector~sběratel vláčků|sběratelka vláčků
    ice-cream inventor~vynálezce zmrzliny|vynálezkyně zmrzliny
    cobbler~příštipkář|příštipkářka
    mushroom expert~znalec hub|znalkyně hub
    voice coach~hlasový poradce|hlasová poradkyně
    serial fiancé~věčný snoubenec|věčná snoubenka
    lighthouse enthusiast~milovník majáků|milovnice majáků
    pastry judge~hodnotitel zákusků|hodnotitelka zákusků
    bagpipe player~dudák|dudačka
    weather complainer~věčný stěžovatel na počasí|věčná stěžovatelka na počasí`);
  more("WEAPONS", `
    a bust of Beethoven~busta Beethovena
    a frozen baguette~zmrzlá bageta
    a poisoned lipstick~otrávený balzám na rty
    a rolling pin~váleček na nudle
    a brass doorknob~mosazná klika
    a pair of nutcrackers~louskáček na ořechy
    a trophy for second place~pohár za druhé místo
    a poisoned sugar cube~otrávená kostka cukru
    a horseshoe, unlucky~podkova, která nepřinesla štěstí
    a pewter mug~cínový korbel
    a violin string~houslová struna
    a candle that burned the wrong smoke~svíčka s jedovatým kouřem
    a jar of pickled herrings~sklenice zavináčů
    a silk scarf~hedvábná šála
    a wooden clog~dřevák
    a poisoned after-dinner mint~otrávený mentolový bonbon
    a rusty garden sickle~rezavý zahradní srp
    a bowl of suspicious punch~mísa podezřelého punče
    a paperweight shaped like a hedgehog~těžítko ve tvaru ježka
    a loose floorboard~uvolněné prkno z podlahy
    a very old sausage~prastará klobása
    a cuckoo-clock weight~závaží z kukaček
    a poisoned pen nib~otrávený hrot pera
    a church candlestick~kostelní svícen`);
  more("VICTIMS", `
    a matchmaker with a perfect record~dohazovač s dokonalou bilancí|dohazovačka s dokonalou bilancí
    a banker who never forgot a cent~bankéř, který nezapomněl ani korunu|bankéřka, která nezapomněla ani korunu
    a world-famous medium~světoznámý jasnovidec|světoznámá jasnovidka
    the author of an unfinished memoir~autor nedopsaných pamětí|autorka nedopsaných pamětí
    a collector of other people's letters~sběratel cizích dopisů|sběratelka cizích dopisů
    a retired con artist~podvodník ve výslužbě|podvodnice ve výslužbě
    a notary with a spare set of stamps~notář s náhradní sadou razítek|notářka s náhradní sadou razítek
    a philanthropist with a temper~vznětlivý filantrop|vznětlivá filantropka
    the last heir of a biscuit empire~poslední dědic sušenkového impéria|poslední dědička sušenkového impéria
    a landlord of forty houses~majitel čtyřiceti domů|majitelka čtyřiceti domů
    a professor who failed everybody~profesor, který nechal všechny propadnout|profesorka, která nechala všechny propadnout
    a card player with too many aces~hráč s příliš mnoha esy|hráčka s příliš mnoha esy
    an inventor with one good patent~vynálezce s jediným dobrým patentem|vynálezkyně s jediným dobrým patentem
    a critic who had never liked anything~kritik, kterému se nikdy nic nelíbilo|kritička, které se nikdy nic nelíbilo
    a mayor in the middle of a campaign~starosta uprostřed kampaně|starostka uprostřed kampaně
    a diamond merchant~obchodník s diamanty|obchodnice s diamanty
    a guest of honour nobody could stand~čestný host, kterého nikdo nesnášel
    a fortune teller who didn't see it coming~věštec, který tohle nepředpověděl|věštkyně, která tohle nepředpověděla
    a stepparent with a new will~otčím s novou závětí|macecha s novou závětí
    a smuggler turned saint~pašerák, který se napravil|pašeračka, která se napravila`);

  /* ---------- the crime ---------- */
  more("MOTIVES", `
    {V} had sold {K}'s childhood home to pay for a hat.~{V} {v:prodal|prodala} rodný dům, aby si {v:mohl|mohla} koupit klobouk. V tom domě {k:se narodil|se narodila} {K}.
    {K} had been living on {V}'s signature for years. {V} had just learned to recognise it.~{K} léta {k:falšoval|falšovala} cizí podpis. {V} ho právě {v:poznal|poznala}. Byl její i jeho.
    {V} was about to announce an engagement to the one person {K} had ever trusted.~{V} se {v:chystal|chystala} oznámit zasnoubení s jediným člověkem, kterému {K} kdy {k:věřil|věřila}.
    {K} had rehearsed an apology for ten years. {V} didn't remember what it was about.~{K} si deset let {k:chystal|chystala} omluvu. {V} si ani {v:nevzpomněl|nevzpomněla}, o co šlo.
    {V} had found the second set of accounts. {K} had written both.~{V} {v:našel|našla} druhé účetnictví. To první i to druhé {k:psal|psala} {K}.
    {K} had taken the blame for {V} once before, and it had cost seven years.~{K} už jednou {k:vzal|vzala} cizí vinu na sebe a stálo to sedm let. {V} za to ani {v:nepoděkoval|nepoděkovala}.
    {V} had been charging {K} rent for a house that didn't belong to either of them.~{K} {k:platil|platila} nájem za dům, který nikomu z nich nepatřil. Peníze {v:bral|brala} {V}.
    {K} had invented the perfect recipe. {V} had it printed on ten thousand packets.~{K} {k:vymyslel|vymyslela} dokonalý recept. {V} ho {v:nechal|nechala} natisknout na deset tisíc krabic.
    {V} had promised {K} the leading role, and then given it to a dog.~{K} {k:měl|měla} slíbenou hlavní roli. {V} ji nakonec {v:dal|dala} psovi.
    {V} kept calling {K} by the wrong name. For fourteen years.~{V} si {v:pletl|pletla} jedno jméno. Čtrnáct let. To správné je {K}.
    {K} had swapped the real jewels for glass, and {V} had booked an expert for the morning.~{K} {k:vyměnil|vyměnila} pravé šperky za sklo. {V} {v:objednal|objednala} na ráno odborníka.
    {V} had read {K}'s diary aloud and done the voices.~{V} {v:předčítal|předčítala} cizí deník nahlas a {v:předváděl|předváděla} u toho hlasy. Ten deník si {k:psal|psala} {K}.
    {K} had come to forgive {V}. Then {V} asked for a favour.~{K} {k:přišel|přišla} odpustit. {V} si místo toho {v:řekl|řekla} o další laskavost.
    {V} had evicted {K}'s grandmother on her ninetieth birthday.~{V} {v:vystěhoval|vystěhovala} starou paní v den jejích devadesátin. Její vnouče: {K}.
    {K} had spent a fortune on a medicine. {V} had sold {k:him|her} coloured water.~{K} {k:utratil|utratila} jmění za lék. {V} {v:prodával|prodávala} obarvenou vodu.
    {V} had won a prize for {K}'s photograph.~{V} {v:vyhrál|vyhrála} cenu za fotografii. {k:Vyfotil|Vyfotila} ji {K}.
    {K} had hidden a child from the family, and {V} had found the birth certificate.~{K} {k:tajil|tajila} před rodinou dítě. {V} {v:našel|našla} rodný list.
    {V} had once left {K} behind on a mountain, and told everyone it was a joke.~{V} kdysi {v:odešel|odešla} z hory {v:sám|sama} a {v:tvrdil|tvrdila}, že to byl vtip. Nahoře {k:zůstal|zůstala} {K}.
    {K} was one vote short, and {V} had changed sides for a dinner.~{K} {k:potřeboval|potřebovala} jediný hlas. {V} ho {v:vyměnil|vyměnila} za večeři.
    {V} was going to publish everyone's secrets in alphabetical order. {K} was on page one.~{V} {v:chtěl|chtěla} vydat všechna tajemství podle abecedy. Hned na první stránce byl{k:|a} {K}.
    {K} had lent {V} a name, a car and a good reputation. Only the car came back.~{K} {k:půjčil|půjčila} své jméno, auto i dobrou pověst. {V} {v:vrátil|vrátila} jen auto.
    {V} had been feeding {K}'s letters to the fire, one a week, since spring.~{V} od jara každý týden {v:spálil|spálila} jeden cizí dopis. {k:Psal|Psala} je {K}.
    {K} had grown up on stories about the villain who ruined grandfather. The villain was {V}.~{K} {k:vyrůstal|vyrůstala} na historkách o padouchovi, který zničil dědečka. Ten padouch {v:byl|byla} {V}.
    {V} had discovered that {K} had never been a doctor.~{V} {v:zjistil|zjistila}, že {K} nikdy {k:nebyl žádný doktor|nebyla žádná doktorka}.
    {K} had been promised a partnership. {V} had given {k:him|her} a pen.~{K} {k:měl|měla} slíbený podíl ve firmě. {V} {v:přinesl|přinesla} propisku s logem.
    {V} knew where the body was. The other body. {K} had hoped it was forgotten.~{V} {v:věděl|věděla}, kde je zakopané tělo. To minulé. {K} {k:doufal|doufala}, že se na něj zapomnělo.
    {V} had put {K}'s rival in the will, and {K} in a footnote.~{V} v závěti {v:odkázal|odkázala} všechno někomu jinému. {K} {k:byl|byla} jen v poznámce pod čarou.
    {K} had paid for silence in cash. {V} had begun to accept only gold.~{K} {k:platil|platila} za mlčení v hotovosti. {V} {v:začal|začala} brát jen zlato.
    {V} had set {K}'s greatest failure to music.~{V} {v:složil|složila} píseň o největším cizím neúspěchu. Ten neúspěch {k:zažil|zažila} {K}.
    {K} had loved the garden. {V} had concreted it over in an afternoon.~{K} tu zahradu {k:miloval|milovala}. {V} ji za jedno odpoledne {v:nechal|nechala} zabetonovat.
    {V} was the only person who knew that {K} could not read.~{V} jako jediný člověk {v:věděl|věděla}, že {K} neumí číst.
    {K} had been the getaway driver. {V} had been the one who talked.~{K} kdysi {k:řídil|řídila} auto po loupeži. {V} {v:promluvil|promluvila}.
    {V} had returned {K}'s wedding gift with a list of its faults.~{V} {v:vrátil|vrátila} svatební dar i se seznamem vad. Ten dar {k:vyrobil|vyrobila} {K} vlastníma rukama.
    {K} had bought a star and named it after {V}. {V} had it renamed.~{K} {k:koupil|koupila} hvězdu a {k:dal|dala} jí jméno. {V} ji {v:nechal|nechala} přejmenovat.
    {V} had been taking the credit for {K}'s anonymous good deeds.~{K} tajně {k:pomáhal|pomáhala} chudým. Pochvalu za to celé roky {v:sbíral|sbírala} {V}.
    {K} had waited outside the prison gate for {V}. {V} had left by the back door with the money.~{K} {k:čekal|čekala} u brány věznice. {V} {v:odešel|odešla} zadem. I s penězi.
    {V} had replaced the village well, the village doctor and finally the village. {K} came from there.~{V} {v:nechal|nechala} zatopit jednu vesnici kvůli přehradě. {K} z ní {k:pocházel|pocházela}.
    {V} had offered {K} money to disappear. It was an insultingly small amount.~{V} {v:nabídl|nabídla} peníze za zmizení. {K} tu částku {k:považoval|považovala} za urážku.
    {K} had been winning by cheating since the age of six. {V} had kept notes.~{K} od šesti let {k:vyhrával|vyhrávala} jen podvodem. {V} si to všechno {v:zapisoval|zapisovala}.
    {V} had promised to tell the truth in the morning. {K} was the truth.~{V} {v:slíbil|slíbila}, že ráno řekne celou pravdu. {K} v ní {k:hrál|hrála} hlavní roli.
    {K} had already told everyone {V} was dead. It was becoming awkward.~{K} už dávno všem {k:řekl|řekla}, že je po všem a dědictví je volné. {V} tomu svou existencí {v:překážel|překážela}.
    {V} had taken the last seat on the last boat, a long time ago. {K} had been standing behind.~{V} si kdysi {v:vzal|vzala} poslední místo v posledním člunu. Hned další v řadě {k:stál|stála} {K}.`
    .replace("{V} ho právě {v:poznal|poznala}. Byl její i jeho.", "{V} ho právě {v:poznal|poznala}. Byl to totiž {v:jeho|její} podpis.").replace("Ten padouch {v:byl|byla} {V}.", "Jeho jméno: {V}."));
  more("TELLS", `
    {K} asked how long the detective would be, then answered the question.~{K} se {k:zeptal|zeptala}, jak dlouho to vyšetřování potrvá, a hned si na to {k:odpověděl|odpověděla}.
    There were two coffee rings on the table, and {K} wiped away only one.~Na stole byla dvě kolečka od hrnku. {K} {k:utřel|utřela} jen jedno.
    {K} returned a pen that {V} had been using ten minutes before the end.~{K} {k:vrátil|vrátila} pero, kterým {V} ještě deset minut před koncem {v:psal|psala}.
    {K} knew the colour of the wrapping paper. The parcel had never been opened.~{K} {k:věděl|věděla}, co je v balíku. Ten balík ještě nikdo neotevřel.
    {K} offered to help look for clues, and only looked where others had already looked.~{K} {k:nabídl|nabídla} pomoc při hledání stop a {k:hledal|hledala} jen tam, kde už se hledalo.
    {K}'s left glove was clean. The right one was brand new.~{K} {k:měl|měla} levou rukavici ošoupanou a pravou úplně novou.
    A crumb of the victim's special cake was found in {K}'s turn-up.~Drobek z dortu, který {v:měl|měla} jen {V}, se našel v ohrnuté nohavici. Ty kalhoty {k:měl|měla} {K}.
    {K} corrected the detective's description of the weapon. Nobody had shown it to {k:him|her}.~{K} {k:opravil|opravila} detektivovi popis vražedné zbraně. Tu přitom ještě nikdo neukazoval.
    {K} sneezed at the lilies. Only the murderer had been near lilies.~{K} pořád {k:kýchal|kýchala} kvůli pylu z lilií. Lilie byly jen u těla.
    {K} wore a watch on each wrist, and one of them belonged to {V}.~{K} {k:měl|měla} hodinky na obou rukou. Ty druhé si ještě ráno {v:natahoval|natahovala} {V}.
    {K} said “we” when everyone else said “I”.~Všichni mluvili v jednotném čísle. Jen {K} {k:řekl|řekla} „my dva“.
    The ink on {K}'s fingers matched the forged farewell note.~Falešný dopis na rozloučenou psal někdo zeleným inkoustem. Zelené prsty {k:měl|měla} {K}.
    {K} had bought a mourning outfit the week before.~{K} si už minulý týden {k:koupil|koupila} smuteční oblečení.
    {K} cancelled the victim's breakfast the evening before.~{K} už večer předem {k:zrušil|zrušila} snídani pro jednu osobu. Tou osobou {v:byl|byla} {V}.
    {K} counted the spoons, the exits and the detective's men, in that order.~{K} si nenápadně {k:počítal|počítala} východy. A pak ještě jednou.
    {K} had an answer for everything except “why are you smiling?”~{K} {k:měl|měla} odpověď na všechno. Jen na otázku „Proč se usmíváte?“ ne.
    The victim's ring had left a mark on {K}'s cheek.~{V} se {v:bránil|bránila} a prsten zanechal škrábanec na tváři. Ten škrábanec {k:měl|měla} {K}.
    {K} had learned the guest list by heart, and left out one name.~{K} {k:odříkal|odříkala} zpaměti celý seznam hostů a jedno jméno {k:vynechal|vynechala}. Hádejte které.
    {K} had asked for a room without a view of the scene.~{K} už předem {k:chtěl|chtěla} pokoj bez výhledu na místo činu.
    The thread in the lock was the same silk as {K}'s lining.~Hedvábná nitka v zámku byla z podšívky kabátu. Z toho, který {k:nosil|nosila} {K}.
    {K} knew that {V} had not finished dessert.~{K} {k:věděl|věděla}, že {V} už {v:nedojedl|nedojedla} zákusek.
    A parrot repeated the last conversation, and did {K}'s voice very well.~Papoušek zopakoval celý poslední rozhovor. Jeden z těch hlasů {k:měl|měla} {K}.
    {K} kept saying “allegedly”, even about the weather.~{K} pořád {k:opakoval|opakovala} slovo „údajně“. I když šlo o počasí.
    There was one set of footprints in the flour, and {K}'s shoes were white.~V mouce byly stopy a bílé podrážky {k:měl|měla} jen {K}.
    {K} had returned to the scene to straighten a picture.~{K} se {k:vrátil|vrátila} na místo činu narovnat křivý obraz.
    {K} asked for the reward before the case was solved.~{K} se {k:přihlásil|přihlásila} o odměnu dřív, než byl případ vyřešený.
    The key to the locked room hung round {K}'s neck, “for luck”.~Klíč od zamčených dveří {k:nosil|nosila} na krku {K}. Prý pro štěstí.
    Everyone jumped at the thunder. {K} jumped at the silence.~Při hromu nadskočili všichni. {K} {k:nadskočil|nadskočila}, když bylo ticho.
    {K} had written “sorry” on a postcard and dated it tomorrow.~{K} {k:napsal|napsala} na pohlednici „promiň“. S zítřejším datem.
    {K} had two train tickets out, and was travelling alone.~{K} {k:měl|měla} jízdenku na první ranní vlak. Jen tam, bez zpáteční.
    {K} paled when somebody ordered the tomato soup.~{K} {k:zbledl|zbledla}, když si někdo objednal rajskou polévku.
    {K} thanked the detective for coming so soon. Nobody had called yet.~{K} {k:poděkoval|poděkovala} detektivovi, že přišel tak rychle. Nikdo ho ještě nevolal.`.replace("S zítřejším", "Se zítřejším"));
  more("EXITS", `
    “Would you have noticed without the crumbs?” asked {K}.~„A bez těch drobků byste na to přišli?“ {k:zeptal|zeptala} se {K}.
    {K} asked to finish the biscuit first.~{K} {k:poprosil|poprosila}, jestli si může nejdřív dojíst sušenku.
    “Finally, somebody who listens,” said {K}, and told the story twice.~„Konečně někdo, kdo poslouchá,“ {k:řekl|řekla} {K} a {k:vyprávěl|vyprávěla} to celé dvakrát.
    {K} tried on the handcuffs and asked for a smaller size.~{K} si {k:zkusil|zkusila} pouta a {k:chtěl|chtěla} menší velikost.
    “I had a whole speech for the innocent version,” said {K}.~„Na nevinu jsem {k:měl|měla} připravený mnohem lepší proslov,“ {k:řekl|řekla} {K}.
    {K} bowed. Two people clapped before they could stop themselves.~{K} se {k:uklonil|uklonila}. Dva lidé začali omylem tleskat.
    “Could you spell my name correctly this time?” asked {K}.~„Můžete mi tentokrát napsat jméno správně?“ {k:zeptal|zeptala} se {K}.
    {K} climbed out of the window, and in again, because it was cold.~{K} {k:utekl|utekla} oknem a hned se {k:vrátil|vrátila}. Venku byla zima.
    “It started as a joke,” said {K}. Nobody laughed.~„Začalo to jako vtip,“ {k:řekl|řekla} {K}. Nikdo se nesmál.
    {K} handed over the keys, the map and, after a pause, the other map.~{K} {k:odevzdal|odevzdala} klíče, plánek a po chvíli i ten druhý plánek.
    “I'd like to thank {V}, without whom none of this would have been possible,” said {K}.~„Bez jedné osoby by tohle nebylo možné,“ {k:řekl|řekla} {K}. Tou osobou {v:byl|byla} {V}.
    {K} pointed at the detective's hat and said it ruined the moment.~{K} {k:ukázal|ukázala} na detektivův klobouk a {k:prohlásil|prohlásila}, že kazí celou scénu.
    “Fine. But I'm not cleaning it up,” said {K}.~„No dobře. Ale uklízet to nebudu,“ {k:řekl|řekla} {K}.
    {K} slept through the arrest and had to be told about it later.~{K} vlastní zatčení {k:zaspal|zaspala}. Museli to pak zopakovat.
    “Ten more minutes and I'd have been in Portugal,” said {K}.~„Ještě deset minut a byl{k:|a} bych v Portugalsku,“ {k:řekl|řekla} {K}.
    {K} asked who would water the orchids. It was the only time {k:he|she} cried.~{K} se {k:zeptal|zeptala}, kdo bude zalévat orchideje. Jen při tom {k:plakal|plakala}.
    “I knew I should have invited a worse detective,” sighed {K}.~„Měl{k:|a} jsem pozvat horšího detektiva,“ {k:povzdechl|povzdechla} si {K}.
    {K} corrected two details and signed the confession.~{K} {k:opravil|opravila} v přiznání dvě drobnosti a {k:podepsal|podepsala} ho.
    “Do they have a library there?” asked {K}, quite cheerfully.~„Mají tam knihovnu?“ {k:zeptal|zeptala} se {K} docela vesele.
    {K} claimed to be a twin. The twin, by telephone, denied everything.~{K} {k:tvrdil|tvrdila}, že to udělalo dvojče. Žádné dvojče není.
    “You can't prove the part with the goose,” said {K}. Nobody had mentioned a goose.~„To s tou husou mi nedokážete,“ {k:řekl|řekla} {K}. O huse nikdo nemluvil.
    {K} offered the detective a job.~{K} {k:nabídl|nabídla} detektivovi práci. S dobrým platem.
    “Tell them I was taller,” whispered {K} to the reporter.~„Napište, že jsem {k:byl vyšší|byla vyšší},“ {k:zašeptal|zašeptala} novinářům {K}.
    {K} shook hands with everyone, twice with the one who had suspected {k:him|her} first.~{K} si se všemi {k:potřásl|potřásla} rukou.
    “Honestly, it's a relief,” said {K}. “The lying was exhausting.”~„Vlastně se mi ulevilo,“ {k:řekl|řekla} {K}. „To lhaní bylo hrozně únavné.“
    {K} left without a coat, and nobody ran after {k:him|her} with it.~{K} si {k:zapomněl|zapomněla} kabát. Nikdo za {k:ním|ní} s kabátem neběžel.`);
  more("TITLES", `
    A Quiet Evening at {P}~{P}: tichý večer
    The {N} That Knew Too Much~{N} a dvě lži
    Midnight at {P}~{P} o půlnoci
    The Last {N}~{N} na rozloučenou
    {P}: A Perfectly Ordinary Murder~{P}: docela obyčejná vražda
    The {A} {N} Mystery~Záhada jménem {A} {N}
    Death Came to {P}~{P}: smrt přišla na návštěvu
    Nine Lies and a {N}~{N} a devět lží`);
  more("TITLE_ADJ", `
    Heartless~Bezcitný|Bezcitná|Bezcitné|Bezcitné
    Ivory~Slonovinový|Slonovinová|Slonovinové|Slonovinové
    Clockwork~Mechanický|Mechanická|Mechanické|Mechanické
    Innocent-Looking~Nenápadný|Nenápadná|Nenápadné|Nenápadné
    Invisible~Neviditelný|Neviditelná|Neviditelné|Neviditelné
    Winter~Zimní|Zimní|Zimní|Zimní
    Expensive~Drahý|Drahá|Drahé|Drahé
    Bloodstained~Zakrvácený|Zakrvácená|Zakrvácené|Zakrvácené
    Reluctant~Zdráhavý|Zdráhavá|Zdráhavé|Zdráhavé
    Sealed~Zapečetěný|Zapečetěná|Zapečetěné|Zapečetěné
    Emerald~Smaragdový|Smaragdová|Smaragdové|Smaragdové
    Royal~Královský|Královská|Královské|Královské
    Dusty~Zaprášený|Zaprášená|Zaprášené|Zaprášené
    Misplaced~Zatoulaný|Zatoulaná|Zatoulané|Zatoulané
    Dishonest~Nepoctivý|Nepoctivá|Nepoctivé|Nepoctivé
    Moonlit~Měsíční|Měsíční|Měsíční|Měsíční
    Ruthless~Nemilosrdný|Nemilosrdná|Nemilosrdné|Nemilosrdné
    Laughing~Smějící se|Smějící se|Smějící se|Smějící se`);
  more("TITLE_NOUN", `
    Recipe~recept|0
    Handkerchief~kapesník|0
    Melody~melodie|1
    Feather~pero|2
    Wager~sázka|1
    Vow~přísaha|1
    Teacup~šálek|0
    Signature~podpis|0
    Staircase~schodiště|2
    Chandelier~lustr|0
    Suitcase~kufr|0
    Testament~závěť|1
    Riddle~hádanka|1
    Butterfly~motýl|0
    Coincidence~náhoda|1
    Dance~tanec|0
    Lullaby~ukolébavka|1
    Fingerprint~otisk|0
    Chessboard~šachovnice|1
    Goodbye~sbohem|2`);
  more("TIMES", `
    just as the last guest arrived~zrovna když dorazil poslední host
    at five past four in the morning~ve čtyři hodiny a pět minut ráno
    while the band was tuning up~zatímco si muzikanti ladili nástroje
    on the hour, as the clock struck six~přesně ve chvíli, kdy hodiny odbíjely šestou
    during a very long story about somebody's holiday~během nekonečného vyprávění o něčí dovolené
    before the ink on the contract was dry~dřív, než na smlouvě zaschl inkoust
    a moment after somebody said “what could go wrong?”~chvíli poté, co někdo řekl: „Co by se mohlo stát?“
    in the last minute of the old year~v poslední minutě starého roku
    at quarter to eight~ve tři čtvrtě na osm
    while everybody argued about who should pay~zatímco se všichni hádali, kdo to zaplatí
    during the shortest night of the year~během nejkratší noci v roce
    right after the first bite of cake~hned po prvním soustu dortu
    a little before the candles were lit~chvilku předtím, než se zapálily svíčky
    at sunset~při západu slunce
    in the pause between two songs~v pauze mezi dvěma písničkami
    on a Sunday, when nothing ever happens~v neděli, kdy se nikdy nic neděje
    at exactly one minute to nine~přesně minutu před devátou
    while somebody was sneezing~zrovna když někdo kýchal
    after the second round of coffee~po druhém kole kávy
    during an awkward silence~během trapného ticha`);
  more("SCENES", `
    someone has set all the clocks to the same wrong time~někdo nařídil všechny hodiny na stejný špatný čas
    a second victim has been reported, but it was only a coat~někdo ohlásil druhou oběť, ale byl to jen kabát
    the only photograph of the evening shows everyone with closed eyes~na jediné fotografii z večera mají všichni zavřené oči
    every glass has the same fingerprints on it~na všech skleničkách jsou stejné otisky
    the will has three different last pages~závěť má tři různé poslední stránky
    somebody has confessed already, but to a different crime~někdo se už přiznal, ale k úplně jinému zločinu
    the dog did nothing, and that is suspicious~pes neudělal vůbec nic a to je podezřelé
    there is a hidden passage and everyone pretends to be surprised~našla se tajná chodba a všichni dělají překvapené
    a wedding ring was found, and four people hid their hands~našel se snubní prsten a čtyři lidé schovali ruce
    the doors are locked and the key broke off in the lock~dveře jsou zamčené a klíč se zlomil v zámku
    somebody keeps moving the evidence a little to the left~někdo pořád posouvá důkazy o kousek doleva
    the police have sent a very young inspector and an apology~policie poslala velmi mladého inspektora a omluvu
    half of the wine cellar is missing as well~zmizela i polovina zásob vína
    a stranger was seen leaving, wearing the victim's hat~někdo viděl odcházet cizího člověka v klobouku oběti
    three suspects are related and none of them mentioned it~tři podezřelí jsou příbuzní a nikdo se o tom nezmínil
    the evening was supposed to end with a surprise~večer měl skončit překvapením
    the soup tasted of almonds, and there were no almonds in it~polévka chutnala po mandlích a žádné v ní nebyly
    a ransom note arrived for somebody who isn't missing~přišla žádost o výkupné za někoho, kdo se neztratil
    everyone has an alibi, and all the alibis are the same~všichni mají alibi a všechna jsou úplně stejná
    the victim had bought life insurance for everybody except one person~oběť pojistila všechny kromě jednoho člověka
    the seating plan was changed at the last minute~zasedací pořádek se změnil na poslední chvíli
    there are muddy footprints on the ceiling~na stropě jsou blátivé stopy
    an anonymous bouquet arrived an hour too early~o hodinu dřív, než měla, dorazila anonymní kytice
    somebody has eaten the evidence~důkazy někdo snědl
    the lawyer arrived before the doctor~právník dorazil dřív než doktor
    one of the suspects is taking notes for a novel~jeden z podezřelých si dělá poznámky do románu
    a trapdoor nobody knew about is open~jsou otevřená padací dvířka, o kterých nikdo nevěděl
    the victim left a list of suspects, and it was accurate~oběť po sobě nechala seznam podezřelých a sedí
    somebody burned a letter and forgot the envelope~někdo spálil dopis a zapomněl na obálku
    all the forks have disappeared~zmizely všechny vidličky
    the storm took the roof tiles and the last witness's courage~bouřka vzala pár tašek ze střechy a poslednímu svědkovi odvahu
    nobody can agree on what the victim's last words were~nikdo se neshodne na tom, jaká byla poslední slova oběti`);
  more("FOUND", `
    A half-eaten apple was turning brown beside the hand.~Vedle ruky hnědlo nakousnuté jablko.
    Someone had folded the victim's jacket very neatly.~Někdo oběti velmi pečlivě složil sako.
    The candles had burned down to exactly the same height.~Svíčky byly vyhořelé přesně do stejné výšky.
    There were two umbrellas and only one of them was dry.~Stály tam dva deštníky a jen jeden byl suchý.
    A love song was still stuck on the same line.~Milostná písnička se zasekla pořád na stejném verši.
    A button that belongs to nobody lay on the floor.~Na podlaze ležel knoflík, který nikomu nechybí.
    The last page of a letter said only “you were right”.~Na poslední stránce dopisu stálo jen „měl jsi pravdu“.
    The victim was smiling, which upset everybody.~Oběť se usmívala a to všechny vyděsilo nejvíc.
    A single playing card had been cut in half.~Někdo tam rozstřihl hrací kartu na dvě půlky.
    The ashtray held one very expensive cigar.~V popelníku ležel jeden velmi drahý doutník.
    Someone had stopped to wind the clock.~Někdo si dal tu práci a natáhl hodiny.
    A tooth was found. It is nobody's.~Našel se zub. Nikomu nepatří.
    The victim's shopping list ended with “be careful”.~Nákupní seznam oběti končil slovy „dávat si pozor“.
    An empty picture frame lay face down.~Prázdný rámeček na fotku ležel obráceně.
    There were rose petals, and every rose in the vase was whole.~Všude byly okvětní lístky, ale všechny růže ve váze byly celé.
    The victim had been carrying two different keys to the same door.~Oběť měla dva různé klíče od stejných dveří.
    A chess game had been left with white to win in one.~Zůstala tam rozehraná partie. Bílý mohl dát mat jedním tahem.
    One of the curtains had been tied with a shoelace.~Jeden závěs byl svázaný tkaničkou do bot.
    The tea had been poured for two.~Čaj byl nalitý pro dva.
    Whoever screamed did it in tune.~Křik byl velmi hlasitý a dokonale čistý.
    A tiny bell was tied to the victim's wrist.~Oběť měla na zápěstí uvázaný maličký zvoneček.
    The word “tomorrow” had been underlined three times in the notebook.~V zápisníku bylo třikrát podtržené slovo „zítra“.
    Somebody had been there before and left a tip.~Někdo tam byl dřív a nechal spropitné.
    The victim's spectacles were on upside down.~Oběť měla brýle nasazené vzhůru nohama.
    There was sand in the victim's pockets.~Oběť měla plné kapsy písku.
    A cake with one candle was still waiting.~Pořád tam čekal dort s jedinou svíčkou.
    A letter of resignation was found, written in someone else's hand.~Našla se výpověď psaná cizím rukopisem.
    The floor had been polished around the body.~Podlaha kolem těla byla čerstvě naleštěná.
    A trail of sugar led away and stopped.~Od těla vedla cestička z cukru a najednou končila.
    Everything was in order, and the victim never kept anything in order.~Všude byl pořádek. Oběť přitom byla známá nepořádkem.`);

  /* ---------- how it all ended, one line after the confession ---------- */
  more("EPILOGUES", `
    A week later everyone met again for the funeral, and nobody touched the punch.~Za týden se všichni sešli na pohřbu a nikdo se ani nedotkl punče.
    The case is now taught to young detectives, mostly as a warning.~O případu se dnes učí mladí detektivové. Hlavně jako o odstrašujícím příkladu.
    The weapon ended up in a museum, next to a very polite sign.~Vražedná zbraň skončila v muzeu vedle velmi zdvořilé cedulky.
    The newspapers printed the story and got every single name wrong.~Noviny o tom napsaly a spletly úplně všechna jména.
    {K} writes a letter every month. The spelling is improving.~{K} píše každý měsíc dopis. Pravopis se lepší.
    {V} got a bench with a small brass plate. The view is lovely.~Na památku tu teď stojí lavička s malou cedulkou: {V}. Je z ní krásný výhled.
    The missing half of the money was never found, and three people keep smiling.~Druhá půlka peněz se nikdy nenašla a tři lidé se pořád usmívají.
    Two of the suspects got married the following spring.~Dva z podezřelých se na jaře vzali.
    The film version changed the ending and the detective's haircut.~Ve filmové verzi změnili konec i detektivův účes.
    {K} was released early for good behaviour and bad singing.~{K} si nakonec {k:odseděl|odseděla} méně. Za dobré chování a příšerný zpěv.
    The room was repainted twice, and people still lower their voices in it.~Místnost dvakrát přemalovali a lidé v ní pořád mluví potichu.
    The detective was given a medal, a handshake and the bill.~Detektiv dostal medaili, podání ruky a účet.
    Everybody promised to stay in touch, and nobody did.~Všichni si slíbili, že zůstanou v kontaktu. Nikdo to nedodržel.
    The inheritance went to a home for elderly donkeys.~Dědictví připadlo domovu pro staré osly.
    A year later the anonymous letters started again.~Za rok začaly znovu chodit anonymní dopisy.
    {K}'s memoirs sold very well. The last chapter is missing.~Paměti, které {k:napsal|napsala} {K}, se výborně prodávají. Poslední kapitola chybí.
    The cat was adopted by the officer who had been bitten.~Kočku si nakonec vzal domů policista, kterého pokousala.
    The clock was repaired and has been four minutes fast ever since.~Hodiny opravili. Od té doby jdou o čtyři minuty napřed.
    Nobody ever explained the goose.~Tu husu nikdy nikdo nevysvětlil.
    The innocent ones still meet once a year and don't invite each other to the kitchen.~Nevinní se scházejí každý rok. Do kuchyně nikdo nechodí sám.
    The place reopened a month later, with a new carpet and a guided tour.~Za měsíc bylo zase otevřeno. S novým kobercem a komentovanou prohlídkou.
    {V}'s last letter arrived three days late. It began with “If you are reading this”.~Tři dny nato přišel dopis. Začínal slovy „Jestli tohle čtete“ a {v:podepsal|podepsala} ho {V}.
    The lawyer's invoice was the only thing that truly shocked everyone.~Skutečně všechny vyděsila až faktura od právníka.
    A small plaque marks the spot. Somebody keeps stealing it.~To místo označuje malá tabulka. Pořád ji někdo krade.
    The parrot was called as a witness and asked for a glass of water.~Papoušek vypovídal u soudu a řekl si o sklenici vody.
    {K} sent the detective a birthday card. It was signed “no hard feelings”.~{K} {k:poslal|poslala} detektivovi přání k narozeninám. Stálo v něm „bez urážky“.
    A perfect alibi turned up a year later in a coat pocket, neatly typed and never used.~Za rok se v kapse kabátu našlo dokonalé alibi. Úhledně napsané a nikdy nepoužité.
    The jury needed eleven minutes, ten of them for coffee.~Porotě to trvalo jedenáct minut. Deset z toho pila kávu.
    Someone finally returned the spoon.~Někdo konečně vrátil tu lžičku.
    The final report is two hundred pages long and ends with the word “anyway”.~Závěrečná zpráva má dvě stě stran a končí slovem „nicméně“.
    {V} had the last laugh: the will was written in invisible ink.~{V} se {v:smál|smála} naposled. Závěť byla psaná neviditelným inkoustem.
    The detective went home, slept for two days and did a sudoku.~Detektiv jel domů, dva dny spal a pak si dal sudoku.
    The house was sold to somebody who asked no questions.~Celé to místo koupil někdo, kdo se na nic neptal.
    Flowers still arrive every autumn. The card is always blank.~Každý podzim sem někdo posílá květiny. Kartička je vždycky prázdná.
    The case was closed, the file was lost and the tea was finally hot.~Případ byl uzavřen, spis se ztratil a čaj byl konečně teplý.
    They named a cocktail after {V}. It is rather bitter.~Pojmenovali po tom případu koktejl. Jmenuje se „{V}“ a je dost hořký.`);

  /* ---------- what people say when questioned ---------- */
  more("ODD", `
    Somebody was whistling, and it stopped far too suddenly.~Někdo si pískal a až moc náhle přestal.
    The lights flickered twice. I thought it was the bill.~Dvakrát bliklo světlo. Myslel{m:|a} jsem, že jde o účet za elektřinu.
    {O} was carrying a bag and wasn't carrying it later.~{O} {o:nesl|nesla} tašku. Později už ji {o:neměl|neměla}.
    A smell of burnt sugar. Nobody was cooking.~Cítil{m:|a} jsem připálený cukr. Nikdo přitom nevařil.
    I heard a door close very gently. People who close doors gently have a reason.~Slyšel{m:|a} jsem někoho velmi tiše zavřít dveře. Kdo zavírá tiše, ten k tomu má důvod.
    {O} apologised to me, and I still don't know what for.~{O} se mi {o:omluvil|omluvila} a já dodnes nevím za co.
    There was one more plate than people. I noticed because I was hungry.~Bylo tam o jeden talíř víc než lidí. Všiml{m:|a} jsem si toho, protože jsem {m:měl|měla} hlad.
    The clock struck, and somebody counted along out loud.~Odbíjely hodiny a někdo u toho nahlas počítal.
    {V} asked me for the time and wrote it down.~{V} se mě {v:zeptal|zeptala}, kolik je hodin, a {v:zapsal|zapsala} si to.
    Someone had wet hair. It wasn't raining.~Někdo měl mokré vlasy. Přitom nepršelo.
    {O} laughed, but there hadn't been a joke.~{O} se {o:zasmál|zasmála}. Jenže nikdo nic vtipného neřekl.
    I found a single earring. I still have it, if you want it.~Našel{m:|a} jsem jednu náušnici. Pořád ji mám, jestli ji chcete.
    Two people swapped coats. I thought it was a fashion.~Dva lidé si vyměnili kabáty. Myslel{m:|a} jsem, že je to teď moderní.
    {O} kept looking at the ceiling. So I looked too. Nothing.~{O} se pořád {o:díval|dívala} na strop. Tak jsem se {m:podíval|podívala} taky. Nic.
    A cork popped, and nobody was drinking.~Bouchla zátka a nikdo nic nepil.
    {V} hadn't touched the food, and {V} always touches the food.~{V} vůbec {v:nejedl|nejedla}. A to se nestává.
    There was a stranger's name in the guest book, in very familiar handwriting.~V knize hostů bylo cizí jméno, zato velmi povědomým písmem.
    Someone hummed a wedding march. Slowly.~Někdo si broukal svatební pochod. Pomalu.
    {O} washed {o:his|her} hands three times before dinner.~{O} si před jídlem třikrát {o:umyl|umyla} ruce.
    I saw a shadow. Then I saw it was mine. Then it moved.~Viděl{m:|a} jsem stín. Pak mi došlo, že je můj. A pak se pohnul.
    A chair was warm that should have been cold.~Jedna židle byla teplá, i když na ní nikdo neměl sedět.
    {V} gave me an envelope and said “not yet”. I suppose it's “now”.~{V} mi {v:dal|dala} obálku a {v:řekl|řekla}: „Ještě ne.“ Asi už je to teď.
    Somebody had moved the vase. I'm quite sensitive about vases.~Někdo posunul vázu. Na vázy jsem {m:citlivý|citlivá}.
    The dog barked at nothing, and then at {O}.~Pes štěkal do prázdna a potom na někoho. {O} {o:zčervenal|zčervenala}.
    There was a scratching noise. I told myself it was mice.~Něco tam škrábalo. Namluvil{m:|a} jsem si, že to jsou myši.
    {O} said good night at four in the afternoon.~{O} {o:řekl|řekla} dobrou noc. Byly čtyři hodiny odpoledne.
    I smelled perfume, a very expensive one, and heard very cheap shoes.~Ucítil{m:|a} jsem hodně drahý parfém a uslyšel{m:|a} hodně levné boty.
    Nothing at all. That's what was odd.~Vůbec nic. A právě to bylo divné.
    {V} was in a wonderful mood. I should have known.~{V} {v:měl|měla} skvělou náladu. To mě mělo varovat.
    A matchbox from a hotel that burned down years ago.~Krabička sirek z hotelu, který před lety vyhořel.
    Somebody asked me to swap seats. I'm glad I didn't.~Někdo si chtěl se mnou vyměnit místo. Jsem {m:rád|ráda}, že jsem to {m:neudělal|neudělala}.
    {O} had a bandage on the wrong hand in the evening.~{O} {o:měl|měla} ráno obvaz na levé ruce a večer na pravé.
    The candle went out, and there wasn't a draught.~Zhasla svíčka a nikde přitom netáhlo.
    I heard {V} say “you again”. I didn't hear an answer.~{V} {v:řekl|řekla}: „Zase vy?“ Odpověď jsem {m:neslyšel|neslyšela}.
    A small thing: there were no more olives. There had been hundreds.~Maličkost: došly olivy. Přitom jich byly stovky.
    Someone dropped a glass and didn't look surprised.~Někomu upadla sklenička a vůbec ho to nepřekvapilo.`);
  more("LEADS", `
    I'll tell you, but I'm not proud of it.~Povím vám to, ale pyšn{m:ý|á} na to nejsem.
    Of course I remember.~Samozřejmě si to pamatuju.
    You can check that.~To si můžete ověřit.
    Must I? Very well.~Musím? Tak prosím.
    I've been waiting for someone to ask.~Už čekám, kdy se mě na to někdo zeptá.
    Please don't tell my mother.~Hlavně to neříkejte mojí mamince.
    Honestly? Fine.~Upřímně? Tak jo.
    It's not a secret.~Žádné tajemství to není.
    One moment, I'm still in shock.~Moment, ještě jsem v šoku.
    I know how this sounds.~Vím, jak to zní.
    I've never told a lie before lunch.~Před obědem nikdy nelžu.
    On my honour.~Na mou čest.
    Easy question.~To je snadné.
    You look tired, so I'll be brief.~Vypadáte unaveně, takže stručně.
    I drew a little map, but I lost it.~Nakreslil{m:|a} jsem si plánek, ale ztratil{m:|a} jsem ho.
    Read it back to me afterwards, will you?~Potom mi to po sobě přečtěte, ano?
    I'd rather say it now than in court.~Radši to řeknu teď než u soudu.
    It all happened so fast, but this I know.~Všechno se to seběhlo rychle, ale tohle vím.
    If you insist.~Když na tom trváte.
    I may be nervous, but I'm accurate.~Jsem sice nervózní, zato přesn{m:ý|á}.`);
  more("LINKS", `
    {V} once parked across my drive for a whole summer.~{V} mi jednou celé léto {v:blokoval|blokovala} vjezd autem.
    We met at a pottery class. Our bowls never matched.~{p:Potkali|Potkaly} jsme se na keramice. Naše misky k sobě nikdy neladily.
    {V} read my palm and refused to tell me what it said.~{V} mi {v:četl|četla} z ruky a {v:nechtěl|nechtěla} říct, co tam je.
    I owe {V} everything. I was hoping to pay in instalments.~Za všechno vděčím jednomu člověku. {V} se to dozvěděl{v:|a} jako první.
    We shared a taxi in a storm and an umbrella ever since.~Kdysi jsme spolu za bouřky {p:jeli|jely} taxíkem. Od té doby máme společný deštník.
    {V} was the only one who laughed at my jokes. Out of pity, I now realise.~Mým vtipům se {v:smál|smála} jen {V}. Teď mi dochází, že ze soucitu.
    I sold {V} a horse. It was more of a pony.~{V} si ode mě {v:koupil|koupila} koně. Byl to spíš poník.
    We sat next to each other at a wedding. Neither of us knew the couple.~{p:Seděli|Seděly} jsme vedle sebe na svatbě. Novomanžele jsme ani jeden z nás {p:neznali|neznaly}.
    {V} was my landlord for a month and my enemy for ten years.~{V} mi měsíc {v:pronajímal|pronajímala} byt. Deset let jsme pak spolu {p:nemluvili|nemluvily}.
    I used to walk {V}'s dog. The dog deserved better.~Venčil{m:|a} jsem {v:jeho|její} psa. Ten pes si zasloužil někoho lepšího než {v:byl|byla} {V}.
    We were pen friends. In person it was a disappointment.~{p:Dopisovali|Dopisovaly} jsme si. Osobně to bylo zklamání.
    {V} proposed to me once. I'm still considering it.~{V} mě jednou {v:požádal|požádala} o ruku. Pořád si to rozmýšlím.
    We inherited half a boat each. Try sailing half a boat.~{p:Zdědili|Zdědily} jsme každý půlku lodi. Zkuste plout na půlce lodi.
    {V} fixed my piano. It now plays only sad songs.~{V} mi {v:spravil|spravila} klavír. Od té doby hraje jen smutné písničky.
    I was {V}'s understudy at school. I never got to go on.~Ve školním divadle jsem {m:zaskakoval|zaskakovala}. {V} nikdy {v:neonemocněl|neonemocněla}.
    {V} beat me at table tennis nineteen times in a row.~{V} mě devatenáctkrát za sebou {v:porazil|porazila} ve stolním tenise.
    We were on the same jury once. {V} voted guilty before the trial.~Jednou jsme spolu {p:seděli|seděly} v porotě. {V} {v:věděl|věděla} už před soudem, že je vinen.
    I lent {V} a ladder. That's how people disappear from your life.~{V} si ode mě {v:půjčil|půjčila} žebřík. Takhle vám lidé mizí ze života.
    {V} taught me everything I know about cheese.~Všechno, co vím o sýrech, mě {v:naučil|naučila} {V}.
    Our mothers were friends. We were not consulted.~Naše matky se kamarádily. Nás se nikdo neptal.
    {V} once returned my wallet. With a receipt.~{V} mi jednou {v:vrátil|vrátila} peněženku. I s účtenkou.
    We were neighbours in the theatre. {V} rustled.~{p:Měli|Měly} jsme vedle sebe předplatné v divadle. {V} {v:šustil|šustila} papírky.
    I wrote {V}'s speeches. The good parts.~Psal{m:|a} jsem {v:jeho|její} projevy. Ty dobré části. {V} si {v:dopisoval|dopisovala} zbytek.
    {V} and I had an agreement. I can't tell you what we agreed.~{V} a já jsme {p:měli|měly} dohodu. O čem, to vám říct nemůžu.
    I was in love with {V} for one Tuesday.~Jedno úterý jsem {m:byl|byla} do někoho {m:zamilovaný|zamilovaná}. {V} o tom {v:nevěděl|nevěděla}.
    {V} was my first customer and my first complaint.~{V} u mě {v:nakoupil|nakoupila} úplně jako první. A jako první si {v:stěžoval|stěžovala}.
    We were lost in a forest together for two days. I know how {V} snores.~Dva dny jsme spolu {p:bloudili|bloudily} v lese. {V} strašně {v:chrápal|chrápala}.
    {V} pretended not to know me. It was mutual.~{V} {v:dělal|dělala}, že mě nezná. Já taky.
    I bought {V}'s old house. There are still boxes in the attic.~Bydlím v domě, který mi {v:prodal|prodala} {V}. Na půdě jsou pořád krabice.
    We only ever met on stairs. We nodded very well.~{p:Potkávali|Potkávaly} jsme se jen na schodech. Zdravení nám šlo skvěle.`
    .replace("Za všechno vděčím jednomu člověku. {V} se to dozvěděl{v:|a} jako první.", "{V} mi {v:pomohl|pomohla} se vším. {m:Doufal|Doufala} jsem, že to můžu splácet po částech."));
  more("DOINGS", `
    Folding napkins into swans. Mine look like shoes.~Skládal{m:|a} jsem z ubrousků labutě. Moje vypadají jako boty.
    Apologising to a plant. It's a long story.~Omlouval{m:|a} jsem se kytce. To je na dlouho.
    Trying to look busy. It takes all my time.~Předstíral{m:|a} jsem, že mám práci. Zabralo mi to celý den.
    Looking for the salt. I found the pepper.~Hledal{m:|a} jsem sůl. Našel{m:|a} jsem pepř.
    Writing my will. It suddenly seemed sensible.~Sepisoval{m:|a} jsem závěť. Najednou mi to přišlo rozumné.
    Teaching myself to juggle. Two so far.~Učil{m:|a} jsem se žonglovat. Zatím se dvěma.
    Waiting for a sneeze that never came.~Čekal{m:|a} jsem na kýchnutí, které nepřišlo.
    Checking my pockets for my keys. All of them. Twice.~Hledal{m:|a} jsem po kapsách klíče. Po všech. Dvakrát.
    Winning an argument I lost in 2004.~Vyhrával{m:|a} jsem v hlavě hádku z roku 2004.
    Trying to get a stain out. It was gravy. You can test it.~Čistil{m:|a} jsem skvrnu. Od omáčky. Klidně si ji nechte prozkoumat.
    Watching a spider. It has a better work ethic than I do.~Pozoroval{m:|a} jsem pavouka. Je pracovitější než já.
    Rewriting my shopping list in alphabetical order.~Přepisoval{m:|a} jsem nákupní seznam podle abecedy.
    Choosing a new signature.~Vybíral{m:|a} jsem si nový podpis.
    Being quiet. I thought somebody would appreciate it.~Byl{m:|a} jsem potichu. Myslel{m:|a} jsem, že to někdo ocení.
    Practising saying no. I said yes to everything anyway.~Trénoval{m:|a} jsem, jak říkat ne. Stejně jsem na všechno {m:kývl|kývla}.
    Polishing my shoes with a banana. It works.~Leštil{m:|a} jsem si boty banánem. Funguje to.
    Working out who still owes me for lunch.~Počítal{m:|a} jsem, kdo mi ještě dluží za oběd.
    Untangling a necklace. It is a full-time job.~Rozmotával{m:|a} jsem řetízek. To je práce na plný úvazek.
    Making a list of people I trust. It's a short list.~Psal{m:|a} jsem seznam lidí, kterým věřím. Je krátký.
    Trying to remember a dream. You were in it, Detective.~Snažil{m:|a} jsem se vzpomenout na sen. Byl jste v něm i vy, detektive.
    Learning a card trick. Pick a card.~Učil{m:|a} jsem se karetní trik. Vyberte si kartu.
    Composing a complaint about the soup.~Sepisoval{m:|a} jsem stížnost na polévku.
    Drinking tea and thinking terrible thoughts about nobody in particular.~Pil{m:|a} jsem čaj a myslel{m:|a} na samé hrozné věci. O nikom konkrétním.
    Resting my eyes. Not sleeping. Resting.~Měl{m:|a} jsem zavřené oči. Nespal{m:|a} jsem. Odpočíval{m:|a} jsem.
    Trying on a hat in my imagination.~V duchu jsem si {m:zkoušel|zkoušela} klobouky.
    Feeding a pigeon that turned out to be a statue.~Krmil{m:|a} jsem holuba. Pak se ukázalo, že je to soška.
    Reading the instructions. Somebody has to.~Četl{m:|a} jsem návod. Někdo to dělat musí.
    Building a tower out of sugar cubes. It fell when I heard the scream.~Stavěl{m:|a} jsem věž z kostek cukru. Spadla, když se ozval křik.
    Memorising a poem for somebody who isn't here.~Učil{m:|a} jsem se nazpaměť básničku pro někoho, kdo tu není.
    Deciding what to have for breakfast tomorrow.~Rozmýšlel{m:|a} jsem si zítřejší snídani.`);
  more("GOSSIP", `
    {O} hums funeral marches. Always has.~{O} si odjakživa brouká smuteční pochody.
    {O} asked me how long a person can hold a grudge. I said it depends.~{O} se mě {o:zeptal|zeptala}, jak dlouho se dá na někoho zlobit. Prý to potřebuje vědět přesně.
    {O} has never lost at poker, and never explains why.~{O} nikdy {o:neprohrál|neprohrála} poker a nikdy neřekne proč.
    {O} folds the corners of library books. A person like that is capable of anything.~{O} ohýbá rohy v knihách z knihovny. Takový člověk je schopný všeho.
    If {O} is innocent, I'm a flamingo.~Jestli je {O} bez viny, tak já jsem plameňák.
    {O} was very kind to {V} this week. That was new.~{O} se k oběti celý týden {o:choval|chovala} mile. To bylo něco nového.
    {O} knows how to pick a lock. It was very useful at Christmas.~{O} umí otevřít zámek sponkou. O Vánocích se to hodilo.
    I don't suspect {O}. I just count {o:his|her} knives.~{O} u mě podezření nevzbuzuje. Jen mi jeden nůž chybí.
    {O} paid all {o:his|her} debts yesterday. Who does that?~{O} včera {o:zaplatil|zaplatila} všechny dluhy. Kdo to dělá?
    {O} told three people three different birthdays.~{O} {o:řekl|řekla} třem lidem tři různá data narození.
    Nobody has ever seen {O} and a clear conscience in the same room.~{O} a čisté svědomí? Ty dva jsem spolu nikdy {m:neviděl|neviděla}.
    {O} sleeps with the light on. Ask yourself why.~{O} spí při rozsvíceném světle. Zeptejte se sami sebe proč.
    {O} is my best friend, so I can tell you: watch {o:him|her}.~{O} a já jsme nejlepší přátelé, takže vám to říct můžu: dávejte si pozor.
    {O} threw something into the fire. It might have been a tissue. It might not.~{O} {o:hodil|hodila} něco do ohně. Možná kapesník. Možná ne.
    {O} said that {V} would “get a surprise”. I assumed it was a cake.~{O} {o:říkal|říkala}, že oběť čeká překvapení. Myslel{m:|a} jsem, že dort.
    {O} reads the last page of detective novels first. I rest my case.~{O} čte v detektivkách nejdřív poslední stránku. Víc říkat nemusím.
    {O} was the only one who didn't scream. Too polite, perhaps.~{O} jako jediný člověk {o:nekřičel|nekřičela}. Možná ze slušnosti.
    You didn't hear it from me, but {O} collects locks of hair.~Ode mě to nemáte, ale {O} sbírá prameny vlasů.
    {O} and {V} used to be inseparable. Then came the business with the parrot.~{O} a {V} bývali nerozluční. Pak přišla ta věc s papouškem.
    {O} makes excellent jam. It's the only thing I'm sure of.~{O} dělá výbornou marmeládu. To je jediné, co vím jistě.
    {O} always sits facing the door.~{O} si vždycky sedá čelem ke dveřím.
    I think {O} is protecting somebody. Possibly {o:himself|herself}.~Myslím, že {O} někoho kryje. Možná {o:sám|sama} sebe.
    {O} has two surnames and uses the one that suits.~{O} má dvě příjmení a používá to, které se zrovna hodí.
    {O} wrote a poem about revenge. It rhymed “knife” with “life”.~{O} {o:napsal|napsala} básničku o pomstě. A docela dobrou.
    {O} wouldn't dare. {O} doesn't even return soup.~{O} by se {o:neodvážil|neodvážila}. Vždyť ani nedokáže vrátit studenou polévku.
    I once saw {O} smile at a tax form.~{O} se jednou {o:usmíval|usmívala} nad daňovým přiznáním. Na vlastní oči jsem to {m:viděl|viděla}.
    {O} says {o:he|she} has never met {V}. There's a photograph of them on a tandem.~{O} tvrdí, že oběť vůbec {o:neznal|neznala}. Existuje přitom společná fotka na tandemu.
    {O} offered me money to say nothing. So I'm saying nothing. About {O}.~{O} mi {o:nabídl|nabídla} peníze za mlčení. Takže mlčím.
    {O} is too obvious. Which is exactly what {o:he|she} wants.~{O} je až moc podezřel{o:ý|á}. A přesně to má být ten trik.
    Everyone is looking at {O}. I'd look at whoever isn't.~Všichni teď sledují, co dělá {O}. Já bych si všímal{m:|a} toho, kdo ne.`);
  more("NERVES", `
    I hum when I lie, and I'm not humming.~Když lžu, tak si broukám. A nebroukám si.
    I borrowed this coat. The owner doesn't know.~Ten kabát je půjčený. Majitel o tom neví.
    Only my age, and only by a decade.~Jenom věk. A jenom o deset let.
    I voted for myself. Twice.~Hlasoval{m:|a} jsem {m:sám|sama} pro sebe. Dvakrát.
    I told everybody I had read the book.~Řekl{m:|a} jsem všem, že jsem tu knihu četl{m:|a}.
    A small debt, a large appetite and one parking ticket.~Malý dluh, velkou chuť k jídlu a jednu pokutu za parkování.
    That stain is jam. Please don't look at me like that.~Ta skvrna je od marmelády. Nekoukejte se na mě tak.
    I gave a false name at the bakery. It was easier to spell.~V pekárně jsem {m:udal|udala} falešné jméno. Líp se hláskuje.
    My diet. Look in my left pocket.~Dietu. Podívejte se mi do levé kapsy.
    I'm wearing somebody else's name badge.~Mám na sobě cizí jmenovku.
    I once kept too much change. I think about it every night.~Jednou mi vrátili víc, než měli. Myslím na to každou noc.
    I cannot stand the ambassador's music. There, it's out.~Nesnáším jazz. Tak, a je to venku.
    I've never understood the rules of bridge, and it's too late to ask.~Nikdy jsem {m:nepochopil|nepochopila} pravidla bridže a teď už je pozdě se ptát.
    There is a hamster in this story. That's all I'll say.~V tomhle příběhu hraje roli křeček. Víc neřeknu.
    I practise my autograph. Just in case.~Trénuju si autogram. Co kdyby.
    I kept a secret for somebody, and I've forgotten what it was.~Slíbil{m:|a} jsem někomu, že něco nepovím. Už nevím co.
    I'm on the run from a book club.~Jsem na útěku před čtenářským kroužkem.
    I don't like the detective's moustache. Sorry.~Nelíbí se mi, jak si píšete ty poznámky. Promiňte.
    My medal is from a fancy-dress shop.~Ta medaile je z půjčovny kostýmů.
    I'm a vegetarian with one exception. It was a sausage.~Jsem vegetarián{m:|ka} s jedinou výjimkou. Byla to klobása.
    I have never been to Paris. I've been talking about it for years.~Nikdy jsem {m:nebyl|nebyla} v Paříži. Vyprávím o ní už léta.
    I know who took the spoons. I won't say. They're lovely spoons.~Vím, kdo bere lžičky. Neřeknu to. Jsou moc hezké.
    My brother is a policeman. I'm the family disappointment.~Bratr je policista. Já jsem rodinné zklamání.
    I answered an advertisement. I'm still not sure for what.~Přihlásil{m:|a} jsem se na inzerát. Dodnes nevím na jaký.
    I cheat at patience, and I still lose.~Podvádím v pasiánsu. A stejně prohrávám.
    I'm hiding the fact that I'm enjoying this.~Skrývám, že mě tohle docela baví.`
    .replace("I cannot stand the ambassador's music. There, it's out.", "I cannot stand jazz. There, it's out.").replace("I don't like the detective's moustache. Sorry.", "I don't like the way you take notes. Sorry."));

  /* revealed at the end: what the innocent ones were so nervous about */
  more("SECRETS", `
    {S} had been teaching the parrot to swear.~{S} {s:učil|učila} papouška sprostá slova.
    {S} had written both sides of a famous love correspondence.~{S} {s:psal|psala} obě strany jedné slavné milostné korespondence.
    {S} was colour-blind and had identified the wrong scarf with great confidence.~{S} {s:nerozeznával|nerozeznávala} barvy a s velkou jistotou {s:popsal|popsala} špatnou šálu.
    {S} had been putting the clocks forward to get home earlier.~{S} si {s:přetáčel|přetáčela} hodiny, aby {s:mohl|mohla} dřív domů.
    {S} had pawned the family silver and replaced it with chocolate coins.~{S} {s:zastavil|zastavila} rodinné stříbro a {s:vyměnil|vyměnila} ho za čokoládové mince.
    {S} had a tunnel. It led to a bakery.~{S} {s:měl|měla} tajný tunel. Vedl do pekárny.
    {S} had been married the whole time, to the caterer.~{S} {s:měl|měla} tajnou svatbu. S někým z kuchyně.
    {S} had sold tickets to an event that didn't exist.~{S} {s:prodával|prodávala} vstupenky na akci, která neexistuje.
    {S} was the real owner of the famous moustache cup.~{S} {s:schovával|schovávala} hrnek, který všichni hledají od Vánoc.
    {S} had been answering an agony column under eleven different names.~{S} {s:psal|psala} do poradny v časopise pod jedenácti jmény.
    {S} had won an award for a dish made by somebody's grandmother.~{S} {s:dostal|dostala} cenu za jídlo, které uvařila něčí babička.
    {S} had never actually been invited.~{S} vůbec {s:neměl|neměla} pozvánku.
    {S} was training for a world record in standing still.~{S} {s:trénoval|trénovala} na světový rekord ve stání bez hnutí.
    {S} had forged a doctor's note to get out of a karaoke evening.~{S} si {s:padělal|padělala} omluvenku od lékaře, aby {s:nemusel|nemusela} na karaoke.
    {S} had been hiding a rather large turtle.~{S} {s:ukrýval|ukrývala} poměrně velkou želvu.
    {S} was three chapters into a spy novel and had started living it.~{S} {s:četl|četla} špionážní román a {s:začal|začala} podle něj žít.
    {S} had swapped all the place cards to sit next to somebody.~{S} {s:přeházel|přeházela} jmenovky na stole, aby {s:seděl|seděla} vedle někoho konkrétního.
    {S} had been thrown out of a choir and told nobody.~{S} {s:musel|musela} odejít ze sboru a nikomu to {s:neřekl|neřekla}.
    {S} had been saving to buy {V} a present. It is still wrapped.~{S} {s:šetřil|šetřila} na dárek. {V} už ho nerozbalí.
    {S} had eaten the wax fruit and was waiting to see what happened.~{S} {s:snědl|snědla} ozdobné ovoce z vosku a {s:čekal|čekala}, co se stane.
    {S} was the heir to a very small kingdom.~{S} má nárok na trůn velmi malého království.
    {S} had been sending postcards from places never visited.~{S} {s:posílal|posílala} pohlednice z míst, kde nikdy {s:nebyl|nebyla}.
    {S} had broken the piano with a sandwich.~{S} {s:rozbil|rozbila} klavír. Chlebíčkem.
    {S} had a second family, but it was only cats.~{S} {s:měl|měla} druhou rodinu. Šest koček.
    {S} had proposed to three people that week and was hoping for a no.~{S} ten týden {s:požádal|požádala} o ruku tři lidi a {s:doufal|doufala}, že všichni odmítnou.
    {S} was writing down everyone's best lines for a play.~{S} si {s:zapisoval|zapisovala} hlášky ostatních do divadelní hry.
    {S} had buried a time capsule and forgotten where.~{S} {s:zakopal|zakopala} časovou schránku a {s:zapomněl|zapomněla} kam.
    {S} had been learning the detective's job by correspondence course.~{S} {s:dělal|dělala} dálkový kurz pro detektivy. A {s:neudělal|neudělala} zkoušku.
    {S} had a wooden leg to stand on, and it was full of toffees.~{S} {s:nosil|nosila} v botách schované karamely.
    {S} had been the voice on the speaking clock.~{S} kdysi {s:hlásil|hlásila} přesný čas do telefonu.
    {S} had accidentally joined two rival societies on the same day.~{S} se omylem {s:přihlásil|přihlásila} do dvou znepřátelených spolků v jeden den.
    {S} had won the village cake contest with a shop-bought cake.~{S} {s:vyhrál|vyhrála} soutěž o nejlepší dort s kupovaným dortem.`
    .replace("{S} had a wooden leg to stand on, and it was full of toffees.", "{S} had been hiding toffees in both shoes.").replace("{S} was the real owner of the famous moustache cup.", "{S} had been hiding the mug that everyone had been looking for since Christmas."));
  more("CARRY", `
    a teaspoon with someone else's crest~lžička s cizím erbem
    a tape measure~krejčovský metr
    a glass eye, brown~hnědé skleněné oko
    a bus pass in another name~průkazka na cizí jméno
    a bag of birdseed~sáček ptačího zobu
    a broken pair of spectacles~rozbité brýle
    a wedding invitation with one name crossed out~svatební oznámení s jedním škrtnutým jménem
    two left gloves~dvě levé rukavice
    a tuning fork~ladička
    a small jar of honey~sklenička medu
    a pebble with a face drawn on it~oblázek s nakresleným obličejem
    an old theatre mask, folded~složená papírová maska
    a chess piece: the black bishop~šachová figurka: černý střelec
    a bent hairpin~ohnutá vlásenka
    a foreign banknote, torn in half~cizí bankovka roztržená napůl
    a miniature dictionary~miniaturní slovník
    a paper crown~papírová koruna
    a recipe for plum jam~recept na švestková povidla
    a train whistle~výpravčí píšťalka
    a nearly empty bottle of ink~skoro prázdná lahvička inkoustu
    a ribbon for second place~stužka za druhé místo
    three walnuts~tři vlašské ořechy
    an unpaid restaurant bill~nezaplacený účet z restaurace
    a bookmark made of lace~krajková záložka do knihy
    a pair of false eyelashes~umělé řasy
    a list of everybody's birthdays~seznam všech narozenin
    a tiny padlock without a key~maličký zámek bez klíče
    a poem about a fish~báseň o rybě
    a spare button for a coat nobody owns~náhradní knoflík od neznámého kabátu
    a potato~brambora
    a child's drawing of a dragon~dětský obrázek draka
    a snail shell~ulita
    a very sharp pencil~velmi ostrá tužka
    a cork from an expensive bottle~zátka z drahé láhve`);
})(typeof globalThis !== "undefined" ? globalThis : window);
