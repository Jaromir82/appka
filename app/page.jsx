'use client';
import { useState } from 'react';

const CJ_GROUPS = [
  {
    nazev: 'Porozumění textu 1',
    text: 'Honza a Markéta se vydali na výlet do lesa. Markéta šla rychleji, ale Honza znal cestu lépe. Dohodli se, že Markéta bude čekat vždy na každé křižovatce. Nakonec dorazili k jezírku dříve, než čekali, protože Honza zvolil kratší stezku, o které Markéta nevěděla.',
    questions: [
      {
        id: 'cj1',
        body: 2,
        typ: 'ano_ne',
        zadani: 'Rozhodněte o každém tvrzení (ANO/NE).',
        podulogy: [
          {
            text: 'Markéta chodila rychleji než Honza.',
            spravne: 'ANO',
            proc: 'Text říká přímo: Markéta šla rychleji.',
          },
          {
            text: 'Honza neznal žádnou zkratku k jezírku.',
            spravne: 'NE',
            proc: 'Opak — Honza zvolil kratší stezku, tedy zkratku znal.',
          },
          {
            text: 'Dohodli se, že se budou potkávat na křižovatkách.',
            spravne: 'ANO',
            proc: 'Text říká: Markéta bude čekat vždy na každé křižovatce.',
          },
          {
            text: 'Dorazili k jezírku později, než původně plánovali.',
            spravne: 'NE',
            proc: 'Dorazili dříve, než čekali — ne později.',
          },
        ],
        tip: 'Pozor na slova jen, vždy, nikdy, žádný — CERMAT testuje přesnost tvrzení vůči textu.',
      },
      {
        id: 'cj2',
        body: 1,
        typ: 'vyber',
        zadani: 'Proč dorazili k jezírku dříve, než čekali?',
        moznosti: [
          'A) Markéta šla velmi rychle.',
          'B) Honza zvolil kratší cestu, kterou Markéta neznala.',
          'C) Přestali čekat na křižovatkách.',
          'D) Les byl menší, než čekali.',
        ],
        spravne: 'B',
        vysvetleni: {
          A: 'Markéta sice šla rychle, ale to není příčina příchodu dříve.',
          B: 'Správně! Text říká přímo: Honza zvolil kratší stezku, o které Markéta nevěděla.',
          C: 'O zastavení čekání text nic neříká.',
          D: 'Velikost lesa text nezmiňuje.',
        },
        tip: 'Správná odpověď musí vyplývat přímo z textu.',
      },
    ],
  },
  {
    nazev: 'Porozumění textu 2',
    text: 'Tereza dostala k narozeninám psa. Jmenoval se Fík a byl to malý hnědý jezevčík. Zpočátku byl velmi plachý a schovával se pod postelí. Po několika dnech si ale zvykl a začal Terezu všude následovat. Maminka říkala, že Fík je nejlepší dárek, který Tereza kdy dostala.',
    questions: [
      {
        id: 'cj3',
        body: 2,
        typ: 'ano_ne',
        zadani: 'Rozhodněte o každém tvrzení (ANO/NE).',
        podulogy: [
          {
            text: 'Fík byl od začátku velmi přátelský.',
            spravne: 'NE',
            proc: 'Text říká opak: Zpočátku byl velmi plachý a schovával se pod postelí.',
          },
          {
            text: 'Fík je jezevčík.',
            spravne: 'ANO',
            proc: 'Text přímo uvádí: malý hnědý jezevčík.',
          },
          {
            text: 'Tereza dostala Fíka jako narozeninový dárek.',
            spravne: 'ANO',
            proc: 'Text říká: Tereza dostala k narozeninám psa.',
          },
          {
            text: 'Maminka si Fíka oblíbila více než Tereza.',
            spravne: 'NE',
            proc: 'Text to netvrdí — jen cituje maminčin výrok o dárku.',
          },
        ],
        tip: 'Pozor na slova zpočátku, po několika dnech — text popisuje vývoj v čase.',
      },
      {
        id: 'cj4',
        body: 1,
        typ: 'vyber',
        zadani: 'Co bylo příčinou toho, že Fík přestal být plachý?',
        moznosti: [
          'A) Tereza ho naučila triky.',
          'B) Maminka se o něj začala více starat.',
          'C) Uplynulo několik dní a zvykl si.',
          'D) Dostal nové hračky.',
        ],
        spravne: 'C',
        vysvetleni: {
          A: 'O učení triků text nic neříká.',
          B: 'Text nezmiňuje změnu maminčiny péče.',
          C: 'Správně! Po několika dnech si ale zvykl — příčinou byl čas a adaptace.',
          D: 'O hračkách text nic neříká.',
        },
        tip: 'Odpověď hledej přímo v textu — ne v logickém odhadu.',
      },
    ],
  },
  {
    nazev: 'Porozumění textu 3 — informační',
    text: 'Kakaovník je tropický strom, který roste v oblastech blízko rovníku. Jeho plody — kakaové boby — jsou surovinou pro výrobu čokolády. Sklizeň probíhá dvakrát ročně. Kakaovník začíná plodit teprve ve věku pěti až osmi let a může produkovat plody až sto let. Největšími pěstiteli kakaa jsou dnes Pobřeží slonoviny a Ghana.',
    questions: [
      {
        id: 'cj5',
        body: 2,
        typ: 'ano_ne',
        zadani: 'Rozhodněte o každém tvrzení (ANO/NE).',
        podulogy: [
          {
            text: 'Kakaovník roste v tropickém podnebí.',
            spravne: 'ANO',
            proc: 'Text říká: tropický strom, který roste v oblastech blízko rovníku.',
          },
          {
            text: 'Kakaové boby se sklízejí jednou ročně.',
            spravne: 'NE',
            proc: 'Text říká: Sklizeň probíhá dvakrát ročně.',
          },
          {
            text: 'Kakaovník může plodit více než padesát let.',
            spravne: 'ANO',
            proc: 'Text říká: může produkovat plody až sto let — to je více než padesát.',
          },
          {
            text: 'Největším pěstitelem kakaa je Brazílie.',
            spravne: 'NE',
            proc: 'Text uvádí Pobřeží slonoviny a Ghanu — Brazílie zmíněna není.',
          },
        ],
        tip: 'U informačních textů sleduj přesná čísla a fakta. Pozor na záměny (jednou/dvakrát, padesát/sto).',
      },
    ],
  },
  {
    nazev: 'Pravopis — správnost vět',
    text: null,
    questions: [
      {
        id: 'cj6',
        body: 2,
        typ: 'ano_ne',
        zadani: 'Rozhodněte, zda je každá věta pravopisně správně (ANO/NE).',
        podulogy: [
          {
            text: 'Na zahradě rostly ohromné slunečnice a vysoké topoly.',
            spravne: 'ANO',
            proc: 'Vše správně.',
          },
          {
            text: 'Výletníci obdivovali prosluněnné údolí pod kopcem.',
            spravne: 'NE',
            proc: 'prosluněnné je chybně — správně prosluněné (jen jedno n).',
          },
          {
            text: 'Každý z nás má rád sladké pečivo, obzvlášť koláče.',
            spravne: 'ANO',
            proc: 'Vše správně.',
          },
          {
            text: 'Příští týden pojedeme na výlet do Českého ráje.',
            spravne: 'ANO',
            proc: 'Správně — Český ráj je vlastní jméno, velké C.',
          },
        ],
        tip: 'CERMAT testuje zdvojené hlásky, i/y, předpony s-/z-, psaní velkých písmen.',
      },
      {
        id: 'cj7',
        body: 1,
        typ: 'vyber',
        zadani: 'Která věta NENÍ pravopisně správně?',
        moznosti: [
          'A) Starý strýc Bedřich sbíral houby v lesích.',
          'B) Popálená kůže na lýtku se dítěti zahojila.',
          'C) Žáci museli dvakrát oběhnout hřiště.',
          'D) Sousedovic Anička dostala k narozeninám brusle.',
        ],
        spravne: 'D',
        vysvetleni: {
          A: 'Správně.',
          B: 'Správně.',
          C: 'Správně.',
          D: 'Správně je sousedovic s malým s — přivlastňovací přídavné jméno se nepíše s velkým S.',
        },
        tip: 'Hledej chybu systematicky v každé větě.',
      },
    ],
  },
  {
    nazev: 'Pravopis — předpony S-/Z- a i/y',
    text: null,
    questions: [
      {
        id: 'cj8',
        body: 1,
        typ: 'vyber',
        zadani: 'Která věta má předponu S- nebo Z- napsanou správně?',
        moznosti: [
          'A) Žák zložil těžkou zkoušku.',
          'B) Bratr skopl vázu ze stolu.',
          'C) Maminka zbalila kufr rychle.',
          'D) Pes zběhl ze dvora.',
        ],
        spravne: 'B',
        vysvetleni: {
          A: 'Zložil — chybně, správně složil (s- = dohromady, dolů).',
          B: 'Správně! Skopl — s- (dolů, pryč).',
          C: 'Zbalila — chybně, správně sbalila (s- = dohromady).',
          D: 'Zběhl — správně, z- = pohyb pryč. Ale tato věta neobsahuje chybu — otázka se ptá na S-, D je správně napsaná věta se Z-.',
        },
        tip: 'S- = pohyb dolů nebo dohromady (složit, sbalit). Z- = změna stavu nebo pohyb pryč (ztratit, zběhnout).',
      },
      {
        id: 'cj9',
        body: 2,
        typ: 'ano_ne',
        zadani: 'Rozhodněte, zda je každá věta pravopisně správně (ANO/NE).',
        podulogy: [
          {
            text: 'Mladí hoši hráli celé odpoledne fotbal.',
            spravne: 'ANO',
            proc: 'Hoši (vzor předseda) a mladí (mužský rod životný mn.č.) — obojí správně.',
          },
          {
            text: 'Malý psi štěkali na kolemjdoucího.',
            spravne: 'NE',
            proc: 'Malý — chybně, přídavné jméno v shodě s psi musí být malí (mužský rod životný mn.č.).',
          },
          {
            text: 'Chlapci si koupili nové míče.',
            spravne: 'ANO',
            proc: 'Chlapci (vzor předseda), míče — vše správně.',
          },
          {
            text: 'Staří rybáři čekali na rybi.',
            spravne: 'NE',
            proc: 'Rybi — chybně, správně ryby (ženský rod, vzor žena, 4. pád mn.č.).',
          },
        ],
        tip: 'Přídavná jména mužského rodu životného v množném čísle mají -í (mladí, malí, staří).',
      },
    ],
  },
  {
    nazev: 'Pravopis — chyby v textu',
    text: 'Minulý víkend jsme jeli s rodičí na výlet do Krkonoš. Počasí bylo nádherné — slunečno a bez vítru. Navštívili jsme muzeum v Jilemnici, kde jsme se dozvěděli mnoho zajímavého o historii tohoto kraje.',
    questions: [
      {
        id: 'cj10',
        body: 2,
        typ: 'vyber',
        zadani:
          'V textu jsou dvě pravopisné chyby. Která dvojice slov je napsána chybně?',
        moznosti: [
          'A) rodičí, vítru',
          'B) nádherné, Jilemnici',
          'C) navštívili, historii',
          'D) slunečno, kraje',
        ],
        spravne: 'A',
        vysvetleni: {
          A: 'Správně! Rodičí — chybně, správně rodiči (7. pád: s rodiči). Vítru — chybně, správně větru (podst. jm. vítr, 2. pád).',
          B: 'Nádherné i Jilemnici jsou správně.',
          C: 'Navštívili i historii jsou správně.',
          D: 'Slunečno i kraje jsou správně.',
        },
        tip: 'Hledej chyby v pádech podstatných jmen a v kořenech slov (vítr → větru, ne vítru).',
      },
    ],
  },
  {
    nazev: 'Slovní druhy — určování',
    text: 'Výraz typu A: i bez kontextu lze určit slovní druh (stromy je vždy podst. jméno). Výraz typu B: bez kontextu nelze určit slovní druh (stát může být podst. jméno nebo sloveso).',
    questions: [
      {
        id: 'cj11',
        body: 1,
        typ: 'vyber',
        zadani: 'Který výraz je vždy příslovcem i bez kontextu — tedy typ A?',
        moznosti: ['A) světlo', 'B) rychle', 'C) jít', 'D) mladý'],
        spravne: 'B',
        vysvetleni: {
          A: 'Světlo může být podstatné i přídavné jméno — typ B.',
          B: 'Správně! Rychle je vždy příslovce způsobu — typ A.',
          C: 'Jít je vždy sloveso.',
          D: 'Mladý je vždy přídavné jméno.',
        },
        tip: 'Příslovce způsobu končí na -e/-ě a odpovídají na otázku JAK?',
      },
      {
        id: 'cj12',
        body: 2,
        typ: 'ano_ne',
        zadani:
          'Věta: Stará kniha ležela na polici a nikdo ji nečetl.\n\nRozhodněte (ANO/NE):',
        podulogy: [
          {
            text: 'Stará je přídavné jméno.',
            spravne: 'ANO',
            proc: 'Stará vyjadřuje vlastnost podstatného jména kniha.',
          },
          {
            text: 'Ležela je podstatné jméno.',
            spravne: 'NE',
            proc: 'Ležela vyjadřuje děj — je to sloveso.',
          },
          {
            text: 'Nikdo je zájmeno.',
            spravne: 'ANO',
            proc: 'Nikdo je záporné zájmeno — zastupuje podstatné jméno.',
          },
          {
            text: 'Na je příslovce.',
            spravne: 'NE',
            proc: 'Na je předložka — pojí se s pádem (na polici = 6. pád).',
          },
        ],
        tip: 'Předložky (na, v, do, od) se vždy pojí s pádem. Příslovce stojí samostatně.',
      },
      {
        id: 'cj13',
        body: 1,
        typ: 'vyber',
        zadani: 'Které slovo je ve větě Tiše jsem otevřel okno příslovcem?',
        moznosti: ['A) jsem', 'B) otevřel', 'C) tiše', 'D) okno'],
        spravne: 'C',
        vysvetleni: {
          A: 'Jsem je pomocné sloveso.',
          B: 'Otevřel je sloveso — vyjadřuje děj.',
          C: 'Správně! Tiše říká JAK jsem otevřel — příslovce způsobu.',
          D: 'Okno je podstatné jméno.',
        },
        tip: 'Příslovce odpovídají na otázky: JAK? (tiše), KDE? (venku), KDY? (dnes).',
      },
    ],
  },
  {
    nazev: 'Větné členy',
    text: null,
    questions: [
      {
        id: 'cj14',
        body: 2,
        typ: 'ano_ne',
        zadani:
          'Věta: Malá Eliška kreslila celé odpoledne barevné obrázky.\n\nRozhodněte (ANO/NE):',
        podulogy: [
          {
            text: 'Eliška je podmět věty.',
            spravne: 'ANO',
            proc: 'Podmět = kdo/co koná děj. Kdo kreslila? Eliška.',
          },
          {
            text: 'Kreslila je přísudek věty.',
            spravne: 'ANO',
            proc: 'Přísudek = sloveso vyjadřující děj. Co dělala? Kreslila.',
          },
          {
            text: 'Celé odpoledne je předmět věty.',
            spravne: 'NE',
            proc: 'Celé odpoledne vyjadřuje KDY — příslovečné určení času, ne předmět.',
          },
          {
            text: 'Barevné obrázky je příslovečné určení.',
            spravne: 'NE',
            proc: 'Barevné obrázky odpovídá na otázku CO kreslila? — je to předmět.',
          },
        ],
        tip: 'Předmět odpovídá na pádové otázky (co? koho?). Příslovečné určení říká KDE, KDY, JAK, PROČ.',
      },
      {
        id: 'cj15',
        body: 1,
        typ: 'vyber',
        zadani:
          'Ve větě Babička upekla pro vnouče buchtu je spojení pro vnouče:',
        moznosti: [
          'A) Předmět',
          'B) Přívlastek',
          'C) Příslovečné určení účelu',
          'D) Příslovečné určení místa',
        ],
        spravne: 'C',
        vysvetleni: {
          A: 'Předmět = co upekla? Buchtu.',
          B: 'Přívlastek rozvíjí podstatné jméno.',
          C: 'Správně! Pro vnouče říká PROČ/PRO KOHO — příslovečné určení účelu.',
          D: 'Příslovečné určení místa říká KDE.',
        },
        tip: 'Pro koho / za jakým účelem = příslovečné určení účelu.',
      },
    ],
  },
  {
    nazev: 'Stavba věty',
    text: null,
    questions: [
      {
        id: 'cj16',
        body: 2,
        typ: 'ano_ne',
        zadani:
          'Posuzujte tři věty:\nBabičce se líbí zahrada. Vypěstovala tam rajčata, okurky a salát. Každé ráno ji zalévá, protože ji to baví.\n\nRozhodněte (ANO/NE):',
        podulogy: [
          {
            text: 'První věta je věta jednoduchá.',
            spravne: 'ANO',
            proc: 'Babičce se líbí zahrada — jeden přísudek, jedna věta.',
          },
          {
            text: 'Druhá věta je souvětí.',
            spravne: 'NE',
            proc: 'Výčet předmětů (rajčata, okurky, salát) — stále jen jeden přísudek. Není to souvětí!',
          },
          {
            text: 'Třetí věta je souvětí.',
            spravne: 'ANO',
            proc: 'Zalévá, protože ji to baví — dvě věty spojené spojkou protože.',
          },
          {
            text: 'Všechny tři věty jsou souvětí.',
            spravne: 'NE',
            proc: 'První a druhá věta jsou věty jednoduché.',
          },
        ],
        tip: 'Souvětí = aspoň 2 přísudky. Výčet slov není souvětí!',
      },
    ],
  },
  {
    nazev: 'Antonyma, synonyma a vztahy slov',
    text: null,
    questions: [
      {
        id: 'cj17',
        body: 1,
        typ: 'vyber',
        zadani:
          'Ve které možnosti NEJSOU slova antonymy (v textu: příběh byl zdlouhavý)?',
        moznosti: [
          'A) zdlouhavý – stručný',
          'B) teplé – chladné',
          'C) přijatý – odmítnutý',
          'D) přečetli – vypůjčili',
        ],
        spravne: 'D',
        vysvetleni: {
          A: 'Zdlouhavý a stručný jsou antonyma.',
          B: 'Teplé a chladné jsou antonyma.',
          C: 'Přijatý a odmítnutý jsou antonyma.',
          D: 'Správně! Přečetli a vypůjčili nejsou antonyma — jde o dvě různé činnosti.',
        },
        tip: 'Antonymum musí mít přesně opačný VÝZNAM ve stejném kontextu.',
      },
      {
        id: 'cj18',
        body: 1,
        typ: 'vyber',
        zadani: 'Které slovo je synonymem ke slovu RADOVAT SE?',
        moznosti: ['A) trápit se', 'B) jásat', 'C) bát se', 'D) mlčet'],
        spravne: 'B',
        vysvetleni: {
          A: 'Trápit se je antonymum.',
          B: 'Správně! Jásat = projevovat radost — synonymum.',
          C: 'Bát se je jiný citový stav.',
          D: 'Mlčet nesouvisí s radostí.',
        },
        tip: 'Synonymum = slovo s velmi podobným významem.',
      },
      {
        id: 'cj19',
        body: 1,
        typ: 'vyber',
        zadani:
          'Vztah CITERA – HRÁT (nástroj → hrát na něj) je nejpodobnější vztahu:',
        moznosti: [
          'A) román – psát',
          'B) štětec – malovat',
          'C) socha – vytesat',
          'D) opera – zpívat',
        ],
        spravne: 'B',
        vysvetleni: {
          A: 'Román není nástroj — je to výsledek psaní.',
          B: 'Správně! Štětec je nástroj, malovat je činnost prováděná tímto nástrojem.',
          C: 'Socha je výsledek tvoření, ne nástroj.',
          D: 'Opera je hudební dílo, ne nástroj.',
        },
        tip: 'Hledej přesný typ vztahu: nástroj → činnost prováděná tímto nástrojem.',
      },
    ],
  },
  {
    nazev: 'Tvoření slov',
    text: 'Ze seznamu: obhájce · záchvěv · vařič · tikot · barvivo · škytání · sídlo · odlitek · zásobárna',
    questions: [
      {
        id: 'cj20',
        body: 1,
        typ: 'vyber',
        zadani:
          'Název děje = podst. jméno odvozené od slovesa označující děj (chodit → chůze). Která trojice obsahuje POUZE názvy dějů?',
        moznosti: [
          'A) záchvěv, tikot, škytání',
          'B) vařič, zásobárna, barvivo',
          'C) záchvěv, obhájce, odlitek',
          'D) sídlo, tikot, záchvěv',
        ],
        spravne: 'A',
        vysvetleni: {
          A: 'Správně! Záchvěv, tikot, škytání — všechna tři označují děj.',
          B: 'Vařič = věc/osoba, zásobárna = místo, barvivo = látka.',
          C: 'Obhájce = osoba, odlitek = výrobek.',
          D: 'Sídlo = místo, ne děj.',
        },
        tip: 'Název děje označuje samotný děj — ne osobu, věc ani místo.',
      },
      {
        id: 'cj21',
        body: 2,
        typ: 'ano_ne',
        zadani: 'Rozhodněte o každém tvrzení o stavbě slov (ANO/NE).',
        podulogy: [
          {
            text: 'Slovo přepsat obsahuje předponu.',
            spravne: 'ANO',
            proc: 'Pře- je předpona, -psat je kořen.',
          },
          {
            text: 'Slovo školní obsahuje příponu.',
            spravne: 'ANO',
            proc: '-ní je přípona odvozující přídavné jméno od podstatného jména škola.',
          },
          {
            text: 'Slova zahrada a zahrádka jsou příbuzná.',
            spravne: 'ANO',
            proc: 'Obě mají stejný kořen -hrad- (původně ohrazené místo).',
          },
          {
            text: 'Slova les a léto jsou příbuzná.',
            spravne: 'NE',
            proc: 'Les a léto mají různé kořeny — podobnost je jen náhodná.',
          },
        ],
        tip: 'Příbuzná slova sdílejí stejný kořen a mají podobný základní význam.',
      },
    ],
  },
  {
    nazev: 'Řazení textu 1',
    text: null,
    questions: [
      {
        id: 'cj22',
        body: 3,
        typ: 'razeni',
        zadani: 'Uspořádejte části textu (A–E) do správného pořadí.',
        casti: [
          {
            pismeno: 'A',
            text: 'Nakonec se mu podařilo dveře otevřít a vstoupil dovnitř.',
          },
          {
            pismeno: 'B',
            text: 'Pavel se zastavil před starým domem a chvíli se díval na rezavé dveře.',
          },
          {
            pismeno: 'C',
            text: 'Uvnitř bylo ticho a šero, ale Pavel cítil, že tudy někdo nedávno procházel.',
          },
          {
            pismeno: 'D',
            text: 'Vytáhl ze džíny klíč a opatrně ho zasunul do zámku.',
          },
          {
            pismeno: 'E',
            text: 'Klíč se v zámku trochu zasekl, ale Pavel ho opatrně přitlačil a otočil.',
          },
        ],
        spravne: ['B', 'D', 'E', 'A', 'C'],
        tip: 'Správné pořadí: B→D→E→A→C. Přišel (B) → zasunul klíč (D) → klíč se zasekl (E) → otevřel (A) → byl uvnitř (C).',
      },
    ],
  },
  {
    nazev: 'Řazení textu 2',
    text: null,
    questions: [
      {
        id: 'cj23',
        body: 3,
        typ: 'razeni',
        zadani: 'Uspořádejte části textu (A–F) do správného pořadí.',
        casti: [
          {
            pismeno: 'A',
            text: 'Když se vrátila domů, zjistila, že klíče má stále v kapse.',
          },
          {
            pismeno: 'B',
            text: 'Rozhodla se proto jít k sousedce a požádat ji o náhradní klíč.',
          },
          {
            pismeno: 'C',
            text: 'Lucie stála před dveřmi svého bytu a hledala klíče v kabelce.',
          },
          {
            pismeno: 'D',
            text: 'Sousedka jí naštěstí pomohla a Lucie se konečně dostala domů.',
          },
          {
            pismeno: 'E',
            text: 'Klíče nikde nenašla a myslela si, že je ztratila.',
          },
          {
            pismeno: 'F',
            text: 'Zazvonila na sousedčiny dveře a vysvětlila situaci.',
          },
        ],
        spravne: ['C', 'E', 'B', 'F', 'D', 'A'],
        tip: 'Správné pořadí: C→E→B→F→D→A. Lucie hledá (C) → nenajde (E) → jde k sousedce (B) → zavoní (F) → dostane se domů (D) → zjistí, že klíče měla v kapse (A).',
      },
    ],
  },
  {
    nazev: 'Slovní zásoba',
    text: null,
    questions: [
      {
        id: 'cj24',
        body: 1,
        typ: 'vyber',
        zadani: 'Které slovo NEPATŘÍ do skupiny s ostatními?',
        moznosti: ['A) chůze', 'B) běh', 'C) skok', 'D) vzduch'],
        spravne: 'D',
        vysvetleni: {
          A: 'Pohyb těla.',
          B: 'Pohyb těla.',
          C: 'Pohyb těla.',
          D: 'Správně! Vzduch není pohyb — nepatří do skupiny.',
        },
        tip: 'Hledej, co mají tři slova společného — a které do skupiny nezapadá.',
      },
      {
        id: 'cj25',
        body: 1,
        typ: 'vyber',
        zadani: 'Které slovo je odvozeno od slova KNIHA?',
        moznosti: ['A) knížka', 'B) klika', 'C) kníže', 'D) klín'],
        spravne: 'A',
        vysvetleni: {
          A: 'Správně! Knížka je zdrobnělina od kniha — stejný kořen.',
          B: 'Klika nesouvisí s knihou.',
          C: 'Kníže — podobné znění, ale jiný původ a kořen.',
          D: 'Klín nesouvisí s knihou.',
        },
        tip: 'Příbuzné slovo musí mít stejný kořen a podobný základní význam — ne jen podobné znění.',
      },
    ],
  },
];

