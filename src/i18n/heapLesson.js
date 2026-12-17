export const heapLessonTranslations = {
  ru: {
    selectOperation: 'Выбери offer, peek или poll, чтобы увидеть шаги и Java-код этой операции.',
    offerChanged:
      'Значение изменено. Нажми offer, чтобы начать новую вставку; отмена возвращает кучу к состоянию перед текущей операцией.',
    counting: 'Что входит в счётчик',
    references: 'Справочные материалы',
    savedResult: 'Сохранено для возврата после восстановления кучи:',
    mode: 'Порядок приоритета',
    min: 'Min-куча · минимум',
    max: 'Max-куча · максимум',
    modeHint: 'Смена режима начинает пример заново с теми же исходными значениями.',
    concepts: [
      [
        'Форма',
        'Все уровни, кроме последнего, заполнены полностью. Последний заполняется слева направо без пропусков. Поэтому высота непустой кучи — ⌊log₂ n⌋ рёбер.',
      ],
      [
        'Приоритет',
        'В min-куче родитель ≤ каждого ребёнка, в max-куче — ≥. Правило действует во всех узлах, поэтому нужный экстремум находится в корне. Между братьями порядка может не быть.',
      ],
      [
        'Массив вместо ссылок',
        'В этой модели узел — позиция массива a[i]. Значение хранится в ячейке, а связи вычисляются по индексу. Отдельные поля left, right и parent не нужны.',
      ],
    ],
    inspect: 'Выбери узел или ячейку массива',
    selected: 'Выбранная позиция',
    parent: 'Родитель',
    left: 'Левый ребёнок',
    right: 'Правый ребёнок',
    absent: 'нет',
    nodeLabel: 'Индекс {index}, значение {value}. Выбрать позицию.',
    inspectionNote:
      'Синяя пунктирная обводка связывает выбранную позицию в дереве и массиве. При обмене меняются значения ячеек, индексы остаются на месте.',
    metrics: 'Работа выбранной операции',
    height: 'Высота, рёбра',
    comparisons: 'Сравнения значений',
    swaps: 'Обмены',
    countNote:
      'Считаем только сравнения значений внутри better() и обмены двух ячеек. Проверки границ, рисование и построение предпросмотра в счётчик не входят.',
    mechanism: 'Почему подъём и спуск работают',
    offerSteps: [
      'Добавить в конец массива — следующую свободную позицию дерева. Форма сохранена.',
      'Сравнить новый элемент с родителем. Если его приоритет выше, поменять их местами.',
      'Повторять до корня или до выполнения правила. При равных значениях обмен не нужен.',
    ],
    pollSteps: [
      'Сохранить корень для возврата. Последний элемент поставить в корень и уменьшить размер.',
      'Из существующих детей выбрать более приоритетного: меньшего для min, большего для max.',
      'Если выбранный ребёнок приоритетнее родителя, обменять их и продолжить вниз. При одном ребёнке сравнивать с ним.',
    ],
    peekNote:
      'peek читает a[0], не выполняя подъёма или спуска. Для пустой очереди peek и poll возвращают null.',
    complexityTitle: 'Откуда берётся сложность',
    complexity:
      'Подъём и спуск проходят один путь длиной не больше высоты ⌊log₂ n⌋. На уровне выполняется постоянное число сравнений и обменов. Поэтому восстановление кучи занимает O(log n), peek — O(1). Расширение массива иногда требует O(n), поэтому offer имеет амортизированное O(log n). Поиск произвольного значения — O(n) в худшем случае.',
    memory:
      'Массив хранит n элементов — O(n) памяти. Показанные итеративные операции используют O(1) рабочей памяти. История кадров анимации — отдельная часть визуализатора.',
    javaTitle: 'Java · текущая операция по шагам',
    javaNote:
      'Это учебная реализация бинарной кучи на ArrayList<Integer>. better(x, y) означает x < y для min и x > y для max; swap меняет две ячейки. Подсветка показывает строку выбранного шага. Полный файл работает на Java 11+ без traj.jar.',
    download: 'Скачать HeapOperationsLesson.java',
    comparison: 'Куча и BST — одни ключи, разные правила',
    comparisonNote:
      'Оба рисунка содержат 2, 3, 5, 6, 7 и 9. У кучи сравниваются предок и потомок; у BST левое и правое поддеревья разделены ключом узла.',
    heap: 'Бинарная куча',
    bst: 'Обычное BST',
    inorder: 'Обход IN',
    inorderNote:
      'IN сортирует ключи BST. У кучи такой гарантии нет; отсортированный порядок получают последовательными poll, которые изменяют очередь.',
    columns: ['Свойство / операция', 'Куча', 'BST'],
    rows: [
      [
        'Порядок',
        'Родитель имеет приоритет перед детьми; братья не упорядочены.',
        'Все ключи слева меньше ключа узла, справа — больше.',
      ],
      [
        'Минимум / максимум',
        'Выбранный режимом экстремум в корне — O(1). Противоположный — O(n).',
        'Дойти до крайнего узла — O(h + 1).',
      ],
      [
        'Поиск заданного ключа',
        'O(n) в худшем случае: правило не выбирает единственную ветку.',
        'O(h + 1): сравнение выбирает одну ветку.',
      ],
      [
        'Изменения',
        'offer — амортизированно O(log n), poll — O(log n). Произвольное удаление по значению может требовать O(n).',
        'Вставка и удаление — O(h + 1). У обычного BST h может быть n − 1.',
      ],
    ],
    balancedNote:
      'У AVL и красно-чёрного BST высота O(log n). Куча поддерживает высоту своей формой, но не становится от этого деревом поиска.',
    duplicatesTitle: 'Повторы и равные приоритеты',
    duplicatesNote:
      'Очередь допускает несколько элементов со значением 5. Они занимают разные позиции и извлекаются по одному. В отличие от Set, offer(5) не удаляет уже существующую пятёрку. В общем случае PriorityQueue не обещает порядок поступления элементов с одинаковым приоритетом; для определённого порядка нужен дополнительный критерий сравнения.',
    duplicatesExample: 'Пример с повторами · 2, 5, 5',
    practice: 'Попробуй сам',
    practiceText:
      'Открой пример с повторами. Сначала предскажи результат peek и трёх poll, затем проверь кнопками. После этого добавь 1 в min-куче или 10 в max-куче и проследи весь подъём.',
    answer: 'Проверить рассуждение',
    answerMin: 'Min: peek → 2 без удаления; три poll → 2, 5, 5. Четвёртый poll → null.',
    answerMax: 'Max: peek → 5 без удаления; три poll → 5, 5, 2. Четвёртый poll → null.',
    queueTitle: 'PriorityQueue — поведение и реализация',
    queueNote:
      'Приоритетная очередь задаёт операции вставки, просмотра и извлечения приоритетного элемента. Бинарная куча — одна из реализаций. В Java PriorityQueue — конкретный класс; TRA предоставляет совместимый класс. По умолчанию меньший Integer извлекается раньше, обратный Comparator даёт max-режим.',
    queueCodeNote:
      'Этот короткий пример использует настоящий TRA PriorityQueue. Конструктор принимает вместимость и Comparator. Итератор и toString не гарантируют сортировку; для порядка извлечения используй poll. null нельзя добавлять в очередь.',
    catalogTitle: 'Другие семейства куч · обзор',
    catalogNote:
      'Здесь только ориентиры для дальнейшего изучения. Их устройство и операции будут разбираться отдельно.',
    catalog: [
      [
        'd-арная куча',
        'При d ≥ 2 у узла до d детей. В массиве с индексами от 0 родитель (i > 0) — ⌊(i − 1)/d⌋, дети — di + 1 … di + d. При фиксированном d высота O(log_d n); спуск выбирает среди до d детей.',
      ],
      [
        'Биномиальная куча',
        'Лес биномиальных деревьев. В стандартном представлении завершённой кучи не более одного дерева каждой степени. Объединение связывает деревья одинаковой степени; структура удобна для слияния очередей.',
      ],
      [
        'Фибоначчиева куча',
        'Лес деревьев с отложенным объединением и вырезанием поддеревьев. Амортизированно: вставка, слияние и decrease-key — O(1), извлечение минимума — O(log n). Это оценки серии операций, а не каждого отдельного вызова.',
      ],
    ],
  },
  en: {
    selectOperation: 'Choose offer, peek or poll to see that operation’s steps and Java code.',
    offerChanged:
      'The value has changed. Press offer to start a new insertion; Undo restores the heap from before the current operation.',
    counting: 'What the counters include',
    references: 'Reference material',
    savedResult: 'Saved to return after restoring the heap:',
    mode: 'Priority order',
    min: 'Min-heap · minimum',
    max: 'Max-heap · maximum',
    modeHint: 'Changing mode restarts the example with the same initial values.',
    concepts: [
      [
        'Shape',
        'Every level except the last is full. The last fills from left to right without gaps. A nonempty heap therefore has height ⌊log₂ n⌋ edges.',
      ],
      [
        'Priority',
        'In a min-heap each parent ≤ its children; in a max-heap each parent ≥ its children. The rule holds at every node, placing the chosen extreme at the root. Siblings need not be ordered.',
      ],
      [
        'An array instead of links',
        'In this model a node is an array position a[i]. The cell stores a value and its links are calculated from the index. Separate left, right and parent fields are unnecessary.',
      ],
    ],
    inspect: 'Select a node or array cell',
    selected: 'Selected position',
    parent: 'Parent',
    left: 'Left child',
    right: 'Right child',
    absent: 'none',
    nodeLabel: 'Index {index}, value {value}. Select position.',
    inspectionNote:
      'The dashed blue outline connects the selected tree position and array cell. Swaps move values; indices stay in place.',
    metrics: 'Work in this operation',
    height: 'Height, edges',
    comparisons: 'Value comparisons',
    swaps: 'Swaps',
    countNote:
      'Only value comparisons inside better() and swaps of two cells are counted. Boundary checks, drawing and the removal-order preview are excluded.',
    mechanism: 'Why sift-up and sift-down work',
    offerSteps: [
      'Append to the array: the next free tree position. This preserves the shape.',
      'Compare the new element with its parent. Swap if the new element has higher priority.',
      'Continue to the root or until the rule holds. Equal values need no swap.',
    ],
    pollSteps: [
      'Save the root to return. Move the last element into the root and shrink the array.',
      'Choose the higher-priority existing child: smaller for min, larger for max.',
      'If the chosen child outranks its parent, swap and continue down. If there is only one child, compare with it.',
    ],
    peekNote: 'peek reads a[0] without sifting. On an empty queue, peek and poll return null.',
    complexityTitle: 'Where the complexity comes from',
    complexity:
      'Sifting follows one path of at most ⌊log₂ n⌋ edges. Each level performs a constant number of comparisons and swaps. Repair takes O(log n), and peek takes O(1). Array growth occasionally costs O(n), making offer amortised O(log n). Searching for an arbitrary value takes O(n) in the worst case.',
    memory:
      'The array stores n elements in O(n) space. These iterative operations use O(1) working space. Animation snapshots are separate visualiser storage.',
    javaTitle: 'Java · the current operation step by step',
    javaNote:
      'This is a teaching binary heap on ArrayList<Integer>. better(x, y) means x < y for min and x > y for max; swap exchanges two cells. The highlight follows the selected step. The full file runs on Java 11+ without traj.jar.',
    download: 'Download HeapOperationsLesson.java',
    comparison: 'Heap and BST · same keys, different rules',
    comparisonNote:
      'Both drawings contain 2, 3, 5, 6, 7 and 9. A heap orders ancestors relative to descendants; a BST separates its left and right subtrees by the node key.',
    heap: 'Binary heap',
    bst: 'Ordinary BST',
    inorder: 'IN traversal',
    inorderNote:
      'IN sorts BST keys. A heap has no such guarantee; sorted removal uses repeated poll calls, which modify the queue.',
    columns: ['Property / operation', 'Heap', 'BST'],
    rows: [
      [
        'Order',
        'Parents have priority over children; siblings need not be ordered.',
        'Every left key is smaller and every right key is larger than the node key.',
      ],
      [
        'Minimum / maximum',
        'The extreme chosen by the mode is at the root: O(1). The opposite extreme takes O(n).',
        'Follow extreme links in O(h + 1).',
      ],
      [
        'Search for a key',
        'O(n) worst case: the rule cannot select a single branch.',
        'O(h + 1): each comparison chooses one branch.',
      ],
      [
        'Updates',
        'offer is amortised O(log n); poll is O(log n). Arbitrary removal by value may take O(n).',
        'Insertion and deletion take O(h + 1). An ordinary BST may have h = n − 1.',
      ],
    ],
    balancedNote:
      'AVL and red-black BSTs have O(log n) height. A heap bounds its height through its shape, which does not make it a search tree.',
    duplicatesTitle: 'Duplicates and equal priorities',
    duplicatesNote:
      'A queue can contain several elements with value 5. They occupy distinct positions and are removed one at a time. Unlike a Set, offer(5) does not discard an existing 5. PriorityQueue does not promise insertion order among equal-priority entries; add a comparison tie-breaker when a defined order is required.',
    duplicatesExample: 'Duplicate example · 2, 5, 5',
    practice: 'Try it yourself',
    practiceText:
      'Open the duplicate example. Predict peek and three poll results, then check with the buttons. Next insert 1 into the min-heap or 10 into the max-heap and follow the entire sift-up.',
    answer: 'Check the reasoning',
    answerMin: 'Min: peek → 2 without removal; three polls → 2, 5, 5. A fourth poll → null.',
    answerMax: 'Max: peek → 5 without removal; three polls → 5, 5, 2. A fourth poll → null.',
    queueTitle: 'PriorityQueue · behaviour and implementation',
    queueNote:
      'A priority queue specifies insertion, inspecting and removing the priority element. A binary heap is one implementation. Java PriorityQueue is a concrete class; TRA provides a compatible class. Smaller Integers are removed first by default; a reversed Comparator gives max order.',
    queueCodeNote:
      'This short example uses the real TRA PriorityQueue. Its constructor takes a capacity and Comparator. Iteration and toString do not guarantee sorted order; use poll for removal order. null entries are forbidden.',
    catalogTitle: 'Other heap families · overview',
    catalogNote:
      'These are pointers for further study. Their structures and operations will be explored separately.',
    catalog: [
      [
        'd-ary heap',
        'For d ≥ 2, a node has up to d children. With zero-based indices, its parent (i > 0) is ⌊(i − 1)/d⌋ and its children are di + 1 … di + d. For fixed d the height is O(log_d n); sift-down chooses among up to d children.',
      ],
      [
        'Binomial heap',
        'A forest of binomial trees. A standard consolidated heap has at most one tree of each degree. Merging links trees of equal degree, making the structure useful for melding queues.',
      ],
      [
        'Fibonacci heap',
        'A forest with deferred consolidation and subtree cuts. Amortised bounds: O(1) insertion, meld and decrease-key; O(log n) extract-min. These describe a sequence of operations, not each individual call.',
      ],
    ],
  },
  fi: {
    selectOperation: 'Valitse offer, peek tai poll nähdäksesi operaation vaiheet ja Java-koodin.',
    offerChanged:
      'Arvo on muuttunut. Aloita uusi lisäys painamalla offer; peruminen palauttaa keon nykyistä operaatiota edeltävään tilaan.',
    counting: 'Mitä laskurit sisältävät',
    references: 'Lähteet',
    savedResult: 'Tallennettu palautettavaksi keon korjauksen jälkeen:',
    mode: 'Prioriteettijärjestys',
    min: 'Minimikeko · pienin',
    max: 'Maksimikeko · suurin',
    modeHint: 'Järjestyksen vaihto aloittaa esimerkin uudelleen samoilla alkuarvoilla.',
    concepts: [
      [
        'Muoto',
        'Kaikki tasot viimeistä lukuun ottamatta ovat täynnä. Viimeinen täyttyy vasemmalta oikealle ilman aukkoja. Epätyhjän keon korkeus on siksi ⌊log₂ n⌋ kaarta.',
      ],
      [
        'Prioriteetti',
        'Minimikeossa vanhempi ≤ lapsensa; maksimikeossa vanhempi ≥ lapsensa. Sääntö pätee joka solmussa, joten valittu ääriarvo on juuressa. Sisarusten ei tarvitse olla järjestyksessä.',
      ],
      [
        'Taulukko viitteiden sijaan',
        'Tässä mallissa solmu on taulukon paikka a[i]. Alkio on taulukon solussa ja yhteydet lasketaan indeksistä. Erillisiä left-, right- ja parent-kenttiä ei tarvita.',
      ],
    ],
    inspect: 'Valitse solmu tai taulukon solu',
    selected: 'Valittu paikka',
    parent: 'Vanhempi',
    left: 'Vasen lapsi',
    right: 'Oikea lapsi',
    absent: 'ei ole',
    nodeLabel: 'Indeksi {index}, arvo {value}. Valitse paikka.',
    inspectionNote:
      'Sininen katkoviiva yhdistää valitun puupaikan ja taulukon solun. Vaihdot siirtävät arvoja; indeksit pysyvät paikoillaan.',
    metrics: 'Tämän operaation työ',
    height: 'Korkeus, kaarina',
    comparisons: 'Arvovertailut',
    swaps: 'Vaihdot',
    countNote:
      'Lasketaan vain better()-metodin arvovertailut ja kahden solun vaihdot. Rajatarkistukset, piirtäminen ja poistumisjärjestyksen esikatselu eivät kuulu laskuriin.',
    mechanism: 'Miksi nosto ja upotus toimivat',
    offerSteps: [
      'Lisää taulukon loppuun eli puun seuraavaan vapaaseen paikkaan. Muoto säilyy.',
      'Vertaa uutta alkiota vanhempaan. Vaihda ne, jos uuden alkion prioriteetti on korkeampi.',
      'Jatka juureen tai kunnes sääntö täyttyy. Yhtä suuret arvot eivät tarvitse vaihtoa.',
    ],
    pollSteps: [
      'Tallenna juuri palautusta varten. Siirrä viimeinen alkio juureen ja pienennä taulukkoa.',
      'Valitse olemassa olevista lapsista etusijainen: minimitilassa pienempi, maksimitilassa suurempi.',
      'Jos lapsi on vanhempaa etusijaisempi, vaihda ne ja jatka alaspäin. Jos lapsia on vain yksi, vertaa siihen.',
    ],
    peekNote:
      'peek lukee a[0]:n ilman nostoa tai upotusta. Tyhjän jonon peek ja poll palauttavat nullin.',
    complexityTitle: 'Mistä aikavaativuus syntyy',
    complexity:
      'Nosto ja upotus seuraavat yhtä polkua, jolla on enintään ⌊log₂ n⌋ kaarta. Tasolla tehdään vakio määrä vertailuja ja vaihtoja. Korjaus vie O(log n), peek O(1). Taulukon kasvatus maksaa joskus O(n), joten offer vie amortoidusti O(log n). Mielivaltaisen arvon haku vie pahimmillaan O(n).',
    memory:
      'Taulukon n alkiota vievät O(n) tilaa. Näytetyt iteratiiviset operaatiot käyttävät O(1) työtilaa. Animaation tilannekuvat ovat erillistä visualisoijan tallennusta.',
    javaTitle: 'Java · nykyinen operaatio askelittain',
    javaNote:
      'Tämä on opetuskeon toteutus ArrayList<Integer>-taulukolla. better(x, y) tarkoittaa minimitilassa x < y ja maksimitilassa x > y; swap vaihtaa kaksi solua. Korostus seuraa valittua vaihetta. Koko tiedosto toimii Java 11+:lla ilman traj.jar-tiedostoa.',
    download: 'Lataa HeapOperationsLesson.java',
    comparison: 'Keko ja BST · samat avaimet, eri säännöt',
    comparisonNote:
      'Molemmissa kuvissa on 2, 3, 5, 6, 7 ja 9. Keossa esivanhemman ja jälkeläisen prioriteetit liittyvät toisiinsa; BST jakaa vasemman ja oikean alipuun solmun avaimella.',
    heap: 'Binäärikeko',
    bst: 'Tavallinen BST',
    inorder: 'IN-läpikäynti',
    inorderNote:
      'IN lajittelee BST:n avaimet. Keossa ei ole tätä takuuta; järjestetty poistaminen tehdään toistuvilla poll-kutsuilla, jotka muuttavat jonoa.',
    columns: ['Ominaisuus / operaatio', 'Keko', 'BST'],
    rows: [
      [
        'Järjestys',
        'Vanhempi on etusijalla lapsiin nähden; sisarukset eivät välttämättä ole järjestyksessä.',
        'Kaikki vasemman avaimet ovat solmun avainta pienempiä, oikean suurempia.',
      ],
      [
        'Minimi / maksimi',
        'Valitun tilan ääriarvo juuressa O(1). Vastakkainen ääriarvo O(n).',
        'Seuraa reunimmaisia viitteitä ajassa O(h + 1).',
      ],
      [
        'Avaimen haku',
        'Pahimmillaan O(n): sääntö ei valitse vain yhtä haaraa.',
        'O(h + 1): vertailu valitsee yhden haaran.',
      ],
      [
        'Muutokset',
        'offer amortoidusti O(log n), poll O(log n). Mielivaltaisen arvon poisto voi vaatia O(n).',
        'Lisäys ja poisto O(h + 1). Tavallisessa BST:ssä h voi olla n − 1.',
      ],
    ],
    balancedNote:
      'AVL- ja punamustien hakupuiden korkeus on O(log n). Keon muoto rajoittaa korkeutta, mutta ei tee siitä hakupuuta.',
    duplicatesTitle: 'Toistuvat arvot ja samat prioriteetit',
    duplicatesNote:
      'Jonossa voi olla useita alkioita, joiden arvo on 5. Niillä on eri paikat ja ne poistetaan yksi kerrallaan. Toisin kuin Set, offer(5) ei hävitä jo olemassa olevaa vitosta. PriorityQueue ei lupaa lisäysjärjestystä saman prioriteetin alkioille; määritä toinen vertailuperuste, jos tarvitaan määrätty järjestys.',
    duplicatesExample: 'Toistuvien arvojen esimerkki · 2, 5, 5',
    practice: 'Kokeile itse',
    practiceText:
      'Avaa toistuvien arvojen esimerkki. Ennusta peek ja kolmen poll-kutsun tulokset ja tarkista painikkeilla. Lisää sitten minimikekoon 1 tai maksimikekoon 10 ja seuraa koko nosto.',
    answer: 'Tarkista päättely',
    answerMin: 'Min: peek → 2 poistamatta; kolme poll-kutsua → 2, 5, 5. Neljäs poll → null.',
    answerMax: 'Max: peek → 5 poistamatta; kolme poll-kutsua → 5, 5, 2. Neljäs poll → null.',
    queueTitle: 'PriorityQueue · toiminta ja toteutus',
    queueNote:
      'Prioriteettijono määrittelee etusijaisen alkion lisäyksen, katsomisen ja poiston. Binäärikeko on yksi toteutus. Javan PriorityQueue on konkreettinen luokka; TRA tarjoaa yhteensopivan luokan. Pienempi Integer poistetaan oletuksena ensin; käänteinen Comparator antaa maksimijärjestyksen.',
    queueCodeNote:
      'Lyhyt esimerkki käyttää oikeaa TRA PriorityQueue -luokkaa. Konstruktori ottaa kapasiteetin ja Comparatorin. Iterointi ja toString eivät takaa lajittelua; käytä poll-kutsuja poistumisjärjestykseen. null-alkioita ei saa lisätä.',
    catalogTitle: 'Muita kekoperheitä · yleiskuva',
    catalogNote:
      'Nämä ovat jatko-opiskelun suuntaviivoja. Rakenteet ja operaatiot käsitellään myöhemmin erikseen.',
    catalog: [
      [
        'd-äärinen keko',
        'Kun d ≥ 2, solmulla on enintään d lasta. Nollasta alkavilla indekseillä vanhempi (i > 0) on ⌊(i − 1)/d⌋, lapset di + 1 … di + d. Kiinteällä d:llä korkeus on O(log_d n); upotus valitsee enintään d lapsesta.',
      ],
      [
        'Binomikeko',
        'Binomipuiden metsä. Tavanomaisessa yhdistellyssä keossa on enintään yksi puu kutakin astetta. Yhdistäminen liittää samanasteiset puut, joten rakenne sopii jonojen sulauttamiseen.',
      ],
      [
        'Fibonaccikeko',
        'Puumetsä, jossa yhdistelyä lykätään ja alipuita leikataan irti. Amortoidusti lisäys, sulauttaminen ja decrease-key vievät O(1), minimin poisto O(log n). Rajat koskevat operaatiosarjaa, eivät jokaista yksittäistä kutsua.',
      ],
    ],
  },
}
