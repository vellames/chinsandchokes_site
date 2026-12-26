import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'Jak funguje naše Elo',
  dek: 'Jedno číslo pro každého bojovníka, postavené jen na výsledcích: kdo koho porazil a jak. Tady je, co s ním hýbe, na skutečných zápasech.',
  metaDescription:
    'Jak hodnotíme každého bojovníka UFC: jakou cenu má výhra, proč překvapení váží víc, co udělá pauza a co číslo nevidí, na příkladech skutečných zápasů UFC.',
  /** `day` is a date, already written out. */
  updated: (day) => `Aktualizováno ${day}`,
  short: {
    title: 'Ve zkratce',
    what: 'Elo je hodnoticí systém ze šachu. Každý bojovník má číslo. Vyhraje a číslo jde nahoru, prohraje a jde dolů. Porazí někoho silného a vyskočí hodně. Porazí někoho, koho porazit měl, a skoro se nepohne.',
    start:
      'Kariéra, která začne v UFC, startuje na 1500. Ta, která začne kdekoli jinde, startuje zhruba na 1200 a nahoru si musí cestu vybojovat. Nikdo nehlasuje a žádný bojovník nedostává bonus za pás, jméno ani efektní ukončení. Číslo ví jen to, kdo s kým zápasil, kdo vyhrál a jak.',
    points: [
      'Překvapení pohne číslem víc než výhra, kterou čekali všichni.',
      'Ukončení od bojovníka, který vedl, váží víc než těsné rozhodnutí.',
      'Kdo vyhraje jasně, zůstane před tím, koho porazil.',
      'Staré zápasy se čtou znovu pokaždé, když přibude nový.',
      'Po pauze se číslo hýbe snáz, ale jen do určité míry.',
    ],
    rest: 'Zbytek stránky je probírá jeden po druhém.',
  },
  gap: {
    title: 'Co znamená rozdíl v bodech',
    intro:
      'Samotné číslo říká málo. Důležitý je rozdíl mezi dvěma bojovníky: čím je větší, tím častěji by měl vyhrát ten s vyšším číslem.',
    /** The label of the table, for screen readers. */
    table: 'Šance na výhru podle rozdílu v Elo',
    /** Column headers. */
    columns: { gap: 'Rozdíl', chance: 'Šance bojovníka s vyšším číslem' },
    points: (gap) => `${gap} bodů`,
    percent: (value) => `${value}\u00a0%`,
    coinFlip:
      'Rozdíl 50 bodů je tedy skoro hod mincí. Nevyvozujte moc z toho, kdo je č. 3 a kdo č. 4, když se jejich čísla skoro dotýkají.',
    chess:
      'V šachu znamená 400 bodů, že favorit vyhraje deset partií na jednu prohru. V MMA takhle velcí favorité vyhrávají mnohem méně často: zápas ukončí jediná rána. Změřili jsme to na zápasech UFC z let 2012 až 2020 a na deset výher na jednu prohru je tu potřeba 725 bodů. Na zápasech od té doby se to potvrdilo.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      'Říká, koho naše Elo favorizuje, ne kdo vyhraje, a není to sázkařská rada. <link>Jak často se naše Elo trefí</link>, kontrolujeme veřejně, rok po roce.',
  },
  surprise: {
    title: 'Překvapení pohne číslem víc',
    text: 'Před každým zápasem už obě čísla říkají, kdo by měl vyhrát. Výsledek se s tím porovná. Favorit, který vyhraje, udělal, co se čekalo, a získá málo. Outsider, který vyhraje, ukázal, že se čísla mýlila, a ta se pohnou hodně.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra, knokaut v 1. kole',
      text: 'Naše Elo dávalo Serrovi šanci 16 %. Šampiona ukončil v prvním kole a jeden večer měl cenu 315 bodů.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones, jednomyslné rozhodnutí',
      text: 'Jones měl náskok skoro 500 bodů a vyhrál těsně na body. Obhajoba titulu, a měla cenu 12 bodů.',
    },
  },
  how: {
    title: 'Záleží na tom, jak vyhrajete',
    intro:
      'Ne každá výhra říká o bojovníkovi totéž. Každý výsledek má proto svou váhu. Tady je, kolik který druh váží, ze 100.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Ukončení od bojovníka, který jasně vedl',
      typicalFinish: 'Běžné ukončení',
      evenFinish: 'Ukončení ve vyrovnaném zápase',
      comebackFinish: 'Ukončení po obratu, když vítěz jasně prohrával',
      wideDecision: 'Rozhodnutí, všechna kola na všech kartách (30-27)',
      closeDecision: 'Rozhodnutí o jedno kolo na všech kartách (29-28)',
      splitDecision: 'Dělené rozhodnutí',
      draw: 'Remíza',
    },
    decisions:
      '<strong>Rozhodnutí.</strong> Čteme všechny tři karty rozhodčích. Čím větší rozdíl na nich byl, tím víc výhra váží. Při děleném rozhodnutí se neshodli sami rozhodčí, takže číslem skoro nepohne. Zápas bez výsledku se nepočítá vůbec.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Ukončení.</strong> Knokaut nebo submise váží podle toho, kdo do té doby vedl. Abychom to věděli, čte statistiky každého kola model natrénovaný na skutečných kartách rozhodčích, stejný princip jako <link>náš AI rozhodčí</link>. Samotný ukončující úder vynecháváme: ptáme se, kdo vedl, než dopadl.',
    comeback:
      'Proč počítat obrat méně? Bojovník, který prohrával každé kolo a našel jednu ránu, ukázal méně než ten, kdo dominoval a pak ukončil. A taky to lépe předpovídá: když jsme to testovali na pozdějších zápasech, šance, které naše Elo dává, byly s takto počítanými ukončeními přesnější.',
    same: 'Stejní dva bojovníci, osm měsíců od sebe, ukazují ten rozdíl.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev, jednomyslné rozhodnutí',
      text: 'Těsné rozhodnutí: dva rozhodčí to měli 48-47. Vážilo 27 ze 100.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev, knokaut v 1. kole',
      text: 'Knokaut v prvním kole vážil 89 ze 100. Před oběma zápasy byla obě čísla skoro vyrovnaná a tahle výhra měla skoro dvakrát větší cenu než ta první.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva, submise v 5. kole',
      text: 'Sonnen vyhrával každé kolo a v pátém se chytil do submise. Vážilo to 2 ze 100. Silva si udržel pás a získal 1 bod.',
    },
  },
  clear: {
    title: 'Jasná výhra vás udrží vepředu',
    rule: 'Žebříček, který dá bojovníka pod někoho, koho právě jasně porazil, vypadá špatně. Jasná výhra má proto pravidlo: číslo vítěze musí zůstat nad číslem poraženého.',
    means: 'Jasná znamená jednomyslné rozhodnutí, nebo ukončení, když jste neprohrávali.',
    ends: 'Pravidlo končí, když nastane jedna z těchto věcí:',
    endings: [
      'vítěz prohraje zápas',
      'ti dva se utkají znovu',
      'jeden z nich změní divizi',
      'uplynou dva roky',
    ],
    others:
      'Dělené rozhodnutí, většinové rozhodnutí a ukončení po obratu ho nespouštějí. Počítají se dál, svou běžnou vahou.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan, jednomyslné rozhodnutí',
      text: 'Karty byly těsné, takže výhra vážila jen 16 ze 100. Ale všichni tři rozhodčí měli Yana, a tím je jasná. Yan šel do zápasu 53 bodů za Dvalishvilim a vyšel z něj 8 bodů před ním.',
    },
  },
  old: {
    title: 'Staré zápasy nás učí dál',
    again:
      'Klasické Elo se po zápase přepočítá a už se neohlíží. To naše se ohlíží. Pokaždé, když přijdou nové výsledky, ohodnotíme znovu všechny zápasy, všechny najednou.',
    between:
      'Proto se číslo může pohnout i mezi zápasy. Když se soupeři, kterého jste porazili, začne dařit, byla vaše výhra lepší, než vypadala, a vaše číslo roste, i když sedíte doma.',
    khabib: {
      title: 'Khabib Nurmagomedov, dva roky bez zápasu',
      result: 'Duben 2014 až duben 2016',
      text: 'Khabib porazil v dubnu 2014 Rafaela dos Anjose a dva roky nezápasil. Dos Anjos za tu dobu vyhrál pětkrát v řadě a získal titul v lehké váze. Každá z těch výher vylepšila i tu Khabibovu.',
    },
    thatNight:
      'Na stránce zápasu je Elo před a po takové, jaké bylo ten večer, jen podle zápasů do té doby. Z budoucnosti si nikdy nic nepůjčuje.',
  },
  away: {
    title: 'Pauza',
    text: 'Lidé se mění. Bojovník, který se vrací po dlouhé pauze, může být lepší, horší, nebo jen starší. Čím delší je tedy mezera mezi dvěma zápasy, tím méně staré číslo drží to nové a tím víc s ním může návrat pohnout.',
    ceiling:
      'Končí to na třech letech. S bojovníkem, který byl pryč devět let, se zachází stejně jako s tím, kdo byl pryč tři.',
  },
  outside: {
    title: 'Počítají se i zápasy mimo UFC',
    text: 'V UFC začíná jen málo kariér. Počítáme proto i profesionální zápasy v jiných organizacích, od velkých lig po malé místní turnaje. Stejná výhra tam váží 41 % toho, co v UFC. Zkoušeli jsme váhy od nuly až po stejnou jako v UFC a tahle předpovídala zápasy UFC nejlíp.',
    arrive:
      'Nováček si tu kariéru nese s sebou. Kdo jinde poráží dobré bojovníky, vstupuje do UFC s vysokým číslem. Největší rozdíl to udělalo v zápasech s nováčkem: od roku 2021 v nich vyhrál bojovník, kterého naše Elo favorizovalo, v 63 % případů, oproti 56 % bez těchto kariér.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje, knokaut ve 2. kole',
      text: 'Byl to debut Justina Gaethjeho v UFC, po 17 výhrách ze 17 zápasů jinde. To znamenalo číslo blízko 2000 ještě před prvním úderem.',
    },
  },
  ranked: {
    title: 'Kdo se dostane do žebříčku',
    intro: 'Číslo má každý bojovník. Aby byl v žebříčku, potřebuje:',
    needs: [
      'tři zápasy v UFC',
      'zápas v posledních 18 měsících',
      'neukončit kariéru a neodejít z UFC',
    ],
    division:
      'Bojovník je v žebříčku divize, ve které měl poslední zápas. Žebříček bez rozdílu vah jsou prostě nejvyšší čísla napříč všemi divizemi, muži a ženy zvlášť.',
    active:
      'Aktivní bojovník ukazuje dnešní číslo. Kdokoli jiný ukazuje číslo po svém posledním zápase v UFC.',
    only: 'V žebříčcích jsou jen bojovníci UFC, ale do čísla se jim počítají i zápasy v jiných organizacích. Je to náš vlastní žebříček, ne žebříček UFC. Ten ukazujeme vedle našeho jen pro srovnání. Do našich čísel nikdy nevstupuje.',
  },
  blind: {
    title: 'Co nevidí',
    items: [
      '<strong>Zápasy mimo UFC zblízka.</strong> Víme, kdo vyhrál a jak, ale ne, kdo vedl, ani co říkaly karty rozhodčích. A u soupeře, který se do UFC nikdy nedostal, nám může chybět část kariéry.',
      '<strong>Nic, co není výsledek.</strong> Zranění, věk, špatné shazování váhy, zápas vzatý týden předem: o tom číslo neví.',
      '<strong>Styly.</strong> Má jedno číslo na bojovníka. Neumí říct, že zápasník je pro určitého postojáře nepříjemný soupeř.',
      '<strong>Novou divizi.</strong> Číslo jde s bojovníkem. Neví, co udělá 15 liber navíc.',
      '<strong>Bojovníky s málo zápasy.</strong> Po dvou třech zápasech je číslo hrubý odhad. S každým dalším zápasem je stabilnější.',
    ],
  },
  chess: {
    title: 'Proč to není úplně šachové Elo',
    /** `<link>` goes to the paper of the method. */
    method:
      'Říkáme tomu Elo, protože myšlenka i stupnice jsou stejné. Matematika pod tím je novější metoda <link>Whole-History Rating</link>, kterou vytvořil Rémi Coulom pro hru go. To ona čte všechny zápasy znovu. Váhy podle druhu výhry, pravidlo jasné výhry a tříletý strop jsou naše.',
    tested:
      'Každou z těch věcí jsme vybrali testem na zápasech, které metoda neviděla: ladění na letech 2012 až 2020, kontrola od roku 2021 dál. Pravidlo zůstane, jen když předpovědi nezhorší.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'Co se změnilo',
    outside: (day) =>
      `<strong>${day}.</strong> Začala se počítat kariéra bojovníka mimo UFC, se 41 % váhy. Dřív každý nováček startoval na 1500.`,
    ceiling: (day) =>
      `<strong>${day}.</strong> Pauza teď číslo uvolňuje nejvýš tři roky. Dřív žádný strop nebyl.`,
    finishes: (day) =>
      `<strong>${day}.</strong> Ukončení se začalo počítat podle toho, kdo vedl, a jasná výhra začala držet vítěze vepředu.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'Podívejte se na to v praxi',
    rankings: '<link>Žebříčky</link>, bez rozdílu vah i podle divizí',
    records: '<link>Nejlepší čísla a největší překvapení</link>',
    compare: '<link>Srovnejte dva bojovníky</link> a uvidíte, koho naše Elo favorizuje',
    fights: 'Na stránce každého zápasu je také, co výsledek udělal s oběma čísly a proč.',
  },
};