const M_GROUPS = [
  {
    nazev: 'Číselné operace',
    text: null,
    questions: [
      {
        id: 'm1',
        body: 2,
        typ: 'vyber',
        zadani: 'Doplňte číslo do rámečku:\n\n[ ] ÷ 11 = (5 + 5 · 20) − 101',
        moznosti: ['A) 33', 'B) 44', 'C) 55', 'D) 66'],
        spravne: 'B',
        vysvetleni: {
          A: '33÷11=3, ale pravá strana=4.',
          B: 'Správně! 5·20=100, 5+100=105, 105−101=4. Tedy [ ]÷11=4 → [ ]=44.',
          C: '55÷11=5, ale pravá strana=4.',
          D: '66÷11=6, ale pravá strana=4.',
        },
        tip: 'Pořadí operací: závorky → násobení/dělení → sčítání/odčítání. Vždy nejdřív vypočítej pravou stranu.',
      },
      {
        id: 'm2',
        body: 2,
        typ: 'vyber',
        zadani: 'Doplňte [ ]:\n\n(188 − 152) ÷ (1 + [ ]) = 4 + 20 ÷ 4',
        moznosti: ['A) 2', 'B) 3', 'C) 4', 'D) 5'],
        spravne: 'B',
        vysvetleni: {
          A: '(1+2)=3, 36÷3=12 ≠ 9.',
          B: 'Správně! Pravá strana: 20÷4=5, 4+5=9. Levá: 188−152=36. Tedy 36÷(1+[ ])=9 → 1+[ ]=4 → [ ]=3.',
          C: '(1+4)=5, 36÷5=7,2 ≠ 9.',
          D: '(1+5)=6, 36÷6=6 ≠ 9.',
        },
        tip: 'Nejdřív spočítej pravou stranu celou. Pak řeš rovnici se [ ] zprava doleva.',
      },
    ],
  },
  {
    nazev: 'Magický čtverec a diagram',
    text: 'Tabulka 3×3 má obsahovat čísla 1 až 9, každé jednou. Součet v každém řádku i sloupci musí být stejný.',
    questions: [
      {
        id: 'm3',
        body: 2,
        typ: 'vyber',
        zadani: 'Jaký součet musí mít každý řádek a každý sloupec?',
        moznosti: ['A) 12', 'B) 15', 'C) 18', 'D) 21'],
        spravne: 'B',
        vysvetleni: {
          A: '12×3=36, ale součet 1–9=45.',
          B: 'Správně! Součet 1–9=45. Jsou 3 řádky → 45÷3=15.',
          C: '18×3=54 ≠ 45.',
          D: '21×3=63 ≠ 45.',
        },
        tip: 'Nejdřív spočítej celkový součet (1+2+...+9=45). Pak vyděl počtem řádků.',
      },
      {
        id: 'm4',
        body: 2,
        typ: 'vyber',
        zadani:
          'Diagram: START → +90 → ÷3 → VÝSLEDEK = 45\n\nJaké číslo je START?',
        moznosti: ['A) 35', 'B) 40', 'C) 45', 'D) 50'],
        spravne: 'C',
        vysvetleni: {
          A: '35+90=125, 125÷3≈41,7 ≠ 45.',
          B: '40+90=130, 130÷3≈43,3 ≠ 45.',
          C: 'Správně! Pozpátku: před ÷3 bylo 45×3=135. Před +90 bylo 135−90=45. START=45.',
          D: '50+90=140, 140÷3≈46,7 ≠ 45.',
        },
        tip: 'U diagramů vždy postupuj POZPÁTKU — inverze: ÷3→×3, +90→−90.',
      },
    ],
  },
  {
    nazev: 'Slovní úloha — poměry',
    text: 'Mirek má menší kolo než táta. Když se Mirkovo kolo otočí 30×, tátovo se otočí jen 25× — ujedou přitom stejnou vzdálenost.',
    questions: [
      {
        id: 'm5',
        body: 2,
        typ: 'vyber',
        zadani: 'Kolikrát se otočí Mirkovo kolo, jestliže se tátovo otočí 30×?',
        moznosti: ['A) 25×', 'B) 30×', 'C) 36×', 'D) 40×'],
        spravne: 'C',
        vysvetleni: {
          A: '25 by bylo méně — ale Mirkovo se musí otočit víc.',
          B: '30 by znamenalo stejně velká kola.',
          C: 'Správně! Poměr: 30 Mirkových = 25 tátových. Na 30 tátových: 30×(30÷25)=36.',
          D: '40 by byl jiný poměr.',
        },
        tip: 'Menší kolo = více otáček. Poměr Mirkovo/Tátovo = 30/25 = 6/5.',
      },
      {
        id: 'm6',
        body: 2,
        typ: 'vyber',
        zadani:
          'Tátovo kolo vykonalo o 30 otáček MÉNĚ než Mirkovo. Kolikrát se otočilo Mirkovo?',
        moznosti: ['A) 120×', 'B) 150×', 'C) 180×', 'D) 200×'],
        spravne: 'C',
        vysvetleni: {
          A: '120−120×(25/30)=20 ≠ 30.',
          B: '150−150×(25/30)=25 ≠ 30.',
          C: 'Správně! M×(1−25/30)=30 → M×1/6=30 → M=180. Ověření: 180−150=30 ✓',
          D: '200−200×(25/30)≈33 ≠ 30.',
        },
        tip: 'Tátovo=Mirkovo×25/30. Rozdíl=Mirkovo×1/6=30 → Mirkovo=180.',
      },
    ],
  },
  {
    nazev: 'Slovní úloha — váhy',
    text: 'Velká kulička váží 30 g, malá 20 g. Anička dala na váhu určitý počet velkých a dvojnásobný počet malých. Váha ukázala 560 g.',
    questions: [
      {
        id: 'm7',
        body: 2,
        typ: 'vyber',
        zadani: 'Kolik kuliček celkem Anička položila na váhu?',
        moznosti: ['A) 18', 'B) 20', 'C) 24', 'D) 28'],
        spravne: 'C',
        vysvetleni: {
          A: '6 velkých+12 malých→420 ≠ 560.',
          B: 'Nefunguje.',
          C: 'Správně! x=velkých, 2x=malých. 30x+40x=560 → 70x=560 → x=8. Velkých 8, malých 16. Celkem=24.',
          D: '9 velkých+18 malých→630 ≠ 560.',
        },
        tip: 'Rovnice: 30x + 20·(2x) = 560 → 70x = 560 → x = 8.',
      },
      {
        id: 'm8',
        body: 1,
        typ: 'vyber',
        zadani: 'Kolik gramů váží dohromady všechny MALÉ kuličky?',
        moznosti: ['A) 240 g', 'B) 280 g', 'C) 320 g', 'D) 360 g'],
        spravne: 'C',
        vysvetleni: {
          A: '240 g = 12 malých. Ale malých je 16.',
          B: '280 g = 14 malých. Ale malých je 16.',
          C: 'Správně! 16 malých × 20 g = 320 g.',
          D: '360 g = 18 malých.',
        },
        tip: 'Z předchozí úlohy: malých je 16. 16 × 20 = 320 g.',
      },
    ],
  },
  {
    nazev: 'Práce s grafem',
    text: 'Data z grafu turistického oddílu:\n2020: Muži 40, Ženy 30 (celkem 70)\n2021: Muži 60, Ženy 30 (celkem 90)\n2022: Muži 60, Ženy 27 (celkem 87)\n2023: Muži 54, Ženy 27 (celkem 81)',
    questions: [
      {
        id: 'm9',
        body: 2,
        typ: 'ano_ne',
        zadani: 'Rozhodněte o každém tvrzení (ANO/NE).',
        podulogy: [
          {
            text: 'Počet mužů byl v roce 2020 o třetinu menší než v roce 2021.',
            spravne: 'ANO',
            proc: '2020: 40 mužů, 2021: 60. 60×2/3=40 — ano, 40 je o třetinu méně než 60.',
          },
          {
            text: 'Počet členů byl v roce 2022 o devítinu větší než v roce 2021.',
            spravne: 'NE',
            proc: '2021: 90, 2022: 87. 87 < 90 — v roce 2022 byl počet menší, ne větší!',
          },
          {
            text: 'Počet žen se poprvé snížil až v roce 2022.',
            spravne: 'ANO',
            proc: '2020–2021: 30→30 (beze změny). 2022: 27 — první pokles.',
          },
        ],
        tip: 'O třetinu menší = původní × 2/3. Vždy přesně počítej.',
      },
    ],
  },
  {
    nazev: 'Slovní úloha — farmář',
    text: 'Farmář měl 7 krav (15 l/den každá). Prodal 5, přikoupil nové (20 l/den každá). Nynější krávy dají za 1 den tolik, co původní 7 krav za 2 dny.',
    questions: [
      {
        id: 'm10',
        body: 2,
        typ: 'vyber',
        zadani: 'Kolik krav farmář přikoupil?',
        moznosti: ['A) 7', 'B) 8', 'C) 9', 'D) 10'],
        spravne: 'C',
        vysvetleni: {
          A: '2×15+7×20=170 ≠ 210.',
          B: '2×15+8×20=190 ≠ 210.',
          C: 'Správně! Původní výnos za 2 dny: 7×15×2=210 l. Zbylé 2 krávy+n nových: 30+20n=210 → n=9.',
          D: '2×15+10×20=230 ≠ 210.',
        },
        tip: 'Pozor — zbývají 2 původní krávy (5 prodal ze 7). Rovnice: 2×15 + n×20 = 210.',
      },
    ],
  },
  {
    nazev: 'Zlomky',
    text: 'Maminka rozdělila peníze. Janě dala pětinu, Ivo dostal dvakrát více než Jana. Zbylých 240 Kč dostala Eva.',
    questions: [
      {
        id: 'm11',
        body: 2,
        typ: 'vyber',
        zadani: 'Kolik korun celkem maminka rozdělila?',
        moznosti: ['A) 480 Kč', 'B) 600 Kč', 'C) 700 Kč', 'D) 720 Kč'],
        spravne: 'B',
        vysvetleni: {
          A: 'Jana=480/5=96, Ivo=192, Eva=240. Celkem=528 ≠ 480.',
          B: 'Správně! Jana=1/5, Ivo=2/5. Dohromady 3/5. Eva=2/5=240 Kč. Celkem=240÷(2/5)=600 Kč.',
          C: '700×2/5=280 ≠ 240.',
          D: '720×2/5=288 ≠ 240.',
        },
        tip: 'Jana=1/5, Ivo=2/5. Celkem 3/5. Eva=2/5 celku=240 Kč. Celkem=600 Kč.',
      },
    ],
  },
  {
    nazev: 'Geometrie — obvod a obsah',
    text: 'Ve čtvercové síti: trojúhelník ABC s odvěsnami 4 cm a 3 cm. Čtverec DEFG se stranou 3 cm. Každý čtvereček sítě má stranu 1 cm.',
    questions: [
      {
        id: 'm12',
        body: 2,
        typ: 'vyber',
        zadani:
          'O kolik cm se liší obvod trojúhelníku ABC a obvod čtverce DEFG?',
        moznosti: ['A) o 0 cm', 'B) o 2 cm', 'C) o 3 cm', 'D) o 4 cm'],
        spravne: 'A',
        vysvetleni: {
          A: 'Správně! Trojúhelník: strany 4, 3 a 5 (Pythagorova trojice). Obvod=12 cm. Čtverec: 4×3=12 cm. Rozdíl=0!',
          B: 'Chyba ve výpočtu.',
          C: 'Přepona je 5, obvod=12 cm.',
          D: 'Oba obvody jsou 12 cm.',
        },
        tip: 'Přepona pravého trojúhelníku 3-4-5 je vždy 5. Obvod=3+4+5=12 cm.',
      },
      {
        id: 'm13',
        body: 2,
        typ: 'vyber',
        zadani:
          'O kolik cm² se liší obsah trojúhelníku ABC (odvěsny 4 a 3) a trojúhelníku KLM (odvěsny 3 a 2)?',
        moznosti: ['A) o 1 cm²', 'B) o 2 cm²', 'C) o 3 cm²', 'D) o 4 cm²'],
        spravne: 'C',
        vysvetleni: {
          A: 'KLM=(3×2)/2=3 cm². Rozdíl=6−3=3, ne 1.',
          B: 'Rozdíl=3, ne 2.',
          C: 'Správně! ABC=(4×3)/2=6 cm². KLM=(3×2)/2=3 cm². Rozdíl=3 cm².',
          D: 'Rozdíl=3, ne 4.',
        },
        tip: 'Obsah pravého trojúhelníku=(a×b)/2.',
      },
    ],
  },
  {
    nazev: 'Dukáty — logická úloha',
    text: 'Poutník a kouzelník mají každý 54 dukátů. Kouzlo: Dej mi tolik dukátů, abys měl polovinu toho, co budu mít i s darovanými. Zbytek tvých se zdvojnásobí a budeme mít opět stejně.',
    questions: [
      {
        id: 'm14',
        body: 2,
        typ: 'vyber',
        zadani: 'Kolik dukátů dal poutník kouzelníkovi?',
        moznosti: ['A) 12', 'B) 15', 'C) 18', 'D) 24'],
        spravne: 'C',
        vysvetleni: {
          A: 'Dá 12: kouzelník 66, poutník 42. Polovina 66=33 ≠ 42.',
          B: 'Dá 15: kouzelník 69, poutník 39. Polovina 69=34,5 ≠ 39.',
          C: 'Správně! Rovnice: 54−x=(54+x)/2 → 108−2x=54+x → 3x=54 → x=18. Ověření: kouzelník 72, poutník 36=72/2 ✓',
          D: 'Dá 24: kouzelník 78, poutník 30. Polovina 78=39 ≠ 30.',
        },
        tip: 'Označ darované jako x. Rovnice: 54−x = (54+x)/2.',
      },
    ],
  },
  {
    nazev: 'Procenta',
    text: null,
    questions: [
      {
        id: 'm15',
        body: 2,
        typ: 'vyber',
        zadani: 'Tričko stálo 400 Kč. Sleva 25 %. Kolik zaplatíš?',
        moznosti: ['A) 280 Kč', 'B) 300 Kč', 'C) 320 Kč', 'D) 350 Kč'],
        spravne: 'B',
        vysvetleni: {
          A: '280 Kč = sleva 30 %.',
          B: 'Správně! 25 % z 400=100 Kč. 400−100=300 Kč.',
          C: '320 Kč = sleva 20 %.',
          D: '350 Kč = sleva 12,5 %.',
        },
        tip: '25 % = čtvrtina. 400÷4=100 Kč sleva. Zaplatíš 300 Kč.',
      },
      {
        id: 'm16',
        body: 2,
        typ: 'vyber',
        zadani: 'Ve třídě je 30 žáků. 40 % jsou dívky. Kolik je chlapců?',
        moznosti: ['A) 12', 'B) 16', 'C) 18', 'D) 20'],
        spravne: 'C',
        vysvetleni: {
          A: '12 = počet dívek. Otázka se ptá na chlapce.',
          B: '16 nesedí.',
          C: 'Správně! Dívky: 40 % z 30=12. Chlapci=30−12=18.',
          D: '20 chlapců = 66,7 %. Nesedí.',
        },
        tip: 'Dívky=12, chlapci=30−12=18. Nebo: chlapci=60 % z 30=18.',
      },
    ],
  },
  {
    nazev: 'Posloupnosti čísel',
    text: null,
    questions: [
      {
        id: 'm17',
        body: 2,
        typ: 'vyber',
        zadani: 'Jaké číslo chybí?\n\n2, 6, 18, 54, ___, 486',
        moznosti: ['A) 108', 'B) 144', 'C) 162', 'D) 180'],
        spravne: 'C',
        vysvetleni: {
          A: '54×2=108. Ale každý člen je 3× předchozí.',
          B: '144 nesedí.',
          C: 'Správně! 54×3=162. Ověření: 162×3=486 ✓',
          D: '180 nesedí.',
        },
        tip: 'Hledej vzorec: 6÷2=3, 18÷6=3, 54÷18=3. Vzorec: ×3.',
      },
      {
        id: 'm18',
        body: 2,
        typ: 'vyber',
        zadani: 'Jaké číslo chybí?\n\n100, 91, 82, 73, ___, 55',
        moznosti: ['A) 60', 'B) 62', 'C) 64', 'D) 66'],
        spravne: 'C',
        vysvetleni: {
          A: '73−13=60. Ale krok je −9.',
          B: '73−11=62. Nesedí.',
          C: 'Správně! 73−9=64. Ověření: 64−9=55 ✓',
          D: '73−7=66. Nesedí.',
        },
        tip: 'Odečti sousední členy: 100−91=9, 91−82=9. Krok=−9.',
      },
    ],
  },
  {
    nazev: 'Kombinatorika a logika',
    text: null,
    questions: [
      {
        id: 'm19',
        body: 2,
        typ: 'vyber',
        zadani:
          'Lucie, Marek, Tomáš a Eva stojí ve frontě. Lucie je před Markem. Tomáš je poslední. Eva je hned za Lucií. Kdo je druhý?',
        moznosti: ['A) Lucie', 'B) Marek', 'C) Eva', 'D) Tomáš'],
        spravne: 'C',
        vysvetleni: {
          A: 'Lucie je na 1. místě.',
          B: 'Marek je na 3. místě.',
          C: 'Správně! Pořadí: Lucie(1.)→Eva(2.)→Marek(3.)→Tomáš(4.).',
          D: 'Tomáš je poslední — 4. místo.',
        },
        tip: 'Zapiš podmínky: Tomáš=4. Eva hned za Lucií → Lucie(1.), Eva(2.). Lucie před Markem → Marek(3.).',
      },
      {
        id: 'm20',
        body: 2,
        typ: 'vyber',
        zadani: 'Kolika způsoby lze seřadit 3 různé knihy na polici?',
        moznosti: ['A) 3', 'B) 6', 'C) 9', 'D) 12'],
        spravne: 'B',
        vysvetleni: {
          A: '3 způsoby = kdyby byly knihy stejné.',
          B: 'Správně! 1. místo: 3 možnosti, 2. místo: 2 zbývající, 3. místo: 1. Celkem: 3×2×1=6.',
          C: '9 nesedí.',
          D: '12 nesedí.',
        },
        tip: 'Na 1. místě 3 možnosti, na 2. místě 2, na 3. místě 1. Celkem: 3×2×1=6.',
      },
    ],
  },
  {
    nazev: 'Zlomky a desetinná čísla',
    text: null,
    questions: [
      {
        id: 'm21',
        body: 2,
        typ: 'vyber',
        zadani: 'Seřaď od největšího: 3/4, 0,8, 7/10, 72 %',
        moznosti: [
          'A) 0,8 > 3/4 > 72 % > 7/10',
          'B) 3/4 > 0,8 > 7/10 > 72 %',
          'C) 72 % > 7/10 > 3/4 > 0,8',
          'D) 0,8 > 72 % > 3/4 > 7/10',
        ],
        spravne: 'A',
        vysvetleni: {
          A: 'Správně! Na procenta: 3/4=75 %, 0,8=80 %, 7/10=70 %, 72 %=72 %. Pořadí: 80>75>72>70.',
          B: '0,8=80 % > 3/4=75 % — 0,8 je větší.',
          C: 'Pořadí je obrácené.',
          D: '72 % < 3/4=75 %.',
        },
        tip: 'Převeď vše na procenta: 3/4=75 %, 7/10=70 %, 0,8=80 %, 72 %=72 %.',
      },
      {
        id: 'm22',
        body: 2,
        typ: 'vyber',
        zadani: 'Kolik je 2/5 z čísla 350?',
        moznosti: ['A) 120', 'B) 130', 'C) 140', 'D) 150'],
        spravne: 'C',
        vysvetleni: {
          A: '120 nesedí.',
          B: '130 nesedí.',
          C: 'Správně! 350÷5=70, 70×2=140.',
          D: '150 nesedí.',
        },
        tip: 'Zlomek z čísla: vyděl jmenovatelem (÷5), pak vynásob čitatelem (×2).',
      },
    ],
  },
  {
    nazev: 'Čas a vzdálenost',
    text: 'Vlak jede z Prahy do Brna rychlostí 120 km/h. Vzdálenost je 210 km.',
    questions: [
      {
        id: 'm23',
        body: 2,
        typ: 'vyber',
        zadani: 'Jak dlouho trvá cesta?',
        moznosti: [
          'A) 1 hodina 15 minut',
          'B) 1 hodina 45 minut',
          'C) 2 hodiny',
          'D) 2 hodiny 30 minut',
        ],
        spravne: 'B',
        vysvetleni: {
          A: '1h 15min→150 km ≠ 210 km.',
          B: 'Správně! 210÷120=1,75 h=1 hodina 45 minut.',
          C: '2 h→240 km ≠ 210 km.',
          D: '2,5 h→300 km ≠ 210 km.',
        },
        tip: 'Čas=vzdálenost÷rychlost. 210÷120=1,75 h. 0,75 hodiny=45 minut.',
      },
    ],
  },
  {
    nazev: 'Geometrie — složené tvary',
    text: 'Tvar se skládá z obdélníku 8 cm × 4 cm a čtverce se stranou 4 cm přilepeného na jeho pravou stranu.',
    questions: [
      {
        id: 'm24',
        body: 2,
        typ: 'vyber',
        zadani: 'Jaký je celkový obsah tvaru?',
        moznosti: ['A) 40 cm²', 'B) 44 cm²', 'C) 48 cm²', 'D) 52 cm²'],
        spravne: 'C',
        vysvetleni: {
          A: 'Příliš málo.',
          B: 'Nesedí.',
          C: 'Správně! Obdélník: 8×4=32 cm². Čtverec: 4×4=16 cm². Celkem: 32+16=48 cm².',
          D: 'Příliš mnoho.',
        },
        tip: 'Obsah složeného tvaru = součet obsahů jednotlivých částí.',
      },
    ],
  },
  {
    nazev: 'Sdílená práce',
    text: 'Honza umaluje plot sám za 6 hodin. Petr ho umaluje sám za 4 hodiny.',
    questions: [
      {
        id: 'm25',
        body: 3,
        typ: 'vyber',
        zadani: 'Jak dlouho umalují plot oba najednou?',
        moznosti: [
          'A) 2 hodiny',
          'B) 2 hodiny 24 minut',
          'C) 3 hodiny',
          'D) 5 hodin',
        ],
        spravne: 'B',
        vysvetleni: {
          A: 'Za 2 hod: Honza 1/3, Petr 1/2. Celkem 5/6 — nestačí.',
          B: 'Správně! Honza: 1/6 plotu/hod. Petr: 1/4 plotu/hod. Dohromady: 1/6+1/4=5/12. Čas=1÷(5/12)=12/5=2,4 h=2 h 24 min.',
          C: 'Za 3 hod: 1/2+3/4=5/4 — víc než plot, tedy méně než 3 hod.',
          D: 'Každý sám to zvládne za méně.',
        },
        tip: 'Výkon/hod: Honza 1/6, Petr 1/4. Součet: 5/12. Čas=12/5=2,4 h=2 h 24 min.',
      },
    ],
  },
];

