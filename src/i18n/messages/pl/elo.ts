import { plural } from '@/core/format';
import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'Jak działa nasze Elo',
  dek: 'Jedna liczba na zawodnika, zbudowana tylko z wyników: kto kogo pokonał i w jaki sposób. Oto co nią rusza, na prawdziwych walkach.',
  metaDescription:
    'Jak oceniamy każdego zawodnika UFC: ile warta jest wygrana, dlaczego niespodzianka liczy się bardziej, co robi przerwa i czego liczba nie widzi, na przykładach prawdziwych walk UFC.',
  /** `day` is a date, already written out. */
  updated: (day) => `Aktualizacja: ${day}`,
  short: {
    title: 'Wersja krótka',
    what: 'Elo to system rankingowy z szachów. Każdy zawodnik ma liczbę. Wygrywasz, to rośnie, przegrywasz, to spada. Pokonasz kogoś mocnego, to rośnie mocno. Pokonasz kogoś, kogo miałeś pokonać, to ledwie drgnie.',
    start:
      'Kariera zaczęta w UFC startuje od 1500. Zaczęta gdziekolwiek indziej startuje od około 1200 i musi sama zapracować na więcej. Nikt nie głosuje i nikt nie dostaje premii za pas, nazwisko czy efektowną akcję. Liczba wie tylko, kto z kim walczył, kto wygrał i w jaki sposób.',
    points: [
      'Niespodzianka rusza liczbą bardziej niż wygrana, której wszyscy się spodziewali.',
      'Wygrana przed czasem zawodnika, który prowadził, liczy się bardziej niż bliska decyzja.',
      'Wygraj wyraźnie, a zostaniesz przed pokonanym rywalem.',
      'Stare walki czytamy od nowa za każdym razem, gdy dochodzi nowa.',
      'Przerwa sprawia, że liczbę łatwiej ruszyć, ale tylko do pewnej granicy.',
    ],
    rest: 'Reszta tej strony omawia te punkty po kolei.',
  },
  gap: {
    title: 'Co oznacza różnica punktów',
    intro:
      'Sama liczba mówi niewiele. Liczy się różnica między dwoma zawodnikami: im większa, tym częściej powinien wygrywać ten wyżej.',
    /** The label of the table, for screen readers. */
    table: 'Szansa na wygraną według różnicy w Elo',
    /** Column headers. */
    columns: { gap: 'Różnica', chance: 'Szansa zawodnika z wyższym Elo' },
    points: (gap) =>
      `${gap} ${plural('pl', gap, { one: 'punkt', few: 'punkty', many: 'punktów', other: 'punktów' })}`,
    percent: (value) => `${value}%`,
    coinFlip:
      '50 punktów różnicy to więc prawie rzut monetą. Nie przywiązuj wagi do tego, kto jest nr 3, a kto nr 4, gdy ich liczby prawie się stykają.',
    chess:
      'W szachach 400 punktów oznacza, że faworyt wygrywa dziesięć partii na każdą przegraną. W MMA tak duzi faworyci wygrywają znacznie rzadziej: jeden cios kończy walkę. Zmierzyliśmy to na walkach UFC z lat 2012–2020 i tutaj na dziesięć wygranych na jedną porażkę potrzeba 725 punktów. Potwierdziło się to na walkach z kolejnych lat.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      'To mówi, kto jest faworytem według naszego Elo, a nie kto wygra, i nie jest poradą bukmacherską. <link>Jak często nasze Elo ma rację</link>, sprawdzamy jawnie, rok po roku.',
  },
  surprise: {
    title: 'Niespodzianka rusza liczbą bardziej',
    text: 'Przed każdą walką dwie liczby już mówią, kto powinien wygrać. Wynik porównujemy z tym oczekiwaniem. Faworyt, który wygrywa, zrobił to, czego się spodziewano, i zyskuje niewiele. Underdog, który wygrywa, pokazał, że liczby się myliły, więc mocno się zmieniają.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra przez nokaut, runda 1',
      text: 'Według naszego Elo Serra miał 16% szans. Skończył mistrza w pierwszej rundzie i jeden wieczór był wart 315 punktów.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones przez jednogłośną decyzję',
      text: 'Jones miał prawie 500 punktów przewagi i wygrał bliską decyzją. Obrona pasa, a była warta 12 punktów.',
    },
  },
  how: {
    title: 'Liczy się to, jak wygrywasz',
    intro:
      'Nie każda wygrana mówi o zawodniku to samo. Dlatego każdy wynik ma wagę. Oto ile liczy się każdy rodzaj, w skali do 100.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Wygrana przed czasem zawodnika, który wyraźnie prowadził',
      typicalFinish: 'Typowa wygrana przed czasem',
      evenFinish: 'Wygrana przed czasem w wyrównanej walce',
      comebackFinish:
        'Wygrana przed czasem po odwróceniu losów walki, gdy zwycięzca wyraźnie przegrywał',
      wideDecision: 'Decyzja, wszystkie rundy na każdej karcie (30-27)',
      closeDecision: 'Decyzja, jedna runda różnicy na każdej karcie (29-28)',
      splitDecision: 'Niejednogłośna decyzja',
      draw: 'Remis',
    },
    decisions:
      '<strong>Decyzje.</strong> Czytamy trzy karty punktowe. Im wyraźniej sędziowie widzieli wygraną, tym więcej ona znaczy. Przy niejednogłośnej decyzji sami sędziowie się nie zgadzali, więc liczba ledwie się rusza. Walka uznana za nieodbytą nie liczy się wcale.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Wygrane przed czasem.</strong> Nokaut albo poddanie liczy się według tego, kto prowadził do tego momentu. Żeby to wiedzieć, model wytrenowany na prawdziwych kartach punktowych czyta statystyki każdej rundy, na tej samej zasadzie co <link>nasz sędzia AI</link>. Sam kończący cios pomijamy: pytamy, kto prowadził, zanim on doszedł.',
    comeback:
      'Dlaczego odwrócenie losów walki liczy się mniej? Zawodnik, który przegrywał każdą rundę i znalazł jeden cios, pokazał mniej niż ten, który dominował, a potem skończył. Poza tym tak przewiduje się lepiej: gdy sprawdziliśmy to na późniejszych walkach, takie liczenie wygranych przed czasem poprawiło trafność szans, które daje nasze Elo.',
    same: 'Ci sami dwaj zawodnicy, osiem miesięcy odstępu, i widać różnicę.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev przez jednogłośną decyzję',
      text: 'Bliska decyzja: dwóch sędziów punktowało 48-47. Liczyła się jako 27 na 100.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev przez nokaut, runda 1',
      text: 'Nokaut w pierwszej rundzie liczył się jako 89 na 100. Przed obiema walkami liczby były prawie równe, a ta wygrana była warta prawie dwa razy tyle co pierwsza.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva przez poddanie, runda 5',
      text: 'Sonnen wygrywał każdą rundę, po czym w piątej dał się złapać w poddanie. Liczyło się to jako 2 na 100. Silva zachował pas i zyskał 1 punkt.',
    },
  },
  clear: {
    title: 'Wyraźna wygrana trzyma cię z przodu',
    rule: 'Ranking, który stawia zawodnika pod kimś, kogo ten dopiero co wyraźnie pokonał, wygląda źle. Dlatego wyraźna wygrana idzie w parze z zasadą: liczba zwycięzcy musi zostać nad liczbą pokonanego.',
    means:
      'Wyraźna oznacza jednogłośną decyzję albo wygraną przed czasem, gdy zwycięzca nie przegrywał.',
    ends: 'Zasada przestaje działać, gdy dzieje się jedno z poniższych:',
    endings: [
      'zwycięzca przegrywa walkę',
      'ci dwaj walczą ponownie',
      'jeden z nich zmienia kategorię',
      'mijają dwa lata',
    ],
    others:
      'Niejednogłośna decyzja, decyzja większościowa i wygrana przed czasem po odwróceniu losów walki jej nie uruchamiają. Nadal się liczą, ze swoją zwykłą wagą.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan przez jednogłośną decyzję',
      text: 'Karty były bliskie, więc wygrana liczyła się tylko jako 16 na 100. Ale wszyscy trzej sędziowie wskazali Yana, a to czyni ją wyraźną. Yan wchodził do walki 53 punkty za Dvalishvilim, a wyszedł z niej 8 punktów przed nim.',
    },
  },
  old: {
    title: 'Stare walki wciąż nas uczą',
    again:
      'Klasyczne Elo aktualizuje się po walce i nigdy nie ogląda się wstecz. Nasze się ogląda. Za każdym razem, gdy przychodzą nowe wyniki, oceniamy od nowa wszystkie walki, wszystkie naraz.',
    between:
      'Dlatego liczba może się zmieniać między walkami. Jeśli zawodnik, którego pokonałeś, złapie serię wygranych, twoja wygrana była lepsza, niż wyglądała, i twoja liczba rośnie, choć siedzisz w domu.',
    khabib: {
      title: 'Khabib Nurmagomedov, dwa lata bez walki',
      result: 'Od kwietnia 2014 do kwietnia 2016',
      text: 'Khabib pokonał Rafaela dos Anjosa w kwietniu 2014 i nie walczył przez dwa lata. W tym czasie dos Anjos wygrał pięć walk z rzędu i zdobył pas wagi lekkiej. Każda z tych wygranych sprawiała, że zwycięstwo Khabiba wyglądało lepiej.',
    },
    thatNight:
      'Na stronie walki Elo przed i po to liczba z tamtego wieczoru, policzona tylko z walk do tego momentu. Nigdy nie pożycza z przyszłości.',
  },
  away: {
    title: 'Przerwa w walkach',
    text: 'Ludzie się zmieniają. Zawodnik, który wraca po długiej przerwie, może być lepszy, gorszy albo po prostu starszy. Dlatego im dłuższy odstęp między dwiema walkami, tym słabiej stara liczba trzyma nową i tym bardziej walka po powrocie może ją ruszyć.',
    ceiling:
      'To kończy się na trzech latach. Zawodnika, którego nie było dziewięć lat, traktujemy tak samo jak tego, którego nie było trzy.',
  },
  outside: {
    title: 'Walki poza UFC też się liczą',
    text: 'Mało która kariera zaczyna się w UFC. Dlatego liczymy też zawodowe walki w innych organizacjach, od dużych lig po małe lokalne gale. Ta sama wygrana liczy się tam jako 41% tego, co w UFC. Sprawdziliśmy wagi od zera do takiej samej jak w UFC i ta najlepiej przewidywała walki UFC.',
    arrive:
      'Debiutant przynosi tę karierę ze sobą. Pokonaj dobrych zawodników gdzie indziej, a wejdziesz do UFC z wysoką liczbą. Największą różnicę zrobiło to w walkach z udziałem debiutanta: od 2021 roku faworyt według naszego Elo wygrał 63% z nich, a bez tych karier było to 56%.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje przez nokaut, runda 2',
      text: 'To był debiut w UFC, który Justin Gaethje zaliczył po 17 wygranych w 17 walkach gdzie indziej. Było to warte liczbę bliską 2000 jeszcze przed pierwszym ciosem.',
    },
  },
  ranked: {
    title: 'Kto trafia do rankingu',
    intro: 'Każdy zawodnik ma liczbę. Żeby być w rankingu, zawodnik potrzebuje:',
    needs: [
      'trzech walk w UFC',
      'walki w ostatnich 18 miesiącach',
      'nie zakończyć kariery ani nie odejść z UFC',
    ],
    division:
      'Zawodnik jest w rankingu kategorii, w której stoczył ostatnią walkę. P4P to po prostu najwyższe liczby ze wszystkich kategorii, osobno mężczyźni i osobno kobiety.',
    active:
      'Aktywny zawodnik pokazuje dzisiejszą liczbę. Wszyscy pozostali pokazują liczbę po swojej ostatniej walce w UFC.',
    only: 'W rankingach są tylko zawodnicy UFC, ale ich walki w innych organizacjach wliczają się do liczby. To nasz własny ranking, nie ranking UFC. Ranking UFC pokazujemy obok naszego tylko po to, żeby można je było porównać. Nigdy nie wpływa na nasze liczby.',
  },
  blind: {
    title: 'Czego nie widzi',
    items: [
      '<strong>Walki poza UFC z bliska.</strong> Wiemy, kto wygrał i jak, ale nie wiemy, kto prowadził ani co mówiły karty. A w przypadku rywala, który nigdy nie trafił do UFC, może nam brakować części kariery.',
      '<strong>Wszystko, co nie jest wynikiem.</strong> Kontuzje, wiek, ciężkie zbijanie wagi, walka wzięta na tydzień przed galą: liczba o tym nie wie.',
      '<strong>Style.</strong> Ma jedną liczbę na zawodnika. Nie powie, że zapaśnik to niewygodny rywal dla konkretnego stójkowicza.',
      '<strong>Nowa kategoria.</strong> Liczba idzie razem z zawodnikiem. Nie wie, co zrobi dodatkowe 15 funtów.',
      '<strong>Zawodnicy z małą liczbą walk.</strong> Po dwóch czy trzech walkach liczba to zgrubne oszacowanie. Z każdą walką robi się stabilniejsza.',
    ],
  },
  chess: {
    title: 'Dlaczego to nie do końca Elo z szachów',
    /** `<link>` goes to the paper of the method. */
    method:
      'Nazywamy to Elo, bo idea i skala są te same. Matematyka pod spodem to nowsza metoda o nazwie <link>Whole-History Rating</link>, którą Rémi Coulom stworzył dla gry go. To ona czyta wszystkie walki od nowa. Wagi według rodzaju wygranej, zasada wyraźnej wygranej i trzyletni limit są nasze.',
    tested:
      'Każdy z tych elementów wybraliśmy w testach na walkach, których metoda nie widziała: strojenie na latach 2012–2020, potem sprawdzenie na walkach od 2021. Zasada zostaje tylko wtedy, gdy nie pogarsza przewidywań.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'Co się zmieniło',
    outside: (day) =>
      `<strong>${day}.</strong> Kariera zawodnika poza UFC zaczęła się liczyć, z wagą 41%. Wcześniej każdy debiutant startował od 1500.`,
    ceiling: (day) =>
      `<strong>${day}.</strong> Przerwa w walkach luzuje teraz liczbę najwyżej przez trzy lata. Wcześniej nie było limitu.`,
    finishes: (day) =>
      `<strong>${day}.</strong> Wygrana przed czasem zaczęła się liczyć według tego, kto prowadził, a wyraźna wygrana zaczęła trzymać zwycięzcę z przodu.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'Zobacz to w działaniu',
    rankings: '<link>Rankingi</link>, P4P i według kategorii',
    records: '<link>Najlepsze liczby i największe niespodzianki</link>',
    compare:
      '<link>Porównaj dwóch zawodników</link> i zobacz, kto jest faworytem według naszego Elo',
    fights: 'Strona każdej walki mówi też, co wynik zrobił z każdą liczbą i dlaczego.',
  },
};
