import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Jak nasz sędzia AI punktuje rundę',
  dek: 'Czyta statystyki rundy i mówi, komu daliby ją sędziowie. Nauczył się tego na 29 361 prawdziwych ocenach.',
  metaDescription:
    'Na co patrzy nasz sędzia AI, jak go trenowaliśmy, jak często zgadza się z oficjalnymi sędziami UFC i czego nie widzi.',
  /** `day` is a date, already written out. */
  updated: (day) => `Aktualizacja: ${day}`,
  intro:
    'Sędzia przy klatce ogląda rundę i wskazuje zwycięzcę. Nasz sędzia AI nigdy nie widzi walki. Dostaje liczby z rundy, porównuje obie strony i odpowiada na jedno pytanie: komu daliby ją sędziowie i na ile możemy być tego pewni?',
  looks: {
    title: 'Na co patrzy',
    intro: 'Dla każdego zawodnika, w każdej rundzie, czyta:',
    items: [
      'Uderzenia celne i niecelne, z podziałem na głowę, korpus i nogi oraz na dystans, klincz i parter',
      'Nokdauny',
      'Obalenia udane i próbowane',
      'Próby poddań i odwrócenia pozycji',
      'Czas kontroli: jak długo jedna strona trzymała drugą na macie albo przy siatce',
    ],
    striking:
      'Najwięcej znaczy stójka. Kiedy w teście ukryliśmy przed nim uderzenia i nokdauny, zgadzał się z sędziami dużo rzadziej, o prawie 14 punktów na 100. Ukrycie czasu kontroli kosztowało mniej niż 2.',
    blind:
      'Nie zna nazwisk, kursów, reakcji publiczności ani tego, kto wygrał poprzednią rundę. Zamień zawodników miejscami, a odpowiedź odwróci się dokładnie.',
  },
  trained: {
    title: 'Jak go trenowaliśmy',
    rounds:
      'Pokazaliśmy mu 9883 rundy z 3129 walk UFC, które skończyły się na kartach punktowych, od lutego 2013 do czerwca 2026. Przy każdej rundzie były oceny oficjalnych sędziów, razem 29 361. Nauczył się, które liczby zwykle wygrywają rundę i ile waży każda z nich.',
    recent:
      'Nowsze rundy liczą się bardziej, bo sędziowanie się zmienia: runda traci połowę wagi co osiem lat. W środku są trzy modele, które punktują rundę osobno, a my bierzemy ich średnią.',
    disagreed:
      'Kiedy sędziowie nie zgadzali się co do rundy, tego też się nauczył. Dlatego potrafi powiedzieć, że runda była wyrównana, zamiast tylko wskazać zwycięzcę.',
  },
  agrees: {
    title: 'Jak często zgadza się z sędziami',
    intro:
      'Sprawdziliśmy go na walkach, których nigdy nie widział: 112 decyzji UFC od lipca do grudnia 2026. Tak często każdy z poniższych wskazywał tego samego zwycięzcę rundy co oficjalny sędzia.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Inny oficjalny sędzia',
      ai: 'Nasz sędzia AI',
      strikes: 'Danie rundy temu, kto trafił więcej znaczących uderzeń',
    },
    percent: (share) => `${share}%`,
    close:
      'Jest więc blisko tego, jak często zgadzają się ze sobą dwaj sędziowie ludzie, ale wciąż poniżej. Przy 112 walkach prawdziwa liczba może leżeć gdzieś między około 80% a 86%.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      'Na <link>stronie ze wszystkimi walkami</link> zgodność wygląda na wyższą. Większość tych walk była w jego treningu, więc znał już odpowiedzi. Uczciwy jest test powyżej.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'Ludzie też mają swoje liczby. Zobacz, jak często <link>każdy oficjalny sędzia</link> zgadza się z dwoma pozostałymi i z naszym sędzią AI.',
  },
  percentage: {
    title: 'Co oznacza procent',
    /** `<link>` goes to the page of that fight. */
    example:
      'Weźmy <link>3. rundę walki Petr Yan vs. Merab Dvalishvili</link> na UFC 333. Dvalishvili trafił 31 znaczących uderzeń, Yan 24, ale Dvalishvili miał 0 udanych obaleń na 13 prób. Nasz sędzia AI dał rundę Dvalishviliemu i był pewny tylko na 57%. Wszyscy trzej sędziowie dali ją Yanowi i to ta runda rozstrzygnęła walkę.',
    near: 'Liczba blisko 50% oznacza, że statystyki tego nie rozstrzygają. Tam sędziowie się dzielą i tam on myli się najczęściej. Sprawdziliśmy to na 441 decyzjach z wcześniejszą wersją, która punktuje prawie każdą rundę tak samo. Gdy wszyscy trzej sędziowie byli zgodni co do rundy, trafiał w ich ocenę w 91% przypadków. Gdy dzielili się dwa do jednego, stawał po stronie dwóch tylko w 65% przypadków.',
  },
  blind: {
    title: 'Czego nie widzi',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>Obrażenia.</strong> <link>Ujednolicone Zasady</link> każą sędziom patrzeć najpierw na efekt uderzeń i grapplingu. Lewy prosty i cios, po którym ktoś się chwieje, to w statystykach po jednym uderzeniu.',
    when: '<strong>Kiedy to się stało.</strong> Dostaje sumy z rundy, nie kolejność. Szturm w końcówce liczy się tak samo jak ten na początku.',
    tenEight:
      '<strong>Rundy 10-8.</strong> Są rzadkie i słabo mu wychodzą. W tym samym teście z wcześniejszą wersją tylko mniej więcej połowa wskazanych przez niego rund 10-8 pokrywała się z oceną któregoś sędziego.',
    deserved:
      '<strong>Kto zasłużył.</strong> Uczył się od prawdziwych sędziów, więc powtarza też ich błędy. Gdy nie zgadza się z kartą punktową, nie jest to dowód, że sędziowie się pomylili.',
  },
  scores: {
    title: 'Które walki punktuje',
    text: 'Tylko pełne pięciominutowe rundy z kompletem statystyk, od UFC 28 w listopadzie 2000. Była to pierwsza gala UFC według Ujednoliconych Zasad. Jeśli sędzia ringowy odjął punkt, odejmujemy go także na jego karcie. Nic z tego nie jest oficjalną kartą punktową.',
  },
  tryIt: {
    title: 'Wypróbuj to przy następnej wyrównanej rundzie',
    text: 'Zanim odczytają punktację, zapytaj, czego statystyki by nie pokazały. Kto został naruszony? Kto trafił ciosami, które zmieniły rundę? Jeśli twoja odpowiedź to nie zawodnik z większą liczbą uderzeń, w tej rundzie nasz sędzia AI może się mylić.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Dane treningowe: <data>nlbair/ufc-data</data>, autor N. Bair, <license>CC BY 4.0</license>, zbudowane na podstawie UFCStats i MMA Decisions.',
};
