import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Jak náš AI rozhodčí boduje kolo',
  dek: 'Přečte si statistiky kola a řekne, komu by ho rozhodčí dali. Naučil se to z 29 361 skutečných bodování.',
  metaDescription:
    'Na co se náš AI rozhodčí dívá, jak jsme ho trénovali, jak často se shodne s oficiálními rozhodčími UFC a co nevidí.',
  /** `day` is a date, already written out. */
  updated: (day) => `Aktualizováno ${day}`,
  intro:
    'Rozhodčí u klece sleduje kolo a vybere vítěze. Náš AI rozhodčí zápas nikdy nevidí. Dostane čísla z daného kola, porovná oba bojovníky a odpoví na jedinou otázku: komu by kolo dali rozhodčí a jak moc si tím můžeme být jistí?',
  looks: {
    title: 'Na co se dívá',
    intro: 'U každého bojovníka v každém kole čte:',
    items: [
      'Zasazené a minuté údery, rozdělené na hlavu, tělo a nohy a podle toho, jestli padly z dálky, v klinči, nebo na zemi',
      'Knockdowny',
      'Úspěšné takedowny a pokusy o ně',
      'Pokusy o submisi a přetočení',
      'Čas kontroly: jak dlouho jeden bojovník držel druhého na zemi nebo u pletiva',
    ],
    striking:
      'Nejvíc váží údery. Když jsme mu při testu údery a knockdowny schovali, shodoval se s rozhodčími mnohem méně často, skoro o 14 bodů ze 100. Schovaný čas kontroly ho stál méně než 2.',
    blind:
      'Nezná jména, kurzy, publikum ani to, kdo vyhrál předchozí kolo. Prohoďte oba bojovníky a odpověď se přesně otočí.',
  },
  trained: {
    title: 'Jak jsme ho trénovali',
    rounds:
      'Ukázali jsme mu 9 883 kol z 3 129 zápasů UFC, které došly až na body, od února 2013 do června 2026. Ke každému kolu měl bodování oficiálních rozhodčích, celkem 29 361. Naučil se, která čísla obvykle kolo vyhrávají a kolik každé z nich váží.',
    recent:
      'Novější kola váží víc, protože bodování se mění: kolo ztrácí polovinu váhy každých osm let. Uvnitř jsou tři modely, které bodují kolo každý zvlášť, a my bereme jejich průměr.',
    disagreed:
      'Když se rozhodčí na kole neshodli, naučil se i to. Proto umí říct, že kolo bylo těsné, a ne jen jmenovat vítěze.',
  },
  agrees: {
    title: 'Jak často se shodne s rozhodčími',
    intro:
      'Otestovali jsme ho na zápasech, které nikdy neviděl: 112 rozhodnutí v UFC od července do prosince 2026. Tak často vybral každý z nich stejného vítěze kola jako oficiální rozhodčí.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Jiný oficiální rozhodčí',
      ai: 'Náš AI rozhodčí',
      strikes: 'Dát kolo tomu, kdo zasadil víc významných úderů',
    },
    percent: (share) => `${share}\u00a0%`,
    close:
      'Je tedy blízko tomu, jak často se shodnou dva lidští rozhodčí, ale pořád pod nimi. Při 112 zápasech může skutečné číslo ležet kdekoli zhruba mezi 80 a 86 %.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      'Na <link>stránce se všemi zápasy</link> vypadá shoda vyšší. Většina těch zápasů byla v jeho tréninku, takže odpovědi už viděl. Férový je test výše.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'Svá čísla mají i lidé. Podívejte se, jak často se <link>každý oficiální rozhodčí</link> shodne s dalšími dvěma a s naším AI rozhodčím.',
  },
  percentage: {
    title: 'Co znamenají ta procenta',
    /** `<link>` goes to the page of that fight. */
    example:
      'Vezměte si <link>3. kolo zápasu Petr Yan vs. Merab Dvalishvili</link> na UFC 333. Dvalishvili zasadil 31 významných úderů, Yan 24, ale z 13 pokusů o takedown mu nevyšel ani jeden. Náš AI rozhodčí dal kolo Dvalishvilimu a byl si jistý jen na 57 %. Všichni tři rozhodčí ho dali Yanovi a právě tohle kolo zápas rozhodlo.',
    near: 'Číslo kolem 50 % znamená, že statistiky kolo nerozhodnou. Právě tam se rozhodčí rozcházejí a tam se nejčastěji plete i on. Ověřili jsme to na 441 rozhodnutích se starší verzí, která boduje skoro každé kolo stejně. Když se na kole shodli všichni tři rozhodčí, trefil se s nimi v 91 % případů. Když se rozdělili dva na jednoho, přidal se k těm dvěma jen v 65 % případů.',
  },
  blind: {
    title: 'Co nevidí',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>Poškození.</strong> <link>Jednotná pravidla</link> říkají rozhodčím, ať se nejdřív dívají na účinek úderů a boje na zemi. Jab i rána, která soupeřem otřese, jsou ve statistikách shodně jeden úder.',
    when: '<strong>Kdy se to stalo.</strong> Dostává součty za kolo, ne pořadí. Série úderů na konci kola se počítá stejně jako na začátku.',
    tenEight:
      '<strong>Kola 10-8.</strong> Jsou vzácná a moc mu nejdou. Ve stejném testu se starší verzí se jen zhruba polovina kol, která označil za 10-8, shodovala s některým rozhodčím.',
    deserved:
      '<strong>Kdo si to zasloužil.</strong> Učil se od skutečných rozhodčích, takže opakuje i jejich chyby. Když se s kartou rozhodčího neshodne, není to důkaz, že se rozhodčí spletli.',
  },
  scores: {
    title: 'Které zápasy boduje',
    text: 'Jen celá pětiminutová kola s úplnými statistikami, od UFC 28 v listopadu 2000. To byl první turnaj UFC podle Jednotných pravidel. Když ringový rozhodčí strhl bod, strhneme ho i z jeho karty. Nic z toho není oficiální bodování.',
  },
  tryIt: {
    title: 'Zkuste si to u příštího těsného kola',
    text: 'Než zazní bodování, zeptejte se, co by statistikám uniklo. Kdo byl otřesen? Kdo zasadil údery, které kolo otočily? Pokud vám nevyjde bojovník s více údery, je to kolo, ve kterém se náš AI rozhodčí může splést.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Trénovací data: <data>nlbair/ufc-data</data>, autor N. Bair, <license>CC BY 4.0</license>, sestaveno z UFCStats a MMA Decisions.',
};
