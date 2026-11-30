export const algorithmDesignTranslations = {
  ru: {
    topic: ['Как проектировать алгоритмы', 'От условия и контрпримера до кода'],
    roadmap: ['Проектирование алгоритмов', 'Составь план решения до написания Java.'],
    page: {
      title: 'Как проектировать алгоритмы',
      intro:
        'Разберём, как превратить задачу в решение, которое можно проверить вручную, объяснить и только потом записать на Java.',
      cards: [],
    },
    supplementary: 'Дополнительный учебный материал',
    checklistTitle: 'План решения, который можно использовать снова',
    checklist: [
      ['Прочитай условие', 'Какой вопрос решаем? Что считаем правильным результатом?'],
      ['Запиши контракт', 'Укажи вход, результат, допустимые изменения и особые случаи.'],
      [
        'Подбери примеры',
        'Вычисли ответ на маленьком входе. Найди вход, на котором первая идея ошибается.',
      ],
      [
        'Выбери идею и состояние',
        'Реши, что помнить от шага к шагу и какая структура данных для этого подходит.',
      ],
      ['Напиши псевдокод', 'Опиши начало, повторяемый шаг, условие остановки и построение ответа.'],
      [
        'Проверь шаги вручную',
        'Сравни полученный результат с ожидаемым. Посмотри, где предположение впервые нарушается.',
      ],
      ['Переведи план в Java', 'Сопоставь каждый шаг с операциями реального API.'],
      [
        'Обоснуй решение',
        'Отдельно объясни корректность, завершение, время и дополнительную память.',
      ],
    ],
    bfsTitle: 'Найти кратчайший путь',
    problem:
      'Дан ориентированный невзвешенный граф, старт и цель. Верни путь с минимальным числом рёбер.',
    contractTitle: 'Контракт метода',
    contract: [
      'start и target — две ненулевые вершины одного графа. Идём по исходящим рёбрам. Одно пройденное ребро стоит один шаг.',
      'Верни сами объекты Vertex от старта до цели, включая оба конца. При равной длине подходит любой кратчайший путь. Метки вершин могут совпадать.',
      'Если цель недостижима, верни []. Для совпадающих старта и цели верни [start]. Сохрани все поля и рёбра графа, включая цвета вершин.',
    ],
    counterexampleTitle: 'Контрпример к идее «взять первый путь DFS»',
    counterexample:
      'Граф содержит рёбра 0→1, 0→2, 0→3, 1→2 и 3→2. Вершина 4 изолирована. При переборе соседей по возрастанию DFS первым находит {dfs} ({dfsHops} ребра), а BFS — {bfs} ({bfsHops} ребро). Для достижимости подходит любой из этих обходов. Для минимума по числу рёбер нужен обход по слоям.',
    stateTitle: 'Что хранить',
    state:
      'Очередь FIFO хранит вершины, чьих соседей предстоит просмотреть. Карта родителей одновременно отмечает обнаруженные вершины и позволяет восстановить путь. Запись 0 ↦ null означает, что старт уже обнаружен и у него нет родителя.',
    traceTitle: 'Проверь псевдокод по шагам',
    traceIntro: 'Старт 0. Выбери цель и пройди те же шаги, которые можно выписать на бумаге.',
    graph: 'Рёбра 0→1, 0→2, 0→3, 1→2 и 3→2. Вершина 4 изолирована. Старт 0, цель {target}.',
    target: 'Цель',
    queue: 'Очередь FIFO',
    parents: 'Родители',
    chain: 'Цепочка от цели',
    pseudocode: 'Псевдокод',
    steps: [
      'Запиши старт в карту и в очередь.',
      'Пока очередь не пуста, извлеки её первую вершину.',
      'Просмотри исходящих соседей. Пропусти тех, кто уже в карте.',
      'Запиши родителя нового соседа.',
      'Добавь нового соседа в конец очереди.',
      'После обхода проверь, есть ли цель в карте.',
      'От цели пройди по родителям до старта.',
      'Разверни цепочку. Для недостижимой цели верни [].',
    ],
    events: {
      init: 'Старт {v} обнаружен. У него нет родителя, и он первый в очереди.',
      dequeue: 'Извлекаем {v} из начала очереди и переходим к её исходящим соседям.',
      adopt: 'Впервые увидели {to}. Сохраняем {from} как её родителя до добавления в очередь.',
      enqueue: 'Добавляем {to} в конец очереди.',
      bfsSkip: 'Проверяем ребро {v}→{next}. Вершина {next} уже в карте, её родитель сохраняется.',
      finish: 'Очередь пуста. Проверяем, есть ли выбранная цель в карте.',
      backtrack: 'Добавляем {vertex} в цепочку при движении от цели к старту.',
      result: 'Путь от 0 до {target} готов. Число рёбер в нём — {hops}.',
      unreachable: 'Вершины {target} нет в карте. Возвращаем пустой список [].',
    },
    back: 'Назад',
    next: 'Дальше',
    reset: 'Сначала',
    progress: 'Шаг {step} из {total}',
    proofTitle: 'Почему решение работает',
    proof: [
      [
        'Что верно после каждого шага',
        'У каждой обнаруженной вершины есть запись в карте. Родитель записывается один раз и связан с вершиной настоящим исходящим ребром. Старт — единственная запись с null.',
      ],
      [
        'Почему путь кратчайший',
        'Очередь извлекает вершины в порядке неубывания числа рёбер от старта. Все возможные пути из более близких слоёв рассматриваются раньше. Первое обнаружение даёт минимальную длину, а родители восстанавливают путь этой длины.',
      ],
      [
        'Почему обход заканчивается',
        'Каждая вершина попадает в очередь не более одного раза. Когда очередь пуста, у каждой обнаруженной вершины просмотрены все исходящие соседи. Ссылки на родителей ведут к вершинам, обнаруженным раньше, и заканчиваются у старта.',
      ],
      [
        'Сколько это стоит',
        'Пусть R — число достижимых вершин, A — число просмотренных исходящих рёбер, k — число вершин в ответе. Обход занимает ожидаемое O(R + A) времени при ожидаемом O(1) для операций карты. Карта и очередь занимают O(R) рабочей памяти, восстановление добавляет O(k) времени и памяти результата.',
      ],
    ],
    dfsTitle: 'Посчитать достижимые вершины',
    dfsGraph: 'Тот же граф, но добавлено ребро 2→0. Из 0 достижимы 0, 1, 2 и 3. Ответ — 4.',
    dfsContract:
      'Метод reachableCount(Vertex start) получает ненулевой старт. Изначально все вершины WHITE. Считаем старт и все достижимые по исходящим рёбрам вершины, помечая их GREY. Изолированная вершина остаётся WHITE, рёбра сохраняются.',
    dfsReasoning: [
      'Один вызов обещает вернуть число ранее белых вершин, впервые обнаруженных этим вызовом и его потомками. Отметь свою вершину, начни с 1 и прибавь результаты вызовов для ещё белых соседей.',
      'Когда новых соседей нет, вызов возвращает 1. На ветке 0→1→2 вершина 2 пропускает уже отмеченную 0 и возвращает 1. Вызов для 1 возвращает 2, а вызов для 0 продолжает со следующего соседа. Вершина 2 уже отмечена и по второму пути повторно не считается.',
      'Собственная работа вызова — отметка, просмотр его исходящих соседей и сложение результатов детей. Суммарное время Θ(R + A), стек занимает O(h), где h — максимум одновременно активных вызовов. Отметки хранятся в самих вершинах.',
    ],
    practiceTitle: 'Самостоятельно. Составь план до написания Java',
    practicePrompt:
      'Посчитай вершины, достижимые из 0 не более чем за k рёбер, включая старт. k — неотрицательное целое. Рёбра: 0→1, 0→2, 1→3, 3→4, 2→4 и 4→5. Вершина 6 изолирована. Запиши результат для k = 0 и k = 2, нужное состояние, правило остановки и способ проверить ответ.',
    practiceReveal: 'Открыть разбор',
    practiceSolution: [
      'При k = 0 результат 1. При k = 2 результат 5: 0, 1, 2, 3, 4. Вершина 4 достижима за два ребра через 2, хотя путь через 1 и 3 длиннее. Вершине 5 нужны три ребра.',
      'Используй очередь BFS и карту обнаружения с расстояниями. Начни с расстояния 0. Записывай каждому впервые найденному соседу расстояние родителя плюс 1. У вершин на расстоянии k соседей уже можно не просматривать.',
      'Проверь k = 0, более короткий альтернативный путь и изолированную вершину. Каждый пример проверяет отдельное предположение. Для обоснования общего решения объясни порядок слоёв и однократное обнаружение каждой вершины.',
    ],
    linksTitle: 'Продолжить практику',
    links: [
      'Задание DFS на достижимость',
      'Задание BFS на кратчайший путь',
      'Рекурсия',
      'Временная сложность',
    ],
  },
  en: {
    topic: ['Designing algorithms', 'From a problem and a counterexample to code'],
    roadmap: ['Algorithm design', 'Plan your solution before writing Java.'],
    page: {
      title: 'Designing algorithms',
      intro:
        'Turn a problem into a solution you can trace by hand, explain, and then implement in Java.',
      cards: [],
    },
    supplementary: 'Supplementary learning material',
    checklistTitle: 'A process you can reuse',
    checklist: [
      ['Read the problem', 'What question are you answering? What makes an answer correct?'],
      ['Write a contract', 'Specify the input, result, allowed changes and special cases.'],
      [
        'Choose examples',
        'Work out a small answer by hand. Find an input that breaks your first idea.',
      ],
      [
        'Choose an approach and state',
        'Decide what to remember between steps and which data structure to use.',
      ],
      [
        'Write pseudocode',
        'Describe how to start, what to repeat, when to stop and how to produce the result.',
      ],
      [
        'Trace it by hand',
        'Compare the result with what you expected. Find the first step where an assumption fails.',
      ],
      ['Translate the plan into Java', 'Match each step to operations in the real API.'],
      [
        'Justify the solution',
        'Explain correctness, termination, time and extra space separately.',
      ],
    ],
    bfsTitle: 'Find a shortest path',
    problem:
      'Given a directed unweighted graph, a start and a target, return a path with the fewest edges.',
    contractTitle: 'Method contract',
    contract: [
      'start and target are non-null vertices of the same graph. Follow outgoing edges. Every edge counts as one step.',
      'Return the original Vertex objects in order, including both endpoints. Any shortest path is valid when lengths tie. Vertex labels can repeat.',
      'Return [] for an unreachable target and [start] for equal endpoints. Preserve all graph fields and edges, including the vertex colours.',
    ],
    counterexampleTitle: 'A counterexample to taking the first DFS path',
    counterexample:
      'The edges are 0→1, 0→2, 0→3, 1→2 and 3→2. Vertex 4 is isolated. With neighbours in ascending order, DFS first finds {dfs} ({dfsHops} edges) from 0 to 2. BFS finds {bfs} ({bfsHops} edge). Either traversal can answer a reachability question. Minimising the number of edges calls for a layer-by-layer traversal.',
    stateTitle: 'What to remember',
    state:
      'A FIFO queue holds the vertices whose neighbours are still to be examined. The parent map records discovery and lets us rebuild the path. The entry 0 ↦ null means the start is discovered and has no parent.',
    traceTitle: 'Trace the pseudocode by hand',
    traceIntro:
      'Start at 0. Choose a target and work through the same steps you could write on paper.',
    graph: 'Edges 0→1, 0→2, 0→3, 1→2 and 3→2. Vertex 4 is isolated. Start 0, target {target}.',
    target: 'Target',
    queue: 'FIFO queue',
    parents: 'Parents',
    chain: 'Chain from the target',
    pseudocode: 'Pseudocode',
    steps: [
      'Put the start in the map and the queue.',
      'While the queue is nonempty, remove its first vertex.',
      'Check outgoing neighbours. Skip those already in the map.',
      'Record the parent of the new neighbour.',
      'Add the new neighbour at the back of the queue.',
      'After traversal, check whether the target is in the map.',
      'Follow parents from the target back to the start.',
      'Reverse the chain. Return [] if the target is unreachable.',
    ],
    events: {
      init: 'Start {v} is discovered. It has no parent and is first in the queue.',
      dequeue: 'Remove {v} from the front of the queue and examine its outgoing neighbours.',
      adopt:
        'This is the first encounter with {to}. Record {from} as its parent before enqueueing it.',
      enqueue: 'Add {to} at the back of the queue.',
      bfsSkip:
        'Check edge {v}→{next}. Vertex {next} is already in the map, so its parent stays the same.',
      finish: 'The queue is empty. Check whether the chosen target is in the map.',
      backtrack: 'Add {vertex} to the chain as we walk from the target to the start.',
      result: 'The path from 0 to {target} is ready. Its edge count is {hops}.',
      unreachable: 'Vertex {target} is absent from the map. Return the empty list [].',
    },
    back: 'Back',
    next: 'Next',
    reset: 'Start over',
    progress: 'Step {step} of {total}',
    proofTitle: 'Why the solution works',
    proof: [
      [
        'What stays true at each step',
        'Every discovered vertex is in the map. Its parent is written once and has a real outgoing edge to it. The start is the only entry with a null parent.',
      ],
      [
        'Why the path is shortest',
        'The queue removes vertices in nondecreasing hop distance from the start. Possible paths through closer layers are examined first. The first discovery therefore fixes the minimum length, and the parent links reconstruct a path of that length.',
      ],
      [
        'Why it terminates',
        'Each vertex can enter the queue at most once. When the queue is empty, every discovered vertex has had its outgoing neighbours examined. Parent links lead to earlier discoveries and end at the start.',
      ],
      [
        'What it costs',
        'Let R be the number of reachable vertices, A the outgoing edges examined and k the number of vertices in the result. Traversal takes expected O(R + A) time with expected O(1) map operations. The map and queue use O(R) working space; reconstruction adds O(k) time and result space.',
      ],
    ],
    dfsTitle: 'Count reachable vertices',
    dfsGraph:
      'Use the same graph with an extra edge 2→0. From 0 you can reach 0, 1, 2 and 3. The answer is 4.',
    dfsContract:
      'reachableCount(Vertex start) takes a non-null start. All vertices begin WHITE. Count the start and every vertex reachable along outgoing edges, marking them GREY. The isolated vertex stays WHITE and all edges are preserved.',
    dfsReasoning: [
      'A call returns the number of previously white vertices first discovered by itself and its descendants. Mark your vertex, start at 1, and add each recursive result for a still-white neighbour.',
      'With no new neighbours, a call returns 1. On branch 0→1→2, vertex 2 skips the already marked 0 and returns 1. The call for 1 returns 2, and the call for 0 continues with the next neighbour. The second route to 2 sees the mark and skips it.',
      'A call marks its vertex, examines its outgoing neighbours and adds the child results. In total the time is Θ(R + A) and the stack uses O(h), where h is the peak number of active calls. The marks are stored on the vertices.',
    ],
    practiceTitle: 'On your own. Plan before writing Java',
    practicePrompt:
      'Count the vertices within k edges of 0, including the start. k is a nonnegative integer. The edges are 0→1, 0→2, 1→3, 3→4, 2→4 and 4→5. Vertex 6 is isolated. Write down the results for k = 0 and k = 2, the state, the stopping rule and a way to check your answer.',
    practiceReveal: 'Show the walkthrough',
    practiceSolution: [
      'For k = 0 the result is 1. For k = 2 the result is 5: 0, 1, 2, 3, 4. The two-edge route to 4 goes through 2. The route through 1 and 3 is longer. Vertex 5 needs three edges.',
      'Use a BFS queue and a discovery map that stores distances. Start with distance 0. Give each newly discovered neighbour its parent’s distance plus one. Skip scanning outgoing neighbours of vertices at distance k.',
      'Check k = 0, the shorter alternative route and the isolated vertex. Each example probes a different assumption. To justify the general solution, explain the layer order and why each vertex is discovered only once.',
    ],
    linksTitle: 'Continue practising',
    links: [
      'DFS reachability exercise',
      'BFS shortest-path exercise',
      'Recursion',
      'Time complexity',
    ],
  },
  fi: {
    topic: ['Algoritmien suunnittelu', 'Tehtävänannosta ja vastaesimerkistä koodiin'],
    roadmap: ['Algoritmien suunnittelu', 'Suunnittele ratkaisu ennen Java-koodin kirjoittamista.'],
    page: {
      title: 'Algoritmien suunnittelu',
      intro:
        'Muotoile tehtävästä ratkaisu, jonka voit käydä läpi käsin, perustella ja toteuttaa Javalla.',
      cards: [],
    },
    supplementary: 'Täydentävä oppimateriaali',
    checklistTitle: 'Suunnittelun muistilista',
    checklist: [
      ['Lue tehtävänanto', 'Mihin kysymykseen vastaat? Milloin tulos on oikea?'],
      ['Kirjoita sopimus', 'Määrittele syöte, tulos, sallitut muutokset ja erikoistapaukset.'],
      [
        'Valitse esimerkit',
        'Ratkaise pieni tapaus käsin. Etsi syöte, jolla ensimmäinen idea ei toimi.',
      ],
      [
        'Valitse menetelmä ja tila',
        'Päätä, mitä pitää muistaa askeleelta toiselle, ja valitse sopiva tietorakenne.',
      ],
      [
        'Kirjoita pseudokoodi',
        'Kuvaa alustus, toistuva askel, lopetusehto ja tuloksen muodostaminen.',
      ],
      [
        'Käy askeleet läpi käsin',
        'Vertaa tulosta odotettuun. Etsi ensimmäinen askel, jolla oletus pettää.',
      ],
      [
        'Toteuta suunnitelma Javalla',
        'Yhdistä jokainen askel käytettävän rajapinnan operaatioihin.',
      ],
      ['Perustele ratkaisu', 'Perustele erikseen oikeellisuus, päättyminen, aika ja lisätila.'],
    ],
    bfsTitle: 'Etsi lyhin polku',
    problem:
      'Saat suunnatun, painottoman verkon, alkusolmun ja kohdesolmun. Palauta polku, jossa on mahdollisimman vähän kaaria.',
    contractTitle: 'Metodin sopimus',
    contract: [
      'start ja target ovat saman verkon solmuja, joiden arvo ei ole null. Seuraa lähteviä kaaria. Jokainen kaari vastaa yhtä askelta.',
      'Palauta alkuperäiset Vertex-oliot järjestyksessä päätepisteet mukaan lukien. Yhtä pitkistä lyhimmistä poluista mikä tahansa kelpaa. Solmuilla voi olla sama tunniste.',
      'Palauta [] saavuttamattomalle kohteelle ja [start], jos päätepisteet ovat samat. Säilytä verkon kaikki kentät ja kaaret, myös solmujen värit.',
    ],
    counterexampleTitle: 'Vastaesimerkki ensimmäisen DFS-polun valitsemiselle',
    counterexample:
      'Kaaret ovat 0→1, 0→2, 0→3, 1→2 ja 3→2. Solmu 4 on erillinen. Kun naapurit käydään läpi nousevassa järjestyksessä, DFS löytää ensin polun {dfs} ({dfsHops} kaarta) solmusta 0 solmuun 2. BFS löytää polun {bfs} ({bfsHops} kaari). Kumpikin haku käy saavutettavuuden tarkistamiseen. Kaarien määrän minimointiin tarvitaan kerroksittainen haku.',
    stateTitle: 'Mitä pitää muistaa',
    state:
      'FIFO-jonossa ovat solmut, joiden naapurit pitää vielä tarkistaa. Edeltäjäkartta kertoo, mitkä solmut on löydetty, ja auttaa muodostamaan polun. Merkintä 0 ↦ null kertoo, että alkusolmu on löydetty ja sillä ei ole edeltäjää.',
    traceTitle: 'Käy pseudokoodi läpi askel kerrallaan',
    traceIntro:
      'Aloita solmusta 0. Valitse kohde ja käy läpi samat askeleet, jotka voisit kirjoittaa paperille.',
    graph: 'Kaaret 0→1, 0→2, 0→3, 1→2 ja 3→2. Solmu 4 on erillinen. Alku 0, kohde {target}.',
    target: 'Kohde',
    queue: 'FIFO-jono',
    parents: 'Edeltäjät',
    chain: 'Ketju kohteesta',
    pseudocode: 'Pseudokoodi',
    steps: [
      'Lisää alkusolmu edeltäjäkarttaan ja jonoon.',
      'Kun jonossa on solmuja, poista ensimmäinen solmu.',
      'Tutki lähtevät naapurit ja ohita jo löydetyt.',
      'Kirjaa uuden naapurin edeltäjä.',
      'Lisää uusi naapuri jonon perälle.',
      'Tarkista haun jälkeen, löytyykö kohde kartasta.',
      'Seuraa edeltäjiä kohteesta takaisin alkuun.',
      'Käännä ketju. Palauta [] saavuttamattomalle kohteelle.',
    ],
    events: {
      init: 'Alkusolmu {v} on löydetty. Sillä ei ole edeltäjää ja se on jonon ensimmäinen.',
      dequeue: 'Poista {v} jonon alusta ja tutki sen lähtevät naapurit.',
      adopt:
        'Solmu {to} löytyy ensimmäisen kerran. Kirjaa {from} sen edeltäjäksi ennen jonoon lisäämistä.',
      enqueue: 'Lisää {to} jonon perälle.',
      bfsSkip: 'Tutki kaari {v}→{next}. Solmu {next} on jo kartassa, joten sen edeltäjä säilyy.',
      finish: 'Jono on tyhjä. Tarkista, löytyykö valittu kohde kartasta.',
      backtrack: 'Lisää {vertex} ketjuun, kun kuljet kohteesta takaisin alkuun.',
      result: 'Polku solmusta 0 solmuun {target} on valmis. Kaarien määrä on {hops}.',
      unreachable: 'Solmua {target} ei löydy kartasta. Palauta tyhjä lista [].',
    },
    back: 'Takaisin',
    next: 'Seuraava',
    reset: 'Alusta',
    progress: 'Askel {step}/{total}',
    proofTitle: 'Miksi ratkaisu toimii',
    proof: [
      [
        'Mikä pätee joka askeleella',
        'Jokainen löydetty solmu on kartassa. Edeltäjä kirjataan kerran, ja siitä lähtee oikea kaari solmuun. Alkusolmu on ainoa kartan solmu, jonka edeltäjä on null.',
      ],
      [
        'Miksi polku on lyhin',
        'Solmut poistuvat jonosta pienimmästä kaarietäisyydestä alkaen. Lähempien kerrosten kautta kulkevat polut tarkastellaan ensin. Ensimmäinen löytö määrää lyhimmän pituuden, ja edeltäjistä muodostuu sen pituinen polku.',
      ],
      [
        'Miksi haku päättyy',
        'Kukin solmu päätyy jonoon enintään kerran. Kun jono tyhjenee, löydettyjen solmujen kaikki lähtevät naapurit on tarkistettu. Edeltäjäketju kulkee aiemmin löydettyihin solmuihin ja päättyy alkusolmuun.',
      ],
      [
        'Paljonko se maksaa',
        'Olkoon R saavutettavien solmujen määrä, A tarkasteltujen lähtevien kaarien määrä ja k tulospolun solmujen määrä. Haun odotettu aika on O(R + A), kun kartan operaatiot vievät odotetusti O(1) aikaa. Jono ja kartta vievät O(R) työtilaa. Polun muodostus lisää O(k) aikaa ja tulostilaa.',
      ],
    ],
    dfsTitle: 'Laske saavutettavat solmut',
    dfsGraph: 'Lisää samaan verkkoon kaari 2→0. Solmusta 0 saavutetaan 0, 1, 2 ja 3. Vastaus on 4.',
    dfsContract:
      'reachableCount(Vertex start) saa alkusolmun, jonka arvo ei ole null. Kaikki solmut ovat aluksi WHITE. Laske alkusolmu ja lähteviä kaaria pitkin saavutettavat solmut ja merkitse ne GREY. Erillinen solmu pysyy valkoisena ja kaaret säilyvät.',
    dfsReasoning: [
      'Kutsu palauttaa niiden aiemmin valkoisten solmujen määrän, jotka se tai sen jälkeläiskutsut löytävät. Merkitse oma solmu, aloita luvusta 1 ja lisää valkoisiin naapureihin tehtyjen kutsujen tulokset.',
      'Ilman uusia naapureita kutsu palauttaa 1. Haarassa 0→1→2 solmu 2 ohittaa jo merkityn solmun 0 ja palauttaa 1. Solmun 1 kutsu palauttaa 2, ja solmun 0 kutsu jatkaa seuraavaan naapuriin. Toista reittiä kuljettaessa solmun 2 merkintä estää uuden laskennan.',
      'Kutsu merkitsee oman solmunsa, tarkistaa lähtevät naapurit ja yhdistää lasten tulokset. Kokonaisaika on Θ(R + A) ja pino vie O(h) tilaa, kun h on yhtä aikaa aktiivisten kutsujen enimmäismäärä. Merkinnät tallennetaan solmuihin.',
    ],
    practiceTitle: 'Itsenäisesti. Suunnittele ennen Java-koodia',
    practicePrompt:
      'Laske solmut, jotka saavutetaan solmusta 0 enintään k kaarella. Laske alkusolmu mukaan. k on epänegatiivinen kokonaisluku. Kaaret ovat 0→1, 0→2, 1→3, 3→4, 2→4 ja 4→5. Solmu 6 on erillinen. Kirjoita tulokset arvoilla k = 0 ja k = 2, tarvittava tila, lopetusehto ja tapa tarkistaa vastaus.',
    practiceReveal: 'Avaa ratkaisu',
    practiceSolution: [
      'Kun k = 0, tulos on 1. Kun k = 2, tulos on 5: 0, 1, 2, 3, 4. Kahden kaaren polku solmuun 4 kulkee solmun 2 kautta. Solmujen 1 ja 3 kautta kulkeva reitti on pidempi. Solmuun 5 tarvitaan kolme kaarta.',
      'Käytä BFS-jonoa ja etäisyyksiä tallentavaa karttaa. Aloita etäisyydestä 0. Uuden naapurin etäisyys on sen edeltäjän etäisyys plus yksi. Kun solmun etäisyys on k, jätä sen lähtevät naapurit tutkimatta.',
      'Tarkista k = 0, lyhyempi vaihtoehtoinen reitti ja erillinen solmu. Kukin esimerkki koettelee eri oletusta. Perustele yleinen ratkaisu kerrosten järjestyksellä ja sillä, että jokainen solmu löydetään kerran.',
    ],
    linksTitle: 'Jatka harjoittelua',
    links: [
      'DFS-saavutettavuustehtävä',
      'BFS:n lyhimmän polun tehtävä',
      'Rekursio',
      'Aikavaativuus',
    ],
  },
}
