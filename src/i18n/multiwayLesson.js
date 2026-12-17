export const multiwayTranslations = {
  ru: {
    panHint: 'Если схема не помещается, прокручивай её влево и вправо.',
    draft:
      'Ключ или операция изменены. Нажми «Показать шаги», чтобы подготовить новую последовательность.',
    title: '2–3 и 2–3–4 деревья — несколько ключей в узле',
    intro:
      'Числа в названии обозначают допустимое число детей внутреннего узла. В 2–3 дереве узел хранит 1–2 ключа, в 2–3–4 — 1–3. Ключи внутри узла упорядочены, а все листья находятся на одной глубине.',
    types: { 23: '2–3 дерево', 234: '2–3–4 дерево' },
    naming:
      'Внутренний узел с k ключами имеет k + 1 ребёнка. Лист хранит ключи, но детей у него нет. Корень может быть листом; у пустого дерева корень null. В этом уроке каждый ключ хранится один раз.',
    anatomy: 'Что хранится в одном узле',
    anatomyNote:
      'keys — отсортированные ключи; children — ссылки на целые поддеревья. В узле [20 | 40] ключ 30 направляет поиск в children[1]. Равенство 20 или 40 завершает поиск в самом узле.',
    treeType: 'Вид дерева',
    example: 'Исходный пример',
    key: 'Ключ',
    operation: 'Операция',
    operations: { search: 'Поиск', insert: 'Вставка' },
    prepare: 'Показать шаги',
    invalid: 'Введи целое число от −99 до 99.',
    buildOrder: 'Порядок предыдущих вставок',
    presets: {
      simple: 'Вставка без разделения',
      leafSplit: 'Разделение корня-листа',
      childSplit: 'Разделение ребёнка',
      cascade: 'Каскад до нового корня',
      search: 'Поиск по интервалам',
      gap: 'Ключ между существующими',
      duplicate: 'Повторный ключ',
      empty: 'Пустое дерево',
    },
    variant:
      'Здесь вставка исправляется снизу вверх. В 2–3 дереве временные 3 ключа делятся как [a] ↑b [c]. В 2–3–4 временные 4 ключа делятся как [a | b] ↑c [d]: поднимаем третий ключ. Переполнение — промежуточный кадр операции. Разделение полного узла заранее, при спуске, — другой допустимый алгоритм.',
    legend:
      'Сплошная обводка отмечает текущий узел, цветная ячейка — ключ текущего шага, синяя пунктирная — выбранный для рассмотрения узел.',
    nodes: 'Узлов',
    keys: 'Ключей',
    height: 'Высота, рёбра',
    splits: 'Разделений',
    valid: 'Правила дерева соблюдены',
    repairing: 'Временное переполнение · идёт вставка',
    empty: 'Корень null · дерево пусто',
    inspect: 'Рассмотреть один узел',
    node: 'Узел с ключами {keys}. Рассмотреть.',
    inspectHint:
      'Нажми на узел, чтобы увидеть его ключи и интервалы детей. Следующий шаг вернёт внимание к выполняемой операции.',
    leaf: 'Это лист: children пуст. Если ключа нет в keys, поиск здесь заканчивается.',
    intervals: 'Интервалы дочерних поддеревьев',
    inherited:
      'Границы учитывают и ключи предков. Ниже выбранного узла допустимы только ключи из этого интервала.',
    result: 'Результат операции',
    pending: 'Операция ещё выполняется',
    results: {
      searchTrue: 'Ключ найден',
      searchFalse: 'Ключ отсутствует',
      insertTrue: 'Новый ключ добавлен',
      insertFalse: 'Ключ уже был в дереве',
    },
    splitPlan: 'План разделения',
    splitApplied: 'Разделение выполнено',
    promote: 'В родителя',
    events: {
      start:
        'Выбран ключ {key}. Исходное дерево соблюдает ограничения. Следующий шаг начнёт выбранную операцию.',
      visit: 'Рассматриваем ключи выделенного узла слева направо.',
      compare:
        '{key} {relation} {compared}. Сравнение определяет совпадение или нужный промежуток.',
      chooseChild:
        'Совпадения в узле нет. Продолжаем в children[{branch}], чьи границы подходят ключу {key}.',
      inserted: 'Вставили {key} в правильную позицию листа. Теперь проверим вместимость узла.',
      overflow:
        'В узле временно {count} ключа при допустимом максимуме {capacity}. Нужно разделение.',
      splitPreview:
        'Предварительно показываем две части и поднимаемый ключ {promoted}. В самом дереве связи пока прежние.',
      promoted:
        'Ключ {promoted} поднят в родителя. Одна ссылка на прежний узел заменена ссылками на две части. У родителя теперь может быть переполнение.',
      newRoot:
        'Для ключа {promoted} создан новый корень. Обе части стали его детьми. Глубина всех прежних листьев увеличилась на 1.',
      ascend: 'Возвратились к родителю. После изменения ребёнка проверяем число ключей этого узла.',
      created: 'Создан корень-лист с ключом {key}. Его высота — 0.',
      duplicate: 'Ключ {key} найден. Повтор не добавляется, структура остаётся прежней.',
      found: 'Ключ {key} найден в выделенной ячейке. Спуск больше не нужен.',
      missing:
        'Достигли листа без ключа {key} или пустого корня. Подходящего поддерева дальше нет.',
      done: 'Операция завершена. Ключи упорядочены, вместимость соблюдена, листья на одной глубине.',
    },
    inorder: 'Ключи по возрастанию',
    comparison: 'Один порядок вставки · два вида дерева',
    comparisonNote:
      'В оба дерева последовательно вставлены 10, 20, 30, 40, 50, 60, 70. Большая вместимость в этом примере уменьшила число уровней. Порядок вставки и способ разделения влияют на конкретную форму.',
    complexityTitle: 'Почему поиск и вставка логарифмические',
    complexity:
      'n — число ключей. Все листья на одной глубине, а внутренний узел имеет хотя бы двух детей: высота растёт как O(log n). Поиск идёт по одному пути. В узле не больше 2 или 3 ключей, поэтому работа на уровне ограничена константой. Вставка находит лист и может выполнить по одному разделению у каждого предка — тоже O(log n).',
    memory:
      'Узлы, ключи и дочерние ссылки занимают O(n) памяти. Итеративный поиск использует O(1) рабочей памяти, рекурсивная вставка — O(log n) стека. Высота считается в рёбрах: лист 0, пустое дерево −1. История анимации хранится отдельно.',
    practice: 'Попробуй предсказать разделение',
    practiceNote:
      'Открой пример разделения ребёнка. До запуска предскажи, какой ключ поднимется и изменится ли высота. Затем пройди шаги и проверь ключи и ссылки.',
    practiceButton: 'Подготовить пример с ребёнком',
    answer: 'Проверить рассуждение',
    answers: {
      23: 'После вставки 50 лист [30 | 40 | 50] делится: 40 поднимается. Корень становится [20 | 40], высота остаётся 1.',
      234: 'После вставки 70 лист [40 | 50 | 60 | 70] делится: 60 поднимается. Корень становится [30 | 60], высота остаётся 1.',
    },
    javaTitle: 'Java · устройство, поиск и вставка',
    javaNote:
      'Это учебное дополнение к курсу TRA. Для многопутевого узла используется собственный Node с keys и children; TRA BTreeNode предназначен для бинарных связей. Файл работает на Java 11+ без traj.jar. slot(node, key) находит первый ключ ≥ key или позицию после всех ключей.',
    snippets: {
      node: 'Один узел',
      search: 'Поиск',
      insert: 'Вставка и возврат к предкам',
      split: 'Разделение и перенос ссылок',
    },
    download: 'Скачать MultiwayTreeLesson.java',
    references: 'Материалы для чтения',
    next: 'Связь с разделом внешней памяти',
  },
  en: {
    panHint: 'If the diagram does not fit, scroll it left and right.',
    draft: 'The key or operation has changed. Select “Show steps” to prepare the new sequence.',
    title: '2–3 and 2–3–4 trees · several keys in one node',
    intro:
      'The numbers name the allowed child counts of an internal node. A 2–3 node stores 1–2 keys; a 2–3–4 node stores 1–3. Keys within each node are ordered, and all leaves have the same depth.',
    types: { 23: '2–3 tree', 234: '2–3–4 tree' },
    naming:
      'An internal node with k keys has k + 1 children. A leaf stores keys but has no children. The root may be a leaf; an empty tree has a null root. This lesson stores each key once.',
    anatomy: 'Inside one node',
    anatomyNote:
      'keys contains sorted keys; children contains references to whole subtrees. In [20 | 40], key 30 selects children[1]. Matching 20 or 40 finishes the search within the node itself.',
    treeType: 'Tree type',
    example: 'Initial example',
    key: 'Key',
    operation: 'Operation',
    operations: { search: 'Search', insert: 'Insert' },
    prepare: 'Show steps',
    invalid: 'Enter an integer from −99 to 99.',
    buildOrder: 'Previous insertion order',
    presets: {
      simple: 'Insert without splitting',
      leafSplit: 'Split a leaf root',
      childSplit: 'Split a child',
      cascade: 'Cascade to a new root',
      search: 'Search through intervals',
      gap: 'A key between existing keys',
      duplicate: 'Duplicate key',
      empty: 'Empty tree',
    },
    variant:
      'Insertion is repaired bottom up here. A temporary 3-key node in a 2–3 tree splits as [a] ↑b [c]. A temporary 4-key node in a 2–3–4 tree splits as [a | b] ↑c [d]: promote the third key. Overflow is an intermediate operation state. Splitting full nodes in advance on descent is another valid algorithm.',
    legend:
      'A solid outline marks the current node, a coloured cell marks this step’s key, and a dashed blue outline marks the node selected for inspection.',
    nodes: 'Nodes',
    keys: 'Keys',
    height: 'Height, edges',
    splits: 'Splits',
    valid: 'Tree rules hold',
    repairing: 'Temporary overflow · insertion in progress',
    empty: 'Root is null · empty tree',
    inspect: 'Inspect one node',
    node: 'Node with keys {keys}. Inspect.',
    inspectHint:
      'Select a node to inspect its keys and child intervals. The next step returns attention to the operation.',
    leaf: 'This is a leaf: children is empty. If keys does not contain the key, search ends here.',
    intervals: 'Child-subtree intervals',
    inherited:
      'Bounds also account for ancestor keys. Descendants of this node must stay within its interval.',
    result: 'Operation result',
    pending: 'Operation still in progress',
    results: {
      searchTrue: 'Key found',
      searchFalse: 'Key absent',
      insertTrue: 'New key inserted',
      insertFalse: 'Key already existed',
    },
    splitPlan: 'Split preview',
    splitApplied: 'Split applied',
    promote: 'To the parent',
    events: {
      start:
        'Start with key {key}. The initial tree satisfies its constraints. The next step begins the selected operation.',
      visit: 'Examine the highlighted node’s keys from left to right.',
      compare:
        '{key} {relation} {compared}. This comparison finds a match or determines the interval.',
      chooseChild:
        'No key matched in this node. Follow children[{branch}], whose bounds fit key {key}.',
      inserted: 'Inserted {key} at its sorted leaf position. Check the node’s capacity next.',
      overflow:
        'The node temporarily holds {count} keys; its maximum is {capacity}. It needs splitting.',
      splitPreview:
        'Preview the two parts and promoted key {promoted}. The tree links have not changed yet.',
      promoted:
        'Key {promoted} moved into the parent. One child reference became references to two parts. The parent may now overflow.',
      newRoot:
        'Created a new root for key {promoted}. Both parts became its children. Every previous leaf is now one edge deeper.',
      ascend: 'Returned to the parent. Check its key count after the child’s update.',
      created: 'Created a leaf root containing {key}. Its height is 0.',
      duplicate: 'Found {key}. Do not add a duplicate; the structure stays unchanged.',
      found: 'Found {key} in the highlighted cell. No further descent is needed.',
      missing:
        'Reached a leaf without {key}, or an empty root. No further matching subtree exists.',
      done: 'Operation complete. Keys are ordered, capacities hold, and leaves have equal depth.',
    },
    inorder: 'Keys in ascending order',
    comparison: 'Same insertion order · two tree types',
    comparisonNote:
      'Both trees received 10, 20, 30, 40, 50, 60, 70 in order. The larger capacity reduced the number of levels in this example. Insertion order and the splitting algorithm determine the particular shape.',
    complexityTitle: 'Why search and insertion are logarithmic',
    complexity:
      'n counts keys. All leaves have equal depth and internal nodes have at least two children, bounding height by O(log n). Search follows one path. Each node has at most 2 or 3 keys, so work per level is constant. Insertion locates a leaf and may split once at each ancestor, also taking O(log n).',
    memory:
      'Nodes, keys and child links take O(n) space. Iterative search uses O(1) working space and recursive insertion O(log n) stack space. Height counts edges: leaf 0, empty tree −1. Animation history is stored separately.',
    practice: 'Predict a split',
    practiceNote:
      'Open the child-split example. Before starting, predict the promoted key and whether the height changes. Then step through and check keys and links.',
    practiceButton: 'Prepare a child-split example',
    answer: 'Check the reasoning',
    answers: {
      23: 'After inserting 50, leaf [30 | 40 | 50] splits and 40 is promoted. The root becomes [20 | 40], with height still 1.',
      234: 'After inserting 70, leaf [40 | 50 | 60 | 70] splits and 60 is promoted. The root becomes [30 | 60], with height still 1.',
    },
    javaTitle: 'Java · structure, search and insertion',
    javaNote:
      'This supplements the TRA course. The multiway representation uses a teaching Node with keys and children; TRA BTreeNode provides binary links. The file runs on Java 11+ without traj.jar. slot(node, key) finds the first key ≥ key or the position after all keys.',
    snippets: {
      node: 'One node',
      search: 'Search',
      insert: 'Insertion and recursive return',
      split: 'Split and move child references',
    },
    download: 'Download MultiwayTreeLesson.java',
    references: 'Further reading',
    next: 'Connect to external memory',
  },
  fi: {
    panHint: 'Jos kaavio ei mahdu, vieritä sitä vasemmalle ja oikealle.',
    draft: 'Avain tai operaatio on muuttunut. Valmistele uusi sarja painamalla ”Näytä vaiheet”.',
    title: '2–3- ja 2–3–4-puut · monta avainta solmussa',
    intro:
      'Nimen luvut tarkoittavat sisäsolmun sallittuja lapsimääriä. 2–3-puun solmussa on 1–2 avainta, 2–3–4-puun solmussa 1–3. Solmun avaimet ovat järjestyksessä ja kaikki lehdet samalla syvyydellä.',
    types: { 23: '2–3-puu', 234: '2–3–4-puu' },
    naming:
      'Sisäsolmulla on k avainta ja k + 1 lasta. Lehti sisältää avaimia mutta ei lapsia. Juuri voi olla lehti; tyhjän puun juuri on null. Tässä kukin avain tallennetaan kerran.',
    anatomy: 'Mitä yksi solmu sisältää',
    anatomyNote:
      'keys sisältää järjestetyt avaimet ja children viitteet kokonaisiin alipuihin. Solmussa [20 | 40] avain 30 valitsee children[1]:n. Avaimen 20 tai 40 löytyminen päättää haun tähän solmuun.',
    treeType: 'Puutyyppi',
    example: 'Alkuesimerkki',
    key: 'Avain',
    operation: 'Operaatio',
    operations: { search: 'Haku', insert: 'Lisäys' },
    prepare: 'Näytä vaiheet',
    invalid: 'Anna kokonaisluku väliltä −99–99.',
    buildOrder: 'Aiempi lisäysjärjestys',
    presets: {
      simple: 'Lisäys ilman jakoa',
      leafSplit: 'Lehtijuuren jako',
      childSplit: 'Lapsen jako',
      cascade: 'Jakoketju uuteen juureen',
      search: 'Haku avainväleillä',
      gap: 'Avain nykyisten avainten välissä',
      duplicate: 'Toistuva avain',
      empty: 'Tyhjä puu',
    },
    variant:
      'Lisäys korjataan tässä alhaalta ylöspäin. 2–3-puun väliaikainen 3 avaimen solmu jakautuu [a] ↑b [c]. 2–3–4-puun väliaikainen 4 avaimen solmu jakautuu [a | b] ↑c [d]: kolmas avain nostetaan. Ylivuoto on operaation välitila. Täysien solmujen ennakoiva jako alaspäin kuljettaessa on toinen kelvollinen algoritmi.',
    legend:
      'Yhtenäinen reunus näyttää nykyisen solmun, värillinen solu vaiheen avaimen ja sininen katkoviiva tarkasteltavaksi valitun solmun.',
    nodes: 'Solmuja',
    keys: 'Avaimia',
    height: 'Korkeus, kaarina',
    splits: 'Jakoja',
    valid: 'Puun säännöt pätevät',
    repairing: 'Väliaikainen ylivuoto · lisäys kesken',
    empty: 'Juuri on null · tyhjä puu',
    inspect: 'Tarkastele yhtä solmua',
    node: 'Solmu, jonka avaimet ovat {keys}. Tarkastele.',
    inspectHint:
      'Valitse solmu tarkastellaksesi sen avaimia ja lasten avainvälejä. Seuraava vaihe palauttaa huomion operaatioon.',
    leaf: 'Tämä on lehti: children on tyhjä. Jos avainta ei ole keys-listassa, haku päättyy tähän.',
    intervals: 'Lasten alipuiden avainvälit',
    inherited:
      'Rajat huomioivat myös esivanhempien avaimet. Solmun jälkeläisten avainten tulee pysyä sen avainvälillä.',
    result: 'Operaation tulos',
    pending: 'Operaatio on vielä kesken',
    results: {
      searchTrue: 'Avain löytyi',
      searchFalse: 'Avainta ei ole',
      insertTrue: 'Uusi avain lisättiin',
      insertFalse: 'Avain oli jo puussa',
    },
    splitPlan: 'Jaon esikatselu',
    splitApplied: 'Jako tehty',
    promote: 'Vanhempaan',
    events: {
      start:
        'Aloita avaimella {key}. Alkupuu täyttää rajoitteet. Seuraava vaihe aloittaa valitun operaation.',
      visit: 'Tarkastele korostetun solmun avaimia vasemmalta oikealle.',
      compare: '{key} {relation} {compared}. Vertailu löytää avaimen tai valitsee avainvälin.',
      chooseChild:
        'Avainta ei löytynyt solmusta. Jatka children[{branch}]-alipuuhun, jonka rajoihin {key} sopii.',
      inserted: 'Lisättiin {key} lehden oikeaan kohtaan. Tarkista seuraavaksi solmun kapasiteetti.',
      overflow:
        'Solmussa on hetkellisesti {count} avainta, sallittu enimmäismäärä on {capacity}. Solmu täytyy jakaa.',
      splitPreview:
        'Esikatsele kaksi osaa ja nostettava avain {promoted}. Puun viitteet ovat vielä ennallaan.',
      promoted:
        'Avain {promoted} nostettiin vanhempaan. Yksi lapsiviite korvattiin viitteillä kahteen osaan. Vanhempi saattaa nyt vuotaa yli.',
      newRoot:
        'Avaimelle {promoted} luotiin uusi juuri. Molemmat osat ovat sen lapsia. Kaikki aiemmat lehdet ovat yhden kaaren syvemmällä.',
      ascend: 'Palattiin vanhempaan. Tarkista sen avainmäärä lapsen muutoksen jälkeen.',
      created: 'Luotiin lehtijuuri avaimella {key}. Sen korkeus on 0.',
      duplicate: 'Avain {key} löytyi. Toistoa ei lisätä ja rakenne säilyy.',
      found: 'Avain {key} löytyi korostetusta solusta. Syvemmälle ei tarvitse mennä.',
      missing:
        'Saavutettiin lehti ilman avainta {key} tai tyhjä juuri. Sopivaa alipuuta ei ole enää.',
      done: 'Operaatio valmis. Avaimet ovat järjestyksessä, kapasiteetit täyttyvät ja lehdet ovat samalla syvyydellä.',
    },
    inorder: 'Avaimet nousevassa järjestyksessä',
    comparison: 'Sama lisäysjärjestys · kaksi puutyyppiä',
    comparisonNote:
      'Molempiin puihin lisättiin 10, 20, 30, 40, 50, 60, 70 tässä järjestyksessä. Suurempi kapasiteetti vähensi tässä tasoja. Lisäysjärjestys ja jakotapa vaikuttavat tarkkaan muotoon.',
    complexityTitle: 'Miksi haku ja lisäys ovat logaritmisia',
    complexity:
      'n on avainten määrä. Lehdet ovat samalla syvyydellä ja sisäsolmuilla on vähintään kaksi lasta, joten korkeus on O(log n). Haku seuraa yhtä polkua. Solmussa on enintään 2 tai 3 avainta, joten tason työmäärä on vakio. Lisäys löytää lehden ja voi jakaa kerran joka esivanhemmalla — myös O(log n).',
    memory:
      'Solmut, avaimet ja lapsiviitteet vievät O(n) tilaa. Iteratiivinen haku käyttää O(1) työtilaa, rekursiivinen lisäys O(log n) pinotilaa. Korkeus lasketaan kaarina: lehti 0, tyhjä puu −1. Animaation historia tallennetaan erikseen.',
    practice: 'Ennusta jako',
    practiceNote:
      'Avaa lapsen jaon esimerkki. Ennusta ennen aloitusta nostettava avain ja muuttuuko korkeus. Käy sitten vaiheet läpi ja tarkista avaimet ja viitteet.',
    practiceButton: 'Valmistele lapsen jaon esimerkki',
    answer: 'Tarkista päättely',
    answers: {
      23: 'Kun 50 lisätään, lehti [30 | 40 | 50] jakautuu ja 40 nousee. Juureksi tulee [20 | 40], korkeus pysyy arvossa 1.',
      234: 'Kun 70 lisätään, lehti [40 | 50 | 60 | 70] jakautuu ja 60 nousee. Juureksi tulee [30 | 60], korkeus pysyy arvossa 1.',
    },
    javaTitle: 'Java · rakenne, haku ja lisäys',
    javaNote:
      'Tämä täydentää TRA-kurssia. Monihaaraisessa solmussa käytetään opetusluokkaa Node, jossa ovat keys ja children; TRA BTreeNode tarjoaa binääriset viitteet. Tiedosto toimii Java 11+:lla ilman traj.jar-tiedostoa. slot(node, key) löytää ensimmäisen avaimen ≥ key tai paikan kaikkien avainten jälkeen.',
    snippets: {
      node: 'Yksi solmu',
      search: 'Haku',
      insert: 'Lisäys ja paluu esivanhempiin',
      split: 'Jako ja lapsiviitteiden siirto',
    },
    download: 'Lataa MultiwayTreeLesson.java',
    references: 'Lisälukemista',
    next: 'Yhteys ulkoiseen muistiin',
  },
}