const TESTS = {
  'Český jazyk': {
    icon: '📖',
    accent: '#e05252',
    dark: '#180808',
    mid: '#2a1010',
    popis: `${CJ_GROUPS.reduce(
      (s, g) => s + g.questions.length,
      0
    )} otázek · formát CERMAT`,
    groups: CJ_GROUPS,
  },
  Matematika: {
    icon: '📐',
    accent: '#1a85c8',
    dark: '#020d18',
    mid: '#071a2e',
    popis: `${M_GROUPS.reduce(
      (s, g) => s + g.questions.length,
      0
    )} otázek · formát CERMAT`,
    groups: M_GROUPS,
  },
};

function getAllQ(test) {
  const a = [];
  test.groups.forEach((g) =>
    g.questions.forEach((q) =>
      a.push({ ...q, groupNazev: g.nazev, srcText: g.text })
    )
  );
  return a;
}

function AnoNe({ q, answered, userChoices, onAnswer, accent }) {
  const [ch, setCh] = useState({});
  function toggle(i, val) {
    if (answered) return;
    setCh((c) => ({ ...c, [i]: val }));
  }
  function submit() {
    if (Object.keys(ch).length < q.podulogy.length) return;
    onAnswer(ch);
  }
  const disp = answered ? userChoices : ch;
  return (
    <div>
      {q.podulogy.map((p, i) => {
        const chosen = disp[i],
          ok = answered && chosen === p.spravne,
          bad = answered && chosen && !ok;
        return (
          <div key={i} style={{ marginBottom: '10px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '10px 14px',
                background: answered
                  ? ok
                    ? '#00c85112'
                    : '#ff444412'
                  : '#ffffff06',
                border: `1.5px solid ${
                  answered ? (ok ? '#00c851' : '#ff4444') : '#ffffff15'
                }`,
                borderRadius: '10px',
              }}
            >
              <span
                style={{
                  color: '#bbb',
                  fontSize: '13px',
                  flex: 1,
                  lineHeight: 1.5,
                  paddingTop: '2px',
                }}
              >
                {i + 1}. {p.text}
              </span>
              <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                {['ANO', 'NE'].map((val) => {
                  const sel = chosen === val,
                    corr = answered && p.spravne === val,
                    wrng = answered && sel && !corr;
                  return (
                    <button
                      key={val}
                      onClick={() => toggle(i, val)}
                      style={{
                        padding: '5px 14px',
                        borderRadius: '8px',
                        border: `1.5px solid ${
                          corr
                            ? '#00c851'
                            : wrng
                            ? '#ff4444'
                            : sel
                            ? accent
                            : '#ffffff20'
                        }`,
                        background: corr
                          ? '#00c85125'
                          : wrng
                          ? '#ff444425'
                          : sel
                          ? accent + '30'
                          : 'transparent',
                        color: corr
                          ? '#00c851'
                          : wrng
                          ? '#ff4444'
                          : sel
                          ? '#fff'
                          : '#888',
                        cursor: answered ? 'default' : 'pointer',
                        fontFamily: 'Georgia,serif',
                        fontSize: '13px',
                        fontWeight: sel || corr ? 'bold' : 'normal',
                      }}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
            {answered && (
              <div
                style={{
                  marginTop: '3px',
                  padding: '7px 14px',
                  background: ok ? '#00c85108' : '#ff444408',
                  borderLeft: `3px solid ${ok ? '#00c851' : '#ff4444'}`,
                  borderRadius: '0 6px 6px 0',
                  fontSize: '12px',
                  color: ok ? '#7ddd9a' : '#ff9999',
                  lineHeight: 1.5,
                }}
              >
                {ok ? '✓' : '✗ Správně: ' + p.spravne} — {p.proc}
              </div>
            )}
          </div>
        );
      })}
      {!answered && (
        <button
          onClick={submit}
          disabled={Object.keys(ch).length < q.podulogy.length}
          style={{
            marginTop: '12px',
            background: accent,
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            padding: '11px 24px',
            fontSize: '14px',
            fontFamily: 'Georgia,serif',
            cursor:
              Object.keys(ch).length < q.podulogy.length
                ? 'not-allowed'
                : 'pointer',
            opacity: Object.keys(ch).length < q.podulogy.length ? 0.5 : 1,
            fontWeight: 'bold',
          }}
        >
          Potvrdit odpovědi
        </button>
      )}
    </div>
  );
}

function Vyber({ q, answered, userAnswer, onAnswer, accent }) {
  return (
    <div>
      {q.moznosti.map((opt) => {
        const letter = opt[0],
          sel = userAnswer === letter,
          corr = answered && letter === q.spravne,
          bad = answered && sel && !corr,
          dim = answered && !corr && !sel;
        return (
          <div key={letter} style={{ marginBottom: '9px' }}>
            <button
              onClick={() => {
                if (!answered) onAnswer(letter);
              }}
              style={{
                display: 'block',
                width: '100%',
                background: corr
                  ? '#00c85120'
                  : bad
                  ? '#ff444420'
                  : sel
                  ? accent + '25'
                  : '#ffffff07',
                border: `1.5px solid ${
                  corr
                    ? '#00c851'
                    : bad
                    ? '#ff4444'
                    : sel
                    ? accent
                    : '#ffffff12'
                }`,
                borderRadius: '11px',
                padding: '12px 16px',
                color: corr
                  ? '#00c851'
                  : bad
                  ? '#ff4444'
                  : dim
                  ? '#444'
                  : '#ccc',
                cursor: answered ? 'default' : 'pointer',
                fontSize: '14px',
                fontFamily: 'Georgia,serif',
                textAlign: 'left',
                fontWeight: corr || bad ? 'bold' : 'normal',
              }}
            >
              {corr && '✓ '}
              {bad && '✗ '}
              {opt}
            </button>
            {answered &&
              (corr || bad) &&
              q.vysvetleni &&
              q.vysvetleni[letter] && (
                <div
                  style={{
                    marginTop: '3px',
                    padding: '7px 14px',
                    background: corr ? '#00c85108' : '#ff444408',
                    borderLeft: `3px solid ${corr ? '#00c851' : '#ff4444'}`,
                    borderRadius: '0 6px 6px 0',
                    fontSize: '12px',
                    color: corr ? '#7ddd9a' : '#ff9999',
                    lineHeight: 1.5,
                  }}
                >
                  {q.vysvetleni[letter]}
                </div>
              )}
          </div>
        );
      })}
    </div>
  );
}

function Razeni({ q, answered, userAnswer, onAnswer, accent }) {
  const [order, setOrder] = useState(q.casti.map((c) => c.pismeno));
  function mv(i, d) {
    if (answered) return;
    const o = [...order],
      j = i + d;
    if (j < 0 || j >= o.length) return;
    [o[i], o[j]] = [o[j], o[i]];
    setOrder(o);
  }
  const tmap = Object.fromEntries(q.casti.map((c) => [c.pismeno, c.text]));
  const disp = answered && userAnswer ? userAnswer : order;
  return (
    <div>
      {disp.map((letter, i) => {
        const ok = answered && letter === q.spravne[i];
        return (
          <div
            key={letter}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '8px',
              padding: '10px 14px',
              background: answered
                ? ok
                  ? '#00c85112'
                  : '#ff444412'
                : '#ffffff07',
              border: `1.5px solid ${
                answered ? (ok ? '#00c851' : '#ff4444') : '#ffffff12'
              }`,
              borderRadius: '10px',
            }}
          >
            <span
              style={{
                color: accent,
                fontWeight: 'bold',
                fontFamily: 'monospace',
                minWidth: '22px',
                fontSize: '13px',
              }}
            >
              {letter}.
            </span>
            <span
              style={{
                flex: 1,
                fontSize: '13px',
                color: answered ? (ok ? '#7ddd9a' : '#ff9999') : '#ccc',
                lineHeight: 1.5,
              }}
            >
              {tmap[letter]}
            </span>
            {!answered && (
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
              >
                <button
                  onClick={() => mv(i, -1)}
                  style={{
                    background: 'none',
                    border: '1px solid #fff2',
                    borderRadius: '4px',
                    color: '#777',
                    cursor: 'pointer',
                    padding: '2px 7px',
                    fontSize: '10px',
                  }}
                >
                  ▲
                </button>
                <button
                  onClick={() => mv(i, 1)}
                  style={{
                    background: 'none',
                    border: '1px solid #fff2',
                    borderRadius: '4px',
                    color: '#777',
                    cursor: 'pointer',
                    padding: '2px 7px',
                    fontSize: '10px',
                  }}
                >
                  ▼
                </button>
              </div>
            )}
            {answered && (
              <span style={{ fontSize: '15px' }}>{ok ? '✓' : '✗'}</span>
            )}
          </div>
        );
      })}
      {answered && (
        <div
          style={{
            marginTop: '10px',
            padding: '10px 14px',
            background: '#ffffff08',
            borderRadius: '8px',
            fontSize: '12px',
            color: '#aaa',
          }}
        >
          💡 {q.tip}
        </div>
      )}
      {!answered && (
        <button
          onClick={() => onAnswer([...order])}
          style={{
            marginTop: '12px',
            background: accent,
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            padding: '11px 24px',
            fontSize: '14px',
            fontFamily: 'Georgia,serif',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Potvrdit pořadí
        </button>
      )}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState('home');
  const [subj, setSubj] = useState(null);
  const [qIdx, setQIdx] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [userAnswer, setUserAnswer] = useState(null);
  const [bodyZisk, setBodyZisk] = useState(0);
  const [log, setLog] = useState([]);

  const test = subj ? TESTS[subj] : null;
  const questions = test ? getAllQ(test) : [];
  const q = questions[qIdx] || null;
  const meta = test || {
    accent: '#888',
    dark: '#111',
    mid: '#1a1a1a',
    icon: '',
  };
  const A = meta.accent;
  const totalBody = questions.reduce((s, x) => s + x.body, 0);
  const pct = totalBody > 0 ? Math.round((bodyZisk / totalBody) * 100) : 0;
  const praise =
    pct >= 80
      ? 'Výborně! 🎉'
      : pct >= 60
      ? 'Dobrá práce! 💪'
      : pct >= 40
      ? 'Pokračuj v tréninku! 📚'
      : 'Nevzdávej to! 🔥';

  function startTest(s) {
    setSubj(s);
    setQIdx(0);
    setAnswered(false);
    setUserAnswer(null);
    setBodyZisk(0);
    setLog([]);
    setScreen('quiz');
  }

  function handleAnswer(ans) {
    if (answered || !q) return;
    setAnswered(true);
    setUserAnswer(ans);
    let body = 0;
    if (q.typ === 'vyber') {
      body = ans === q.spravne ? q.body : 0;
    } else if (q.typ === 'ano_ne') {
      let ok = 0;
      q.podulogy.forEach((p, i) => {
        if (ans[i] === p.spravne) ok++;
      });
      const tot = q.podulogy.length;
      if (ok === tot) body = q.body;
      else if (ok >= tot - 1) body = Math.max(0, q.body - 1);
    } else if (q.typ === 'razeni') {
      body = JSON.stringify(ans) === JSON.stringify(q.spravne) ? q.body : 0;
    }
    setBodyZisk((b) => b + body);
    setLog((l) => [
      ...l,
      { zadani: q.zadani, body, maxBody: q.body, ok: body === q.body },
    ]);
  }

  function next() {
    if (qIdx + 1 >= questions.length) {
      setScreen('result');
      return;
    }
    setQIdx((i) => i + 1);
    setAnswered(false);
    setUserAnswer(null);
  }

  const card = {
    background: meta.mid,
    borderRadius: '22px',
    padding: '28px 24px',
    width: '100%',
    maxWidth: '660px',
    border: `1px solid ${A}25`,
    boxShadow: `0 0 80px ${A}12,0 12px 40px #0009`,
  };
  const badge = {
    display: 'inline-block',
    background: A + '20',
    border: `1px solid ${A}55`,
    color: A,
    borderRadius: '999px',
    padding: '4px 14px',
    fontSize: '12px',
    fontFamily: 'monospace',
    letterSpacing: '0.05em',
    marginBottom: '16px',
  };
  const nextBtn = {
    background: A,
    color: '#fff',
    border: 'none',
    borderRadius: '11px',
    padding: '13px 28px',
    fontSize: '15px',
    fontFamily: 'Georgia,serif',
    cursor: 'pointer',
    width: '100%',
    fontWeight: 'bold',
    marginTop: '4px',
  };
  const wrap = {
    minHeight: '100vh',
    background: meta.dark,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px 16px',
    fontFamily: 'Georgia,serif',
    color: '#f0f0f0',
    transition: 'background 0.4s',
  };

  if (screen === 'home')
    return (
      <div style={{ ...wrap, background: '#0d0d0d' }}>
        <div
          style={{
            ...card,
            maxWidth: '600px',
            background: '#181818',
            border: '1px solid #ffffff10',
          }}
        >
          <div style={badge}>🎒 CERMAT · Osmileté gymnázium · 5. třída</div>
          <div
            style={{
              fontSize: 'clamp(22px,5vw,30px)',
              fontWeight: 'bold',
              marginBottom: '8px',
            }}
          >
            Přijímačky
            <br />
            <span style={{ color: '#1a85c8' }}>
              Trénink podle formátu CERMAT
            </span>
          </div>
          <div
            style={{
              color: '#666',
              fontSize: '14px',
              marginBottom: '28px',
              lineHeight: 1.6,
            }}
          >
            Otázky sestaveny podle principů CERMAT testů — práce s textem,
            pravopis, slovní druhy, logika, slovní úlohy.
          </div>
          {Object.keys(TESTS).map((s) => {
            const t = TESTS[s];
            return (
              <button
                key={s}
                onClick={() => startTest(s)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = t.accent + '18';
                  e.currentTarget.style.borderColor = t.accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.borderColor = t.accent + '35';
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  width: '100%',
                  background: 'transparent',
                  border: `2px solid ${t.accent}35`,
                  borderRadius: '16px',
                  padding: '18px 22px',
                  color: '#f0f0f0',
                  cursor: 'pointer',
                  marginBottom: '14px',
                  fontFamily: 'Georgia,serif',
                  fontSize: '16px',
                  transition: 'all 0.18s',
                }}
              >
                <span style={{ fontSize: '26px' }}>{t.icon}</span>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 'bold' }}>{s}</div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: '#555',
                      marginTop: '3px',
                    }}
                  >
                    {t.popis}
                  </div>
                </div>
                <span
                  style={{
                    marginLeft: 'auto',
                    color: t.accent,
                    fontSize: '18px',
                  }}
                >
                  →
                </span>
              </button>
            );
          })}
          <div style={{ marginTop: '20px' }}>
            <div
              style={{
                height: '1px',
                background: '#ffffff08',
                marginBottom: '18px',
              }}
            />
            <div
              style={{
                fontSize: '12px',
                color: '#444',
                textAlign: 'center',
                marginBottom: '12px',
              }}
            >
              Chceš procvičovat přímo ostré testy od CERMAT?
            </div>
            <a
              href="https://prijimacky.cermat.cz/menu/prijimacky-nanecisto"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
                padding: '13px 20px',
                background: 'transparent',
                border: '1.5px solid #ffffff15',
                borderRadius: '14px',
                color: '#777',
                textDecoration: 'none',
                fontSize: '14px',
                fontFamily: 'Georgia,serif',
                boxSizing: 'border-box',
              }}
            >
              <span style={{ fontSize: '18px' }}>🏫</span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 'bold', color: '#999' }}>
                  Přijímačky nanečisto — CERMAT
                </div>
                <div style={{ fontSize: '11px', marginTop: '2px' }}>
                  Ostré testy z minulých let · zdarma · prijimacky.cermat.cz
                </div>
              </div>
              <span style={{ marginLeft: 'auto', fontSize: '16px' }}>↗</span>
            </a>
          </div>
        </div>
      </div>
    );

  if (screen === 'quiz' && q)
    return (
      <div style={wrap}>
        <div style={card}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
            }}
          >
            <div style={badge}>
              {meta.icon} {subj}
            </div>
            <button
              onClick={() => setScreen('home')}
              style={{
                background: 'none',
                border: 'none',
                color: '#555',
                cursor: 'pointer',
                fontSize: '12px',
              }}
            >
              ← Zpět
            </button>
          </div>
          <div
            style={{
              height: '3px',
              background: '#fff1',
              borderRadius: '999px',
              marginBottom: '18px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                background: A,
                borderRadius: '999px',
                width: `${(qIdx / questions.length) * 100}%`,
                transition: 'width 0.3s',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '14px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                color: '#555',
                fontFamily: 'monospace',
              }}
            >
              Úloha {qIdx + 1} / {questions.length}
            </span>
            <span
              style={{
                fontSize: '12px',
                color: '#555',
                fontFamily: 'monospace',
              }}
            >
              Body: {bodyZisk} / {totalBody}
            </span>
          </div>
          <div
            style={{
              fontSize: '10px',
              color: A,
              fontFamily: 'monospace',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            📌 {q.groupNazev}
          </div>
          <div
            style={{
              display: 'inline-block',
              background: A + '20',
              border: `1px solid ${A}50`,
              color: A,
              borderRadius: '8px',
              padding: '2px 10px',
              fontSize: '11px',
              fontFamily: 'monospace',
              marginBottom: '14px',
            }}
          >
            max. {q.body} {q.body === 1 ? 'bod' : q.body < 5 ? 'body' : 'bodů'}
          </div>
          {q.srcText && (
            <div
              style={{
                background: '#ffffff07',
                border: '1px solid #ffffff10',
                borderRadius: '10px',
                padding: '13px 16px',
                fontSize: '13px',
                color: '#bbb',
                lineHeight: 1.7,
                marginBottom: '16px',
                whiteSpace: 'pre-line',
              }}
            >
              {q.srcText}
            </div>
          )}
          <div
            style={{
              fontSize: 'clamp(14px,3vw,17px)',
              fontWeight: 'bold',
              color: '#eee',
              marginBottom: '18px',
              lineHeight: 1.6,
              whiteSpace: 'pre-line',
            }}
          >
            {q.zadani}
          </div>
          {q.typ === 'vyber' && (
            <Vyber
              q={q}
              answered={answered}
              userAnswer={userAnswer}
              onAnswer={handleAnswer}
              accent={A}
            />
          )}
          {q.typ === 'ano_ne' && (
            <AnoNe
              q={q}
              answered={answered}
              userChoices={userAnswer}
              onAnswer={handleAnswer}
              accent={A}
            />
          )}
          {q.typ === 'razeni' && (
            <Razeni
              q={q}
              answered={answered}
              userAnswer={userAnswer}
              onAnswer={handleAnswer}
              accent={A}
            />
          )}
          {answered && q.typ !== 'razeni' && (
            <div
              style={{
                background: '#ffffff07',
                borderLeft: `3px solid ${A}`,
                borderRadius: '0 8px 8px 0',
                padding: '11px 16px',
                fontSize: '13px',
                color: '#999',
                lineHeight: 1.65,
                marginTop: '12px',
                marginBottom: '14px',
              }}
            >
              💡 <strong>Tip:</strong> {q.tip}
            </div>
          )}
          {answered && (
            <button style={nextBtn} onClick={next}>
              {qIdx + 1 >= questions.length
                ? 'Zobrazit výsledky →'
                : 'Další úloha →'}
            </button>
          )}
        </div>
      </div>
    );

  return (
    <div style={wrap}>
      <div style={card}>
        <div style={badge}>
          {meta.icon} Výsledky · {subj}
        </div>
        <div style={{ textAlign: 'center', margin: '12px 0 24px' }}>
          <div style={{ fontSize: '52px', fontWeight: 'bold', color: A }}>
            {pct}%
          </div>
          <div style={{ fontSize: '14px', color: '#555' }}>
            {bodyZisk} z {totalBody} bodů
          </div>
          <div
            style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#eee',
              marginTop: '8px',
            }}
          >
            {praise}
          </div>
        </div>
        <div style={{ marginBottom: '24px' }}>
          {log.map((l, i) => (
            <div
              key={i}
              style={{
                borderLeft: `3px solid ${l.ok ? '#00c851' : '#ff4444'}`,
                paddingLeft: '14px',
                marginBottom: '10px',
              }}
            >
              <div
                style={{
                  color: l.ok ? '#00c851' : '#ff4444',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  marginBottom: '2px',
                }}
              >
                {l.ok ? '✓' : '✗'} Úloha {i + 1} · {l.body}/{l.maxBody} bodů
              </div>
              <div style={{ fontSize: '12px', color: '#555', lineHeight: 1.4 }}>
                {l.zadani.length > 70 ? l.zadani.slice(0, 70) + '…' : l.zadani}
              </div>
            </div>
          ))}
        </div>
        <button style={nextBtn} onClick={() => startTest(subj)}>
          Znovu 🔄
        </button>
        <button
          onClick={() => setScreen('home')}
          style={{
            ...nextBtn,
            background: 'transparent',
            border: `1.5px solid ${A}40`,
            marginTop: '10px',
            color: '#777',
          }}
        >
          Vybrat jiný předmět
        </button>
      </div>
    </div>
  );
}
