import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'Så funkar vår Elo',
  dek: 'En siffra per fighter, byggd bara på resultat: vem som slog vem, och hur. Här är det som flyttar den, med riktiga matcher.',
  metaDescription:
    'Så rankar vi varje UFC-fighter: vad en vinst är värd, varför en skräll väger tyngre, vad ett uppehåll gör och vad siffran missar, med riktiga UFC-matcher som exempel.',
  /** `day` is a date, already written out. */
  updated: (day) => `Uppdaterad ${day}`,
  short: {
    title: 'Den korta versionen',
    what: 'Elo är ett rankingsystem från schack. Varje fighter har en siffra. Vinn och den går upp, förlora och den går ner. Slå någon stark och den går upp mycket. Slå någon du förväntades slå och den rör sig knappt.',
    start:
      'En karriär som börjar i UFC börjar på 1500. En som börjar någon annanstans börjar på ungefär 1200 och får jobba sig uppåt. Ingen röstar, och ingen fighter får bonus för ett bälte, ett namn eller en highlight. Siffran vet bara vem som mötte vem, vem som vann och hur.',
    points: [
      'En skräll flyttar siffran mer än en vinst som alla väntade sig.',
      'Ett avslut av fightern som ledde väger tyngre än ett jämnt domslut.',
      'Vinn tydligt och du stannar före fightern du slog.',
      'Gamla matcher läses om varje gång en ny kommer in.',
      'Ett uppehåll gör en siffra lättare att flytta, upp till en gräns.',
    ],
    rest: 'Resten av sidan går igenom dem en i taget.',
  },
  gap: {
    title: 'Vad ett avstånd i poäng betyder',
    intro:
      'Siffran i sig säger inte mycket. Det som räknas är avståndet mellan två fighters: ju större det är, desto oftare borde den med högst siffra vinna.',
    /** The label of the table, for screen readers. */
    table: 'Vinstchans efter avstånd i Elo',
    /** Column headers. */
    columns: { gap: 'Avstånd', chance: 'Chans för fightern med högst Elo' },
    points: (gap) => `${gap} poäng`,
    percent: (value) => `${value}\u00a0%`,
    coinFlip:
      'Så 50 poängs avstånd är nära slantsingling. Läs inte in för mycket i vem som är nr\u00a03 och vem som är nr\u00a04 när deras siffror nästan nuddar varandra.',
    chess:
      'I schack betyder 400 poäng att favoriten vinner tio partier per förlust. I MMA vinner så stora favoriter mycket mer sällan: ett slag kan avsluta en match. Vi mätte det på UFC-matcher från 2012 till 2020, och här krävs 725 poäng för tio vinster per förlust. Det höll även på matcherna efter det.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      'Den säger vem vår Elo håller som favorit, inte vem som kommer att vinna, och den är inget speltips. <link>Hur ofta vår Elo har rätt</link> granskas öppet, år för år.',
  },
  surprise: {
    title: 'En överraskning flyttar siffran mer',
    text: 'Före varje match säger de två siffrorna redan vem som borde vinna. Resultatet jämförs med det. En favorit som vinner gjorde det som väntades och tjänar lite. En underdog som vinner visade att siffrorna hade fel, och då rör de sig mycket.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra på knockout, rond 1',
      text: 'Vår Elo gav Serra 16\u00a0% chans. Han stoppade mästaren i första ronden, och en enda kväll var värd 315 poäng.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones på enhälligt domslut',
      text: 'Jones låg nästan 500 poäng före och vann ett jämnt domslut. Ett titelförsvar, och det var värt 12 poäng.',
    },
  },
  how: {
    title: 'Hur du vinner spelar roll',
    intro:
      'Alla vinster säger inte samma sak om en fighter. Därför har varje resultat en vikt. Så här mycket räknas varje sort, av 100.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Avslut av fightern som ledde tydligt',
      typicalFinish: 'Ett typiskt avslut',
      evenFinish: 'Avslut i en jämn match',
      comebackFinish: 'Avslut i underläge, när vinnaren låg tydligt efter',
      wideDecision: 'Domslut, alla ronder på alla kort (30–27)',
      closeDecision: 'Domslut, en ronds marginal på alla kort (29–28)',
      splitDecision: 'Delat domslut',
      draw: 'Oavgjort',
    },
    decisions:
      '<strong>Domslut.</strong> Vi läser de tre domarkorten. Ju större marginal domarna hade, desto mer räknas vinsten. I ett delat domslut var domarna själva oense, så det flyttar knappt siffran. En no contest räknas inte alls.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Avslut.</strong> En knockout eller en submission räknas efter vem som ledde fram till dess. För att veta det läser en modell som tränats på riktiga domarkort statistiken från varje rond, samma idé som <link>vår AI-domare</link>. Själva avslutet lämnas utanför: det vi frågar är vem som låg före innan det kom.',
    comeback:
      'Varför räkna en vändning mindre? En fighter som förlorade varje rond och hittade ett slag visade mindre än en fighter som dominerade och sedan avslutade. Det förutsäger också bättre: när vi testade på senare matcher blev chanserna som vår Elo ger mer träffsäkra med avslut räknade så här.',
    same: 'Samma två fighters, med åtta månaders mellanrum, visar skillnaden.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev på enhälligt domslut',
      text: 'Ett jämnt domslut: två domare hade 48–47. Det räknades som 27 av 100.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev på knockout, rond 1',
      text: 'En knockout i första ronden räknades som 89 av 100. De två siffrorna var nästan lika före båda matcherna, och den här vinsten var värd nästan dubbelt så mycket som den första.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva på submission, rond 5',
      text: 'Sonnen vann varje rond och åkte sedan fast i en submission i den femte. Det räknades som 2 av 100. Silva behöll bältet och fick 1 poäng.',
    },
  },
  clear: {
    title: 'En tydlig vinst håller dig före',
    rule: 'En ranking som sätter en fighter under någon som den just har slagit tydligt ser fel ut. Därför kommer en tydlig vinst med en regel: vinnarens siffra måste ligga kvar över förlorarens.',
    means: 'Tydlig betyder ett enhälligt domslut, eller ett avslut när du inte låg efter.',
    ends: 'Regeln upphör när något av detta händer:',
    endings: [
      'vinnaren förlorar en match',
      'de två möts igen',
      'en av dem byter viktklass',
      'två år går',
    ],
    others:
      'Ett delat domslut, ett majoritetsdomslut och ett avslut i underläge utlöser den inte. De räknas ändå, med sin vanliga vikt.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan på enhälligt domslut',
      text: 'Korten var jämna, så vinsten räknades bara som 16 av 100. Men alla tre domarna hade Yan, och det gör den tydlig. Yan gick in 53 poäng efter Dvalishvili och kom ut 8 före.',
    },
  },
  old: {
    title: 'Gamla matcher lär oss fortfarande saker',
    again:
      'Klassisk Elo uppdateras efter en match och ser sig aldrig om. Vår ser sig om. Varje gång nya resultat kommer in räknar vi om alla matcher, alla på en gång.',
    between:
      'Därför kan en siffra röra sig mellan matcher. Om fightern du slog radar upp vinster var din vinst bättre än den såg ut, och din siffra går upp medan du sitter hemma.',
    khabib: {
      title: 'Khabib Nurmagomedov, två år utan match',
      result: 'April 2014 till april 2016',
      text: 'Khabib slog Rafael dos Anjos i april 2014 och gick sedan ingen match på två år. Under den tiden vann dos Anjos fem raka och tog lättviktstiteln. Var och en av de vinsterna fick Khabibs vinst att se bättre ut.',
    },
    thatNight:
      'På en matchs sida är Elo före och efter siffran som den var den kvällen, med bara matcherna fram till dess. Den lånar aldrig från framtiden.',
  },
  away: {
    title: 'Uppehåll',
    text: 'Folk förändras. En fighter som kommer tillbaka efter ett långt uppehåll kan vara bättre, sämre eller bara äldre. Så ju längre tid det går mellan två matcher, desto mindre håller den gamla siffran fast den nya, och desto mer kan comebackmatchen flytta den.',
    ceiling:
      'Det slutar vid tre år. En fighter som var borta i nio behandlas som en som var borta i tre.',
  },
  outside: {
    title: 'Matcher utanför UFC räknas också',
    text: 'Få karriärer börjar i UFC. Därför räknar vi också proffsmatcher i andra organisationer, från de stora ligorna till små lokala galor. Samma vinst räknas 41\u00a0% så mycket där som i UFC. Vi testade vikter från noll upp till samma som UFC, och just den vikten förutsade UFC-matcher bäst.',
    arrive:
      'En nykomling tar med sig den karriären. Slå bra fighters på annat håll och du kliver in i UFC med en hög siffra. Störst skillnad gjorde det i matcher med en nykomling: sedan 2021 har fightern som vår Elo höll som favorit vunnit 63\u00a0% av dem, mot 56\u00a0% utan de karriärerna.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje på knockout, rond 2',
      text: 'Det här var UFC-debuten för Justin Gaethje, efter 17 vinster på 17 matcher på annat håll. Det var värt en siffra nära 2000 före det första slaget.',
    },
  },
  ranked: {
    title: 'Vem som rankas',
    intro: 'Varje fighter har en siffra. För att vara med i en ranking behöver en fighter:',
    needs: [
      'tre UFC-matcher',
      'en match de senaste 18 månaderna',
      'inte ha lagt av eller lämnat UFC',
    ],
    division:
      'En fighter rankas i viktklassen för sin senaste match. Pound for pound är helt enkelt de högsta siffrorna i alla viktklasser, med herrar och damer i var sin lista.',
    active:
      'En aktiv fighter visar dagens siffra. Alla andra visar siffran efter sin senaste UFC-match.',
    only: 'Bara UFC-fighters är med i rankingarna, men deras matcher i andra organisationer räknas in i siffran. Det här är vår egen ranking, inte UFC:s. Vi visar UFC:s ranking bredvid vår bara för att du ska kunna jämföra. Den påverkar aldrig våra siffror.',
  },
  blind: {
    title: 'Vad den inte kan se',
    items: [
      '<strong>Matcher utanför UFC, på nära håll.</strong> Vi vet vem som vann och hur, men inte vem som ledde eller vad korten sa. Och för en motståndare som aldrig nådde UFC kan vi sakna en del av karriären.',
      '<strong>Allt som inte är ett resultat.</strong> Skador, ålder, en tuff viktminskning, en match som togs med en veckas varsel: siffran vet inget om det.',
      '<strong>Stilar.</strong> Den har en siffra per fighter. Den kan inte säga att en brottare är en dålig matchning för en viss striker.',
      '<strong>En ny viktklass.</strong> Siffran följer med fightern. Den vet inte vad 15 pund till (ungefär 7 kilo) gör.',
      '<strong>Fighters med få matcher.</strong> Efter två eller tre matcher är en siffra en grov gissning. Den blir stadigare för varje match.',
    ],
  },
  chess: {
    title: 'Varför det inte riktigt är schackets Elo',
    /** `<link>` goes to the paper of the method. */
    method:
      'Vi kallar det Elo eftersom idén och skalan är desamma. Matematiken under är en nyare metod som heter <link>Whole-History Rating</link>, skapad av Rémi Coulom för brädspelet go. Det är den delen som läser om alla matcher. Vikterna per sorts vinst, regeln om tydlig vinst och taket på tre år är våra egna.',
    tested:
      'Vi valde var och en genom att testa på matcher som metoden inte hade sett: justera på 2012 till 2020, kontrollera sedan på 2021 och framåt. En regel får bara vara kvar om den inte gör förutsägelserna sämre.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'Vad som har ändrats',
    outside: (day) =>
      `<strong>${day}.</strong> En fighters karriär utanför UFC började räknas, med 41\u00a0% av vikten. Tidigare började varje nykomling på 1500.`,
    ceiling: (day) =>
      `<strong>${day}.</strong> Ett uppehåll gör nu en siffra lättare att flytta i högst tre år. Tidigare fanns inget tak.`,
    finishes: (day) =>
      `<strong>${day}.</strong> Ett avslut började räknas efter vem som ledde, och en tydlig vinst började hålla vinnaren före.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'Se den i arbete',
    rankings: '<link>Rankingarna</link>, pound for pound och per viktklass',
    records: '<link>De bästa siffrorna och de största skrällarna</link>',
    compare: '<link>Jämför två fighters</link> och se vem vår Elo håller som favorit',
    fights: 'Varje matchsida säger också vad resultatet gjorde med varje siffra, och varför.',
  },
};
