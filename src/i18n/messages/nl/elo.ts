import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'Hoe onze Elo werkt',
  dek: 'Eén getal per vechter, alleen opgebouwd uit resultaten: wie van wie won, en hoe. Dit is wat het in beweging zet, met echte gevechten.',
  metaDescription:
    'Hoe we elke UFC-vechter beoordelen: wat een zege waard is, waarom een verrassing zwaarder telt, wat een lange afwezigheid doet en wat het getal mist, met echte UFC-gevechten als voorbeeld.',
  /** `day` is a date, already written out. */
  updated: (day: string) => `Bijgewerkt op ${day}`,
  short: {
    title: 'De korte versie',
    what: 'Elo is een ratingsysteem uit het schaken. Elke vechter heeft een getal. Win je, dan gaat het omhoog; verlies je, dan gaat het omlaag. Versla je iemand die sterk is, dan gaat het flink omhoog. Versla je iemand van wie je hoorde te winnen, dan beweegt het nauwelijks.',
    start:
      'Een carrière die in de UFC begint, start op 1500. Een carrière die ergens anders begint, start op ongeveer 1200 en moet zich omhoog vechten. Niemand stemt, en geen vechter krijgt een bonus voor een gordel, een naam of een highlight. Het getal weet alleen wie tegen wie vocht, wie won, en hoe.',
    points: [
      'Een verrassing verschuift het getal meer dan een zege die iedereen verwachtte.',
      'Een finish door de vechter die voorstond telt zwaarder dan een krappe beslissing.',
      'Win je duidelijk, dan blijf je boven de vechter die je versloeg.',
      'Oude gevechten worden opnieuw gelezen zodra er een nieuw bij komt.',
      'Tijd weg van de kooi maakt een getal makkelijker te verschuiven, tot op zekere hoogte.',
    ],
    rest: 'De rest van deze pagina loopt ze een voor een langs.',
  },
  gap: {
    title: 'Wat een verschil in punten betekent',
    intro:
      'Het getal alleen zegt weinig. Het gaat om het verschil tussen twee vechters: hoe groter dat is, hoe vaker de hoogste zou moeten winnen.',
    /** The label of the table, for screen readers. */
    table: 'Winstkans per verschil in Elo',
    /** Column headers. */
    columns: { gap: 'Verschil', chance: 'Kans voor de hoogste vechter' },
    points: (gap: number) => `${gap} punten`,
    percent: (value: number) => `${value}%`,
    coinFlip:
      '50 punten verschil is dus bijna kop of munt. Zoek er niet te veel achter wie nr. 3 is en wie nr. 4 als hun getallen elkaar bijna raken.',
    chess:
      'In het schaken betekent 400 punten dat de favoriet tien partijen wint op elke nederlaag. In MMA winnen zulke grote favorieten veel minder vaak: één stoot beëindigt een gevecht. We hebben het gemeten op UFC-gevechten van 2012 tot 2020, en hier zijn 725 punten nodig voor tien zeges per nederlaag. Dat hield stand in de gevechten daarna.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      'Het zegt wie volgens onze Elo de favoriet is, niet wie gaat winnen, en het is geen wedadvies. <link>Hoe vaak onze Elo het goed heeft</link> wordt openlijk getoetst, jaar voor jaar.',
  },
  surprise: {
    title: 'Een verrassing verschuift het getal meer',
    text: 'Voor elk gevecht zeggen de twee getallen al wie zou moeten winnen. Het resultaat wordt daarmee vergeleken. Een favoriet die wint deed wat werd verwacht en krijgt er weinig bij. Een underdog die wint bewees dat de getallen niet klopten, en ze verschuiven flink.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra via knock-out, ronde 1',
      text: 'Onze Elo gaf Serra 16% kans. Hij stopte de kampioen in de eerste ronde, en die ene avond was 315 punten waard.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones via unanieme beslissing',
      text: 'Jones stond bijna 500 punten voor en won een krappe beslissing. Een titelverdediging, en ze was 12 punten waard.',
    },
  },
  how: {
    title: 'Hoe je wint doet ertoe',
    intro:
      'Niet elke zege zegt hetzelfde over een vechter. Daarom heeft elk resultaat een gewicht. Zo zwaar telt elke soort, op een schaal tot 100.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Finish door de vechter die duidelijk voorstond',
      typicalFinish: 'Een doorsnee finish',
      evenFinish: 'Finish in een gelijkopgaand gevecht',
      comebackFinish: 'Comebackfinish, als de winnaar duidelijk achterstond',
      wideDecision: 'Beslissing, elke ronde op elke kaart (30-27)',
      closeDecision: 'Beslissing, één ronde verschil op elke kaart (29-28)',
      splitDecision: 'Verdeelde beslissing',
      draw: 'Gelijkspel',
    },
    decisions:
      '<strong>Beslissingen.</strong> We lezen de drie scorekaarten. Hoe groter het verschil op de kaarten, hoe zwaarder de zege telt. Bij een verdeelde beslissing waren de juryleden het zelf oneens, dus die verschuift het getal nauwelijks. Een no contest telt helemaal niet.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Finishes.</strong> Een knock-out of een submission telt naar wie er tot dan toe voorstond. Om dat te weten leest een model dat op echte scorekaarten is getraind de statistieken van elke ronde, hetzelfde idee als <link>ons AI-jurylid</link>. De beslissende klap zelf blijft buiten beschouwing: we vragen wie er voorstond voordat die aankwam.',
    comeback:
      'Waarom telt een comeback minder? Een vechter die elke ronde verloor en één treffer vond, liet minder zien dan een vechter die domineerde en het daarna afmaakte. Het voorspelt ook beter: toen we het op latere gevechten testten, werden de kansen die onze Elo geeft nauwkeuriger door finishes zo te tellen.',
    same: 'Dezelfde twee vechters, acht maanden na elkaar, laten het verschil zien.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev via unanieme beslissing',
      text: 'Een krappe beslissing: bij twee juryleden was het 48-47. Ze telde voor 27 van de 100.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev via knock-out, ronde 1',
      text: 'Een knock-out in de eerste ronde telde voor 89 van de 100. De twee getallen lagen voor beide gevechten bijna gelijk, en deze zege was bijna twee keer zoveel waard als de eerste.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva via submission, ronde 5',
      text: 'Sonnen won elke ronde en liep toen in de vijfde in een submission. Het telde voor 2 van de 100. Silva hield de gordel en kreeg er 1 punt bij.',
    },
  },
  clear: {
    title: 'Na een duidelijke zege blijf je voor',
    rule: 'Een ranglijst die een vechter onder iemand zet die hij net duidelijk versloeg, ziet er verkeerd uit. Daarom hoort bij een duidelijke zege een regel: het getal van de winnaar moet boven dat van de verliezer blijven.',
    means: 'Duidelijk betekent een unanieme beslissing, of een finish terwijl je niet achterstond.',
    ends: 'De regel vervalt zodra een van deze dingen gebeurt:',
    endings: [
      'de winnaar verliest een gevecht',
      'de twee vechten opnieuw tegen elkaar',
      'een van beiden verandert van divisie',
      'er gaan twee jaar voorbij',
    ],
    others:
      'Een verdeelde beslissing, een meerderheidsbeslissing en een comebackfinish zetten de regel niet in werking. Ze tellen nog steeds, met hun normale gewicht.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan via unanieme beslissing',
      text: 'De kaarten waren krap, dus de zege telde maar voor 16 van de 100. Maar alle drie de juryleden gaven de zege aan Yan, en dat maakt de zege duidelijk. Yan begon 53 punten achter Dvalishvili en stond daarna 8 punten voor.',
    },
  },
  old: {
    title: 'Oude gevechten blijven ons iets leren',
    again:
      'De klassieke Elo wordt na een gevecht bijgewerkt en kijkt nooit meer om. De onze kijkt wel om. Elke keer dat er nieuwe resultaten binnenkomen, beoordelen we alle gevechten opnieuw, allemaal tegelijk.',
    between:
      'Daarom kan een getal tussen twee gevechten bewegen. Als de vechter die je versloeg aan een reeks begint, was je zege beter dan ze leek, en je getal stijgt terwijl je thuis zit.',
    khabib: {
      title: 'Khabib Nurmagomedov, twee jaar zonder gevecht',
      result: 'April 2014 tot april 2016',
      text: 'Khabib versloeg Rafael dos Anjos in april 2014 en vocht daarna twee jaar niet. In die tijd won dos Anjos er vijf op rij en pakte hij de titel in het lichtgewicht. Elk van die zeges deed die van Khabib er beter uitzien.',
    },
    thatNight:
      'Op de pagina van een gevecht is de Elo voor en na het getal zoals het die avond stond, met alleen de gevechten tot dan toe. Het leent nooit iets van de toekomst.',
  },
  away: {
    title: 'Tijd weg van de kooi',
    text: 'Mensen veranderen. Een vechter die na een lange pauze terugkomt kan beter zijn, slechter, of gewoon ouder. Hoe langer de tijd tussen twee gevechten, hoe minder het oude getal het nieuwe vasthoudt, en hoe meer het comebackgevecht het kan verschuiven.',
    ceiling:
      'Dat stopt bij drie jaar. Een vechter die negen jaar weg was, wordt behandeld als een die drie jaar weg was.',
  },
  outside: {
    title: 'Gevechten buiten de UFC tellen ook',
    text: 'Weinig carrières beginnen in de UFC. Daarom tellen we ook professionele gevechten in andere organisaties mee, van de grote competities tot kleine lokale shows. Dezelfde zege telt daar voor 41% van wat ze in de UFC telt. We probeerden gewichten van nul tot gelijk aan de UFC, en dit voorspelde UFC-gevechten het best.',
    arrive:
      'Een nieuwkomer neemt die carrière mee. Versla elders goede vechters en je stapt de UFC binnen met een hoog getal. Het maakte het grootste verschil in gevechten met een nieuwkomer: sinds 2021 won de vechter die volgens onze Elo de favoriet was 63% daarvan, tegen 56% zonder die carrières.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje via knock-out, ronde 2',
      text: 'Dit was het UFC-debuut van Justin Gaethje, na 17 zeges in 17 gevechten elders. Dat was nog voor de eerste stoot een getal van bijna 2000 waard.',
    },
  },
  ranked: {
    title: 'Wie op de ranglijst komt',
    intro: 'Elke vechter heeft een getal. Om op een ranglijst te staan heeft een vechter nodig:',
    needs: [
      'drie UFC-gevechten',
      'een gevecht in de laatste 18 maanden',
      'niet gestopt zijn en niet uit de UFC vertrokken zijn',
    ],
    division:
      'Een vechter staat in de divisie van zijn of haar laatste gevecht. Pound for pound zijn gewoon de hoogste getallen over alle divisies heen, met mannen en vrouwen in aparte lijsten.',
    active:
      'Een actieve vechter toont het getal van vandaag. Alle anderen tonen het getal na hun laatste UFC-gevecht.',
    only: 'Alleen UFC-vechters staan op de ranglijsten, maar hun gevechten in andere organisaties tellen mee in het getal. Dit is onze eigen ranglijst, niet die van de UFC. We tonen de ranglijst van de UFC alleen naast de onze zodat je kunt vergelijken. Ze telt nooit mee in onze getallen.',
  },
  blind: {
    title: 'Wat het niet kan zien',
    items: [
      '<strong>Gevechten buiten de UFC, van dichtbij.</strong> We weten wie won en hoe, maar niet wie voorstond of wat de kaarten zeiden. En van een tegenstander die nooit de UFC haalde, missen we misschien een deel van de carrière.',
      '<strong>Alles wat geen resultaat is.</strong> Blessures, leeftijd, een zware weight cut, een gevecht dat een week van tevoren werd aangenomen: het getal weet het niet.',
      '<strong>Stijlen.</strong> Het heeft één getal per vechter. Het kan niet zeggen dat een worstelaar een lastige tegenstander is voor een bepaalde striker.',
      '<strong>Een nieuwe divisie.</strong> Het getal verhuist mee met de vechter. Het weet niet wat 15 pond extra gaat doen.',
      '<strong>Vechters met weinig gevechten.</strong> Na twee of drie gevechten is een getal een ruwe schatting. Het wordt met elk gevecht stabieler.',
    ],
  },
  chess: {
    title: 'Waarom het niet helemaal de Elo van het schaken is',
    /** `<link>` goes to the paper of the method. */
    method:
      'We noemen het Elo omdat het idee en de schaal hetzelfde zijn. De wiskunde eronder is een nieuwere methode, <link>Whole-History Rating</link>, door Rémi Coulom gemaakt voor het spel go. Dat is het deel dat alle gevechten opnieuw leest. De gewichten per soort zege, de regel van de duidelijke zege en het plafond van drie jaar zijn van ons.',
    tested:
      'We kozen ze elk door te testen op gevechten die de methode niet had gezien: afstellen op 2012 tot 2020, daarna controleren vanaf 2021. Een regel blijft alleen als hij de voorspellingen niet slechter maakt.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'Wat er veranderde',
    outside: (day: string) =>
      `<strong>${day}.</strong> De carrière van een vechter buiten de UFC ging meetellen, voor 41% van het gewicht. Daarvoor begon elke nieuwkomer op 1500.`,
    ceiling: (day: string) =>
      `<strong>${day}.</strong> Tijd weg van de kooi maakt een getal nu hooguit drie jaar lang losser. Daarvoor was er geen plafond.`,
    finishes: (day: string) =>
      `<strong>${day}.</strong> Een finish ging tellen naar wie er voorstond, en na een duidelijke zege blijft de winnaar voortaan voor.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'Zie het aan het werk',
    rankings: '<link>De ranglijsten</link>, pound for pound en per divisie',
    records: '<link>De beste cijfers en de grootste verrassingen</link>',
    compare: '<link>Vergelijk twee vechters</link> en zie wie volgens onze Elo de favoriet is',
    fights: 'Elke gevechtspagina zegt ook wat het resultaat met elk getal deed, en waarom.',
  },
};
