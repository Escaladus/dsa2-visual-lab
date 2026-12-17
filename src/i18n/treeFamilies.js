export const treeFamilyTranslations = {
  ru: {
    multiwayLink: 'К 2–3 и 2–3–4 деревьям',
    title: 'Как устроены разные деревья',
    intro:
      'Сначала выбери правило структуры. Число детей, порядок ключей и балансировка определяют разные свойства дерева.',
    families: [
      [
        'Обычное корневое дерево',
        'У узла может быть несколько детей. Например, у папки R есть подпапки X, Y, Z. TRA Tree хранит связь с первым ребёнком и следующим братом.',
      ],
      [
        'Бинарное дерево',
        'У узла до двух детей с различными ролями — левый и правый. Пример — дерево выражения (2 + 3) × 4.',
      ],
      [
        'BST — дерево поиска',
        'Все ключи слева меньше ключа узла, справа — больше. Поиск выбирает одну ветку. В этом уроке одинаковый ключ хранится один раз.',
      ],
      [
        'AVL',
        'В каждом узле высоты двух поддеревьев отличаются максимум на 1. После изменений повороты восстанавливают баланс. Поиск и изменения занимают O(log n).',
      ],
      [
        'Красно-чёрное дерево',
        'Корень и отсутствующие дети считаются чёрными. Красный узел имеет чёрных детей, все пути к отсутствующим детям содержат одинаковое число чёрных узлов. Перекрашивание и повороты сохраняют высоту O(log n).',
      ],
      [
        'Бинарная куча',
        'В min-куче родитель не больше детей. Уровни заполняются слева направо. Минимум в корне доступен за O(1), восстановление после удаления — O(log n).',
      ],
      [
        '2–3, 2–3–4, B-дерево и B+ дерево',
        'Один узел хранит несколько ключей и направляет поиск среди нескольких детей. Все листья на одной глубине. B+ хранит записи в листьях и связывает листья для диапазонного чтения.',
      ],
      [
        'Trie — префиксное дерево',
        'Путь строится по символам ключа. car и cat используют общий префикс ca. Конец слова помечается отдельно. Поиск зависит от длины ключа.',
      ],
      [
        'Дерево отрезков',
        'Узел хранит результат для диапазона, например сумму. Запрос суммы и изменение одного элемента выполняются за O(log n), построение — O(n).',
      ],
    ],
    nodeTitle: 'Что хранится в одном узле',
    general: 'Обычное дерево',
    binary: 'Бинарное дерево',
    generalNote:
      'У R три ребёнка X, Y, Z. firstChild ведёт к X, затем nextSibling связывает X → Y → Z. Родитель у всех троих — R.',
    binaryNote:
      'В TRA BTreeNode значение читается через getElement(), дети — через getLeftChild() и getRightChild(), родитель — getParent(). null означает отсутствие ребёнка.',
    terms:
      'У дерева R с листьями X, Y, Z размер 4 и высота 1 ребро. Глубина R равна 0, глубина X равна 1. Поддерево начинается с выбранного узла и включает всех его потомков. У пустого дерева высота −1, у листа — 0.',
    shapes:
      'Строгое бинарное дерево имеет 0 или 2 ребёнка у каждого узла. В совершенном дереве все листья на одной глубине и внутренние узлы имеют двух детей. В почти полном дереве все уровни, кроме последнего, заполнены полностью, а последний заполняется слева направо без пропусков. Вырожденное дерево образует цепочку.',
    bstTitle: 'BST — выбери одну ветку',
    rule: 'Для каждого узла всё левое поддерево содержит меньшие ключи, всё правое — большие. При вставке существующего ключа дерево остаётся прежним.',
    preset: 'Исходное дерево',
    presets: {
      branching: 'Разветвлённое · 4, 2, 6, 1, 3, 5, 7',
      chain: 'Цепочка · 1, 2, 3, 4, 5, 6, 7',
      singleChild: 'Один ребёнок · 4, 2, 6, 5',
      empty: 'Пустое дерево',
    },
    operations: {
      search: 'Поиск',
      insert: 'Вставка',
      delete: 'Удаление',
      min: 'Минимум',
      max: 'Максимум',
    },
    key: 'Ключ',
    height: 'Высота',
    visits: 'Посещения узлов',
    empty: 'Пустое дерево',
    drawing: 'Состояние бинарного дерева поиска',
    events: {
      start: 'Начинаем с исходного дерева. Корень — первая точка поиска.',
      visit: 'Посещаем выделенный узел и сравниваем ключи.',
      visitExtreme:
        'Идём по крайним ссылкам. Для минимума выбираем левого ребёнка, для максимума — правого.',
      left: 'Искомый ключ меньше. Продолжаем в левом поддереве.',
      right: 'Искомый ключ больше. Продолжаем в правом поддереве.',
      found: 'Достигли нужного узла. Его значение показано внутри круга.',
      missing: 'Достигли null. Подходящего узла нет.',
      duplicate: 'Ключ уже существует. Новая вершина не добавляется.',
      inserted: 'Создали новый узел на месте отсутствующего ребёнка. Остальные связи сохранены.',
      successor: 'Для удаления узла с двумя детьми ищем минимум его правого поддерева — преемника.',
      copy: 'Ключ преемника переносится в удаляемый узел. Следующий шаг удалит прежний узел преемника.',
      removedSuccessor:
        'Прежний узел преемника удалён, его правый ребёнок занял его место. Правило BST восстановлено.',
      removed: 'Удалён лист. Соответствующая ссылка родителя теперь null.',
      emptied: 'Удалён последний узел. Корень теперь null, дерево пусто.',
      promoted: 'На место удаляемого узла поставлен его единственный ребёнок.',
    },
    deletion:
      'Попробуй удалить 1 — лист, 6 в примере с одним ребёнком и 4 в разветвлённом дереве — узел с двумя детьми. Для отсутствующего ключа дерево сохраняется.',
    complexity:
      'Поиск, вставка, удаление и крайние ключи требуют O(h + 1) времени при высоте h. Для разветвлённого примера поиск 7 посещает 3 узла, для цепочки — 7. У обычного BST возможна высота n − 1 и O(n) работа.',
    stack:
      'Итеративный поиск использует O(1) дополнительной памяти. Рекурсивные вставка и удаление в Java-примере используют O(h + 1) стека. Счётчик показывает посещения в выбранной операции.',
    compare: 'Сравнить поиск 7 на тех же ключах',
    compareNote:
      'Разветвлённое дерево · высота 2 · 3 посещения. Цепочка · высота 6 · 7 посещений. Порядок вставки определяет форму обычного BST.',
    code: 'Java-пример на узлах TRA',
    codeNote:
      'Учебные методы поддерживают правило BST поверх TRA BTreeNode<Integer>. В файле есть поиск, вставка, минимум, максимум и удаление. Для запуска нужен traj.jar из существующего комплекта курса.',
    download: 'Скачать TraBstLesson.java',
    heapLink: 'Посмотреть кучу',
    filesLink: 'Посмотреть B-деревья',
  },
  en: {
    multiwayLink: 'Explore 2–3 and 2–3–4 trees',
    title: 'How different trees are built',
    intro:
      'Start with the structural rule. Child count, key order and balance describe different properties of a tree.',
    families: [
      [
        'General rooted tree',
        'A node may have several children. Folder R can contain X, Y and Z. TRA Tree represents the first child and the next sibling.',
      ],
      [
        'Binary tree',
        'A node has up to two children with distinct left and right roles. An example is the expression tree for (2 + 3) × 4.',
      ],
      [
        'BST — search tree',
        'Every key on the left is smaller than the node key, and every key on the right is larger. Search follows one branch. This lesson stores each key once.',
      ],
      [
        'AVL',
        'At every node, the two subtree heights differ by at most 1. Rotations restore balance after updates. Search and updates take O(log n).',
      ],
      [
        'Red-black tree',
        'The root and missing-child leaves are black. Red nodes have black children, and every path to a missing child contains the same number of black nodes. Recolouring and rotations maintain O(log n) height.',
      ],
      [
        'Binary heap',
        'In a min-heap the parent is no greater than its children. Levels fill from left to right. The root minimum is available in O(1), and restoring the heap after deletion takes O(log n).',
      ],
      [
        '2–3, 2–3–4, B-tree and B+ tree',
        'Each node holds several keys and directs searches among several children. All leaves have the same depth. B+ keeps records in linked leaves for range access.',
      ],
      [
        'Trie — prefix tree',
        'Paths follow characters of a key. car and cat share the prefix ca. Word endings have their own markers. Search depends on key length.',
      ],
      [
        'Segment tree',
        'A node stores an aggregate for a range, such as a sum. Range queries and point updates take O(log n), construction takes O(n).',
      ],
    ],
    nodeTitle: 'Inside one node',
    general: 'General tree',
    binary: 'Binary tree',
    generalNote:
      'R has three children X, Y and Z. firstChild points to X, then nextSibling links X → Y → Z. All three have parent R.',
    binaryNote:
      'TRA BTreeNode exposes the value with getElement(), children with getLeftChild() and getRightChild(), and the parent with getParent(). null marks a missing child.',
    terms:
      'R with leaves X, Y and Z has size 4 and height 1 edge. R has depth 0 and X has depth 1. A subtree includes its root and all descendants. Empty-tree height is −1 and leaf height is 0.',
    shapes:
      'A full binary tree has 0 or 2 children per node. A perfect tree has leaves at the same depth and two children at every internal node. In a complete tree, every level except the last is full, and the last fills from left to right without gaps. A degenerate tree forms a chain.',
    bstTitle: 'BST — follow one branch',
    rule: 'At every node, all keys in its left subtree are smaller and all keys in its right subtree are larger. Inserting an existing key preserves the tree.',
    preset: 'Initial tree',
    presets: {
      branching: 'Branching · 4, 2, 6, 1, 3, 5, 7',
      chain: 'Chain · 1, 2, 3, 4, 5, 6, 7',
      singleChild: 'One child · 4, 2, 6, 5',
      empty: 'Empty tree',
    },
    operations: {
      search: 'Search',
      insert: 'Insert',
      delete: 'Delete',
      min: 'Minimum',
      max: 'Maximum',
    },
    key: 'Key',
    height: 'Height',
    visits: 'Node visits',
    empty: 'Empty tree',
    drawing: 'Binary search tree state',
    events: {
      start: 'Start with the initial tree. Search begins at its root.',
      visit: 'Visit the highlighted node and compare keys.',
      visitExtreme:
        'Follow the extreme links. Choose the left child for the minimum and the right child for the maximum.',
      left: 'The requested key is smaller. Continue into the left subtree.',
      right: 'The requested key is larger. Continue into the right subtree.',
      found: 'Reached the requested node. Its value appears inside the circle.',
      missing: 'Reached null. No matching node exists.',
      duplicate: 'The key already exists. No extra node is added.',
      inserted: 'Create a new node at the missing child link. Other links remain in place.',
      successor:
        'To delete a node with two children, find the minimum of its right subtree, its successor.',
      copy: 'Copy the successor key into the target node. The next step removes the original successor node.',
      removedSuccessor:
        'Remove the original successor node and let its right child take its place. The BST rule is restored.',
      removed: 'Remove the leaf. Its parent link is now null.',
      emptied: 'Remove the last node. The root is now null and the tree is empty.',
      promoted: 'The only child takes the place of the deleted node.',
    },
    deletion:
      'Try deleting leaf 1, node 6 in the one-child example, and root 4 in the branching tree with two children. An absent key leaves the tree unchanged.',
    complexity:
      'Search, insertion, deletion and extreme keys take O(h + 1) time for height h. Searching for 7 visits 3 nodes in the branching example and 7 in the chain. An ordinary BST may reach height n − 1 and O(n) work.',
    stack:
      'Iterative search uses O(1) extra space. The recursive Java insertion and deletion use O(h + 1) stack space. The counter shows visits in the chosen operation.',
    compare: 'Compare searching for 7 on the same keys',
    compareNote:
      'Branching tree · height 2 · 3 visits. Chain · height 6 · 7 visits. Insertion order determines the shape of an ordinary BST.',
    code: 'Java example with TRA nodes',
    codeNote:
      'These teaching methods maintain a BST on TRA BTreeNode<Integer>. The file includes search, insertion, minimum, maximum and deletion. Run with traj.jar from the existing course kit.',
    download: 'Download TraBstLesson.java',
    heapLink: 'Explore the heap',
    filesLink: 'Explore B-trees',
  },
  fi: {
    multiwayLink: 'Siirry 2–3- ja 2–3–4-puihin',
    title: 'Miten erilaiset puut rakentuvat',
    intro:
      'Aloita rakenteen säännöstä. Lasten määrä, avainten järjestys ja tasapaino kuvaavat puun eri ominaisuuksia.',
    families: [
      [
        'Yleinen juurellinen puu',
        'Solmulla voi olla useita lapsia. Kansio R voi sisältää kansiot X, Y ja Z. TRA Tree käyttää ensimmäisen lapsen ja seuraavan sisaruksen viitteitä.',
      ],
      [
        'Binääripuu',
        'Solmulla on enintään kaksi lasta, vasen ja oikea. Esimerkki on lausekkeen (2 + 3) × 4 puu.',
      ],
      [
        'BST — binäärinen hakupuu',
        'Vasemmalla kaikki avaimet ovat solmun avainta pienempiä, oikealla suurempia. Haku valitsee yhden haaran. Tässä esimerkissä kukin avain tallennetaan kerran.',
      ],
      [
        'AVL',
        'Jokaisen solmun alipuiden korkeudet eroavat enintään yhdellä. Kierrot palauttavat tasapainon muutosten jälkeen. Haku ja muutokset vievät O(log n) aikaa.',
      ],
      [
        'Punamusta puu',
        'Juuri ja puuttuvat lapset ovat mustia. Punaisen solmun lapset ovat mustia, ja kaikilla poluilla puuttuviin lapsiin on yhtä monta mustaa solmua. Värinvaihdot ja kierrot ylläpitävät O(log n) korkeutta.',
      ],
      [
        'Binäärikeko',
        'Minimikeossa vanhempi on enintään lastensa suuruinen. Tasot täyttyvät vasemmalta oikealle. Juuren minimi saadaan ajassa O(1), poistamisen jälkeinen korjaus vie O(log n).',
      ],
      [
        '2–3-, 2–3–4-, B- ja B+ puut',
        'Solmussa on useita avaimia ja lapsia. Kaikki lehdet ovat samalla syvyydellä. B+ säilyttää tietueet linkitetyissä lehdissä aluehakuja varten.',
      ],
      [
        'Trie — etuliitepuu',
        'Polku seuraa avaimen merkkejä. car ja cat jakavat etuliitteen ca. Sanan loppu merkitään erikseen. Haku riippuu avaimen pituudesta.',
      ],
      [
        'Segmenttipuu',
        'Solmu tallentaa välin koostetiedon, kuten summan. Välikysely ja yhden alkion päivitys vievät O(log n), rakentaminen O(n).',
      ],
    ],
    nodeTitle: 'Mitä yksi solmu sisältää',
    general: 'Yleinen puu',
    binary: 'Binääripuu',
    generalNote:
      'R:n lapset ovat X, Y ja Z. firstChild viittaa X:ään, ja nextSibling yhdistää X → Y → Z. Kaikkien kolmen vanhempi on R.',
    binaryNote:
      'TRA BTreeNode tarjoaa arvon getElement()-metodilla, lapset getLeftChild()- ja getRightChild()-metodeilla sekä vanhemman getParent()-metodilla. null merkitsee puuttuvaa lasta.',
    terms:
      'R sekä lehdet X, Y ja Z muodostavat neljän solmun puun, jonka korkeus on 1 kaari. R:n syvyys on 0 ja X:n syvyys 1. Alipuu sisältää juurensa ja kaikki jälkeläiset. Tyhjän puun korkeus on −1 ja lehden 0.',
    shapes:
      'Täydessä binääripuussa jokaisella solmulla on 0 tai 2 lasta. Täydellisessä puussa lehdet ovat samalla syvyydellä ja sisäsolmuilla on kaksi lasta. Lähes täydellisessä puussa kaikki tasot viimeistä lukuun ottamatta ovat täynnä, ja viimeinen täyttyy vasemmalta oikealle ilman aukkoja. Vinoutunut puu voi muodostaa ketjun.',
    bstTitle: 'BST — seuraa yhtä haaraa',
    rule: 'Jokaisen solmun vasemman alipuun avaimet ovat pienempiä ja oikean suurempia. Olemassa olevan avaimen lisäys säilyttää puun ennallaan.',
    preset: 'Alkupuu',
    presets: {
      branching: 'Haarautuva · 4, 2, 6, 1, 3, 5, 7',
      chain: 'Ketju · 1, 2, 3, 4, 5, 6, 7',
      singleChild: 'Yksi lapsi · 4, 2, 6, 5',
      empty: 'Tyhjä puu',
    },
    operations: {
      search: 'Haku',
      insert: 'Lisäys',
      delete: 'Poisto',
      min: 'Minimi',
      max: 'Maksimi',
    },
    key: 'Avain',
    height: 'Korkeus',
    visits: 'Solmukäynnit',
    empty: 'Tyhjä puu',
    drawing: 'Binäärisen hakupuun tila',
    events: {
      start: 'Aloita alkupuusta. Haku alkaa juuresta.',
      visit: 'Käy korostetussa solmussa ja vertaa avaimia.',
      visitExtreme: 'Seuraa reunimmaisia viitteitä. Minimi löytyy vasemmalta ja maksimi oikealta.',
      left: 'Haettava avain on pienempi. Jatka vasempaan alipuuhun.',
      right: 'Haettava avain on suurempi. Jatka oikeaan alipuuhun.',
      found: 'Saavutit haetun solmun. Sen arvo näkyy ympyrässä.',
      missing: 'Saavutit null-viitteen. Sopivaa solmua ei ole.',
      duplicate: 'Avain on jo puussa. Uutta solmua ei lisätä.',
      inserted: 'Luo uusi solmu puuttuvan lapsen kohdalle. Muut viitteet säilyvät.',
      successor: 'Kahden lapsen solmua poistettaessa etsitään oikean alipuun minimi eli seuraaja.',
      copy: 'Kopioi seuraajan avain kohdesolmuun. Seuraava askel poistaa alkuperäisen seuraajasolmun.',
      removedSuccessor:
        'Poista alkuperäinen seuraajasolmu. Sen oikea lapsi tulee tilalle. BST-sääntö on palautettu.',
      removed: 'Poista lehti. Vanhemman viite on nyt null.',
      emptied: 'Poista viimeinen solmu. Juuri on nyt null ja puu on tyhjä.',
      promoted: 'Poistettavan solmun ainoa lapsi tulee sen paikalle.',
    },
    deletion:
      'Kokeile poistaa lehti 1, solmu 6 yhden lapsen esimerkistä ja juuri 4 haarautuvasta puusta. Puuttuvan avaimen poisto säilyttää puun.',
    complexity:
      'Haku, lisäys, poisto ja ääriarvot vievät O(h + 1) aikaa korkeudella h. Avaimen 7 haku käy haarautuvassa puussa 3 solmussa ja ketjussa 7 solmussa. Tavallisen BST:n korkeus voi olla n − 1 ja työmäärä O(n).',
    stack:
      'Iteratiivinen haku tarvitsee O(1) lisätilaa. Java-esimerkin rekursiivinen lisäys ja poisto käyttävät O(h + 1) pinotilaa. Laskuri näyttää valitun operaation solmukäynnit.',
    compare: 'Vertaa avaimen 7 hakua samoilla avaimilla',
    compareNote:
      'Haarautuva puu · korkeus 2 · 3 käyntiä. Ketju · korkeus 6 · 7 käyntiä. Lisäysjärjestys määrää tavallisen BST:n muodon.',
    code: 'Java-esimerkki TRA-solmuilla',
    codeNote:
      'Opetusmetodit ylläpitävät BST-sääntöä TRA BTreeNode<Integer> -solmuilla. Tiedosto sisältää haun, lisäyksen, minimin, maksimin ja poiston. Käytä ajossa nykyisen kurssipaketin traj.jar-tiedostoa.',
    download: 'Lataa TraBstLesson.java',
    heapLink: 'Tutustu kekoon',
    filesLink: 'Tutustu B-puihin',
  },
}
