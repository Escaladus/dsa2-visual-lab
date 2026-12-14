export const rbTranslations = {
  ru: {
    title: 'Красно-чёрное дерево — баланс через цвета',
    intro:
      'Сохраняется правило BST. Корень чёрный, отсутствующие дети — чёрные листья NIL. У красного узла дети чёрные. На всех путях от любого узла до NIL одинаковое число чёрных узлов. Эти правила ограничивают высоту величиной O(log n).',
    legend:
      'Красный и чёрный — свойства узлов структуры. Подпись R/B дублирует цвет. Голубая обводка отмечает текущий шаг.',
    example: 'Пример',
    operation: 'Операция',
    insert: 'Вставка',
    delete: 'Удаление',
    key: 'Ключ',
    presets: {
      recolour: 'Вставка · красный дядя',
      outer: 'Вставка · одна ротация',
      inner: 'Вставка · две ротации',
      mirrored: 'Вставка · зеркальный случай',
      redLeaf: 'Удаление · красный лист',
      blackLeaf: 'Удаление · чёрный лист',
      twoChildren: 'Удаление · два ребёнка',
      propagation: 'Удаление · перенос дефицита',
      nearChild: 'Удаление · красный ближний ребёнок',
      redSibling: 'Удаление · красный брат',
      empty: 'Пустое дерево',
    },
    events: {
      start: 'Исходное дерево соблюдает все правила. Выполним выбранную операцию.',
      visit: 'Идём по правилу BST, сравнивая ключи в выделенном узле.',
      inserted:
        'Новый узел красный. Добавление красного листа сохраняет число чёрных узлов на путях, но может создать пару красный родитель — красный ребёнок.',
      redUncle:
        'Дядя красный. Родителя и дядю делаем чёрными, дедушку — красным. Проверка продолжается у дедушки.',
      inner:
        'Дядя чёрный, узел стоит во внутреннем изгибе. Первый поворот у родителя превращает изгиб в прямую цепочку.',
      outer:
        'Дядя чёрный, цепочка направлена наружу. Перекрашиваем родителя и дедушку перед поворотом у дедушки.',
      rotateLeft:
        'Левый поворот поднимает правого ребёнка и переносит его левое поддерево. IN-порядок ключей сохраняется.',
      rotateRight:
        'Правый поворот поднимает левого ребёнка и переносит его правое поддерево. IN-порядок ключей сохраняется.',
      rootBlack: 'Корень окрашен в чёрный. Вставка завершила восстановление свойств.',
      found:
        'Найден узел для удаления. Смотрим на детей и цвет узла, который физически покинет своё прежнее место.',
      successor:
        'При двух детях ищем преемника — минимум правого поддерева. Он займёт место удаляемого узла и получит его цвет.',
      removedRed: 'Удалённый с прежнего места узел был красным. Чёрная высота путей сохранена.',
      removedBlack:
        'Узел, покинувший прежнее место, был чёрным. На месте замены нужно восстановить одну недостающую чёрную единицу.',
      deficit:
        'Смотрим на брата позиции с дефицитом и его детей. Дефицит может находиться у узла или у пустого листа NIL.',
      redSibling:
        'Брат красный. Перекрашиваем его и родителя, затем поворачиваем родителя. Получим случай с чёрным братом.',
      pushDeficit:
        'Брат и оба его ребёнка чёрные. Красим брата в красный и переносим дефицит к родителю.',
      nearRed:
        'Брат чёрный, ближний ребёнок красный, дальний чёрный. Поворот у брата подготовит красного дальнего ребёнка.',
      farRed:
        'У чёрного брата дальний ребёнок красный. Переносим цвет родителя брату, черним родителя и дальнего ребёнка, затем поворачиваем родителя.',
      absorbed:
        'Дефицит дошёл до корня или красного узла. Окрашивание этой позиции в чёрный завершает восстановление.',
      duplicate: 'Ключ уже существует. Новая вершина не добавляется.',
      missing: 'Достигли NIL. Ключ отсутствует, дерево сохраняется.',
      done: 'Операция завершена. Корень чёрный, красных пар нет, чёрные высоты путей равны.',
    },
    showNil: 'Показать чёрные листья NIL',
    height: 'Высота',
    rotations: 'Повороты',
    blackHeight: 'Чёрных узлов до NIL',
    intermediate: 'Промежуточный шаг',
    blackNote:
      'Счётчик включает текущий корень и завершающий NIL. Во время исправления пути могут временно отличаться.',
    deficit: 'Позиция с дефицитом',
    root: 'корень',
    left: 'слева от',
    right: 'справа от',
    deficitNote:
      '«Двойной чёрный» — способ учёта недостающей чёрной единицы при удалении. Маркер показывает позицию в алгоритме.',
    family: 'Родитель, дедушка, дядя и брат',
    familyNote:
      'Для вставки дядя — второй ребёнок дедушки. Для удаления брат — второй ребёнок родителя позиции с дефицитом. Ближний ребёнок брата направлен к дефициту, дальний — от него. Левые и правые случаи зеркальны.',
    comparison: 'Те же ключи · BST, AVL и красно-чёрное дерево',
    compareNote:
      'Во все три дерева вставлены ключи 1…7 в одном порядке. Под каждым рисунком показаны фактическая высота и число посещений при поиске 7.',
    headings: ['BST', 'AVL', 'Красно-чёрное'],
    visits: 'Поиск 7',
    tradeoffs:
      'Обычное BST может иметь высоту n − 1. AVL строже ограничивает высоты поддеревьев и хранит высоты узлов. Красно-чёрное дерево хранит цвет и поддерживает равенство чёрных высот. AVL и красно-чёрное дерево гарантируют O(log n) для поиска, вставки и удаления. Конкретное число поворотов зависит от операции и входа.',
    uses: 'BST удобно для изучения правила поиска. AVL подходит, когда важны небольшая высота и частые поиски. Красно-чёрное дерево подходит для упорядоченных множеств и словарей с поиском и изменениями.',
    memory:
      'Поворот меняет постоянное число ссылок за O(1). Этот вариант использует ссылки на родителей и итеративное восстановление с O(1) рабочей памятью. Узлы и их цвета занимают O(n) памяти.',
    source: 'Java-пример на узлах TRA',
    sourceNote:
      'Учебный Node расширяет BTreeNode<Integer> полем red. Чёрный NIL используется алгоритмом, а отсутствующие дети в реальных ссылках TRA представлены null. Для запуска нужен traj.jar.',
    download: 'Скачать TraRedBlackLesson.java',
    empty: 'Пустое дерево',
    order: 'IN-порядок',
  },
  en: {
    title: 'Red-black tree — balancing through colours',
    intro:
      'BST ordering still holds. The root is black and missing children are black NIL leaves. A red node has black children. All paths from any node to NIL contain the same number of black nodes. These rules bound the height by O(log n).',
    legend:
      'Red and black are structural node properties. R/B labels repeat the colour. A blue outline marks the current step.',
    example: 'Example',
    operation: 'Operation',
    insert: 'Insert',
    delete: 'Delete',
    key: 'Key',
    presets: {
      recolour: 'Insert · red uncle',
      outer: 'Insert · one rotation',
      inner: 'Insert · two rotations',
      mirrored: 'Insert · mirrored case',
      redLeaf: 'Delete · red leaf',
      blackLeaf: 'Delete · black leaf',
      twoChildren: 'Delete · two children',
      propagation: 'Delete · propagate deficit',
      nearChild: 'Delete · red near child',
      redSibling: 'Delete · red sibling',
      empty: 'Empty tree',
    },
    events: {
      start: 'The initial tree satisfies all rules. Perform the selected operation.',
      visit: 'Follow BST ordering by comparing keys at the highlighted node.',
      inserted:
        'A new node is red. Adding a red leaf preserves black path counts but may create a red parent with a red child.',
      redUncle:
        'The uncle is red. Colour the parent and uncle black and the grandparent red. Continue checking at the grandparent.',
      inner:
        'The uncle is black and the node makes an inner bend. First rotate at the parent to turn the bend into an outer chain.',
      outer:
        'The uncle is black and the chain points outwards. Recolour the parent and grandparent before rotating at the grandparent.',
      rotateLeft:
        'A left rotation raises the right child and moves its left subtree. IN key order is preserved.',
      rotateRight:
        'A right rotation raises the left child and moves its right subtree. IN key order is preserved.',
      rootBlack: 'Colour the root black to finish insertion repair.',
      found:
        'Found the node to delete. Inspect its children and the colour of the node that will leave its old position.',
      successor:
        'For two children, find the successor, the right subtree minimum. It takes the target position and its colour.',
      removedRed: 'The node leaving its old position was red. Black path counts are preserved.',
      removedBlack:
        'The node leaving its old position was black. Restore one missing black unit at the replacement position.',
      deficit:
        'Inspect the deficit position’s sibling and its children. The deficit can be at a node or at a missing NIL leaf.',
      redSibling:
        'The sibling is red. Recolour it and the parent, then rotate the parent to obtain a black sibling.',
      pushDeficit:
        'The sibling and both children are black. Colour the sibling red and move the deficit up to the parent.',
      nearRed:
        'The black sibling has a red near child and a black far child. A rotation at the sibling prepares a red far child.',
      farRed:
        'The black sibling has a red far child. Transfer the parent colour to the sibling, blacken the parent and far child, then rotate the parent.',
      absorbed:
        'The deficit reaches the root or a red node. Blackening this position finishes the repair.',
      duplicate: 'The key already exists. No extra node is added.',
      missing: 'Reached NIL. The key is absent and the tree is preserved.',
      done: 'The operation is complete. The root is black, no red pairs remain, and all black path counts agree.',
    },
    showNil: 'Show black NIL leaves',
    height: 'Height',
    rotations: 'Rotations',
    blackHeight: 'Black nodes to NIL',
    intermediate: 'Intermediate step',
    blackNote:
      'The count includes the current root and the final NIL. Paths can temporarily differ while repairs are in progress.',
    deficit: 'Deficit position',
    root: 'root',
    left: 'left of',
    right: 'right of',
    deficitNote:
      '“Double black” accounts for a missing black unit during deletion. The marker identifies an algorithm position.',
    family: 'Parent, grandparent, uncle and sibling',
    familyNote:
      'For insertion, the uncle is the grandparent’s other child. For deletion, the sibling is the other child of the deficit position’s parent. The sibling’s near child faces the deficit and the far child faces away. Left and right cases mirror each other.',
    comparison: 'Same keys · BST, AVL and red-black tree',
    compareNote:
      'All three trees receive keys 1…7 in the same order. Each drawing reports its actual height and the visits needed to search for 7.',
    headings: ['BST', 'AVL', 'Red-black'],
    visits: 'Search for 7',
    tradeoffs:
      'An ordinary BST can reach height n − 1. AVL more tightly restricts subtree heights and stores node heights. A red-black tree stores colours and maintains equal black path counts. Both AVL and red-black trees guarantee O(log n) search, insertion and deletion. Rotation counts depend on the operation and input.',
    uses: 'BST illustrates search ordering. AVL suits frequent searches where a small height matters. Red-black trees suit ordered sets and dictionaries supporting searches and updates.',
    memory:
      'A rotation changes a constant number of links in O(1). This version uses parent links and iterative repair with O(1) working space. Nodes and colours take O(n) space.',
    source: 'Java example with TRA nodes',
    sourceNote:
      'The teaching Node extends BTreeNode<Integer> with a red field. The algorithm uses black NIL, while actual missing TRA children are represented by null. Run with traj.jar.',
    download: 'Download TraRedBlackLesson.java',
    empty: 'Empty tree',
    order: 'IN order',
  },
  fi: {
    title: 'Punamusta puu — tasapaino värien avulla',
    intro:
      'BST:n avainjärjestys säilyy. Juuri on musta, ja puuttuvat lapset ovat mustia NIL-lehtiä. Punaisen solmun lapset ovat mustia. Kaikilla poluilla mistä tahansa solmusta NIL-lehtiin on sama määrä mustia solmuja. Säännöt rajoittavat korkeuden arvoon O(log n).',
    legend:
      'Punainen ja musta ovat solmun rakenteellisia ominaisuuksia. R/B-merkinnät toistavat värin. Sininen reunus osoittaa nykyisen askeleen.',
    example: 'Esimerkki',
    operation: 'Operaatio',
    insert: 'Lisäys',
    delete: 'Poisto',
    key: 'Avain',
    presets: {
      recolour: 'Lisäys · punainen setä',
      outer: 'Lisäys · yksi kierto',
      inner: 'Lisäys · kaksi kiertoa',
      mirrored: 'Lisäys · peilitapaus',
      redLeaf: 'Poisto · punainen lehti',
      blackLeaf: 'Poisto · musta lehti',
      twoChildren: 'Poisto · kaksi lasta',
      propagation: 'Poisto · vajauksen siirto',
      nearChild: 'Poisto · punainen lähempi lapsi',
      redSibling: 'Poisto · punainen sisarus',
      empty: 'Tyhjä puu',
    },
    events: {
      start: 'Alkupuu täyttää kaikki säännöt. Suorita valittu operaatio.',
      visit: 'Vertaa avaimia korostetussa solmussa ja seuraa BST-järjestystä.',
      inserted:
        'Uusi solmu on punainen. Punaisen lehden lisäys säilyttää mustien solmujen määrän, mutta punainen vanhempi voi saada punaisen lapsen.',
      redUncle:
        'Setä on punainen. Väritä vanhempi ja setä mustiksi ja isovanhempi punaiseksi. Jatka tarkistusta isovanhemmasta.',
      inner:
        'Setä on musta ja solmu muodostaa sisämutkan. Kierto vanhemman kohdalla muuttaa mutkan ulkoketjuksi.',
      outer:
        'Setä on musta ja ketju suuntautuu ulospäin. Vaihda vanhemman ja isovanhemman värit ennen isovanhemman kiertoa.',
      rotateLeft:
        'Vasen kierto nostaa oikean lapsen ja siirtää sen vasemman alipuun. Avainten IN-järjestys säilyy.',
      rotateRight:
        'Oikea kierto nostaa vasemman lapsen ja siirtää sen oikean alipuun. Avainten IN-järjestys säilyy.',
      rootBlack: 'Väritä juuri mustaksi ja päätä lisäyksen korjaus.',
      found:
        'Poistettava solmu löytyi. Tarkista lapset ja vanhalta paikaltaan poistuvan solmun väri.',
      successor:
        'Kahden lapsen tapauksessa etsi seuraaja eli oikean alipuun minimi. Se saa kohdesolmun paikan ja värin.',
      removedRed:
        'Vanhalta paikaltaan poistuva solmu oli punainen. Mustien solmujen määrä poluilla säilyy.',
      removedBlack:
        'Vanhalta paikaltaan poistuva solmu oli musta. Korvauskohdassa täytyy palauttaa yksi puuttuva musta yksikkö.',
      deficit:
        'Tarkista vajauskohdan sisarus ja sen lapset. Vajaus voi olla solmussa tai puuttuvassa NIL-lehdessä.',
      redSibling:
        'Sisarus on punainen. Vaihda sen ja vanhemman värit ja kierrä vanhempaa, jolloin saadaan musta sisarus.',
      pushDeficit:
        'Sisarus ja molemmat lapset ovat mustia. Väritä sisarus punaiseksi ja siirrä vajaus vanhempaan.',
      nearRed:
        'Mustan sisaruksen lähellä oleva lapsi on punainen ja kauempi musta. Kierto sisaruksen kohdalla valmistaa punaisen kauemman lapsen.',
      farRed:
        'Mustan sisaruksen kauempi lapsi on punainen. Siirrä vanhemman väri sisarukselle, väritä vanhempi ja kauempi lapsi mustiksi ja kierrä vanhempaa.',
      absorbed:
        'Vajaus saavuttaa juuren tai punaisen solmun. Kohdan väritys mustaksi päättää korjauksen.',
      duplicate: 'Avain on jo puussa. Uutta solmua ei lisätä.',
      missing: 'Saavutit NIL-lehden. Avain puuttuu ja puu säilyy.',
      done: 'Operaatio on valmis. Juuri on musta, punaisia pareja ei ole ja mustien solmujen määrät ovat samat.',
    },
    showNil: 'Näytä mustat NIL-lehdet',
    height: 'Korkeus',
    rotations: 'Kierrot',
    blackHeight: 'Mustat solmut NIL-lehteen',
    intermediate: 'Välivaihe',
    blackNote:
      'Laskenta sisältää nykyisen juuren ja päättävän NIL-lehden. Korjauksen aikana polkujen määrät voivat hetkellisesti erota.',
    deficit: 'Vajauskohta',
    root: 'juuri',
    left: 'vasemmalla solmusta',
    right: 'oikealla solmusta',
    deficitNote:
      '”Kaksoismusta” kuvaa poistossa puuttuvan mustan yksikön kirjanpitoa. Merkki osoittaa algoritmin käsittelemän paikan.',
    family: 'Vanhempi, isovanhempi, setä ja sisarus',
    familyNote:
      'Lisäyksessä setä on isovanhemman toinen lapsi. Poistossa sisarus on vajauskohdan vanhemman toinen lapsi. Sisaruksen lähempi lapsi on vajauksen puolella, kauempi vastakkaisella puolella. Vasen ja oikea tapaus ovat peilikuvia.',
    comparison: 'Samat avaimet · BST, AVL ja punamusta puu',
    compareNote:
      'Kaikkiin kolmeen lisätään avaimet 1…7 samassa järjestyksessä. Kuvan alla näkyvät korkeus ja avaimen 7 haun solmukäynnit.',
    headings: ['BST', 'AVL', 'Punamusta'],
    visits: 'Avaimen 7 haku',
    tradeoffs:
      'Tavallisen BST:n korkeus voi olla n − 1. AVL rajoittaa alipuiden korkeuksia tiukemmin ja tallentaa korkeudet. Punamusta puu tallentaa värit ja ylläpitää samaa mustien solmujen määrää poluilla. Molemmat takaavat O(log n) haun, lisäyksen ja poiston. Kiertojen määrä riippuu operaatiosta ja syötteestä.',
    uses: 'BST havainnollistaa avainjärjestystä. AVL sopii toistuviin hakuihin, joissa pieni korkeus on tärkeä. Punamusta puu sopii järjestettyihin joukkoihin ja sanakirjoihin, joissa tehdään hakuja ja muutoksia.',
    memory:
      'Kierto muuttaa vakion määrän viitteitä ajassa O(1). Tämä toteutus käyttää vanhempiviitteitä ja iteratiivista korjausta O(1) työtilalla. Solmut ja värit vievät O(n) tilaa.',
    source: 'Java-esimerkki TRA-solmuilla',
    sourceNote:
      'Opetuksen Node laajentaa BTreeNode<Integer>-luokkaa red-kentällä. Algoritmi käyttää mustaa NIL-lehteä, ja todelliset puuttuvat TRA-lapset ovat null-viitteitä. Aja traj.jar-tiedoston kanssa.',
    download: 'Lataa TraRedBlackLesson.java',
    empty: 'Tyhjä puu',
    order: 'IN-järjestys',
  },
}
