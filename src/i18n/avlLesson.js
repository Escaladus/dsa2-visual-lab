export const avlTranslations = {
  ru: {
    title: 'AVL — как дерево сохраняет баланс',
    intro:
      'AVL сохраняет правило BST и ограничивает разницу высот детей каждого узла. Высота пустого поддерева −1, листа 0. BF = h(left) − h(right). После завершения операции BF каждого узла равен −1, 0 или 1.',
    metadata:
      'Под узлом показаны сохранённая высота h и фактор баланса BF. Высоты пересчитываются снизу вверх при возврате из рекурсивных вызовов. Промежуточный кадр может показывать ещё не обновлённую высоту родителя.',
    preset: 'Пример',
    operation: 'Операция',
    insert: 'Вставка',
    delete: 'Удаление',
    key: 'Ключ',
    presets: {
      LR: 'LR · вставить 20 в [30, 10]',
      LL: 'LL · вставить 10 в [30, 20]',
      RR: 'RR · вставить 30 в [10, 20]',
      RL: 'RL · вставить 20 в [10, 30]',
      deletion: 'Удаление · убрать 40',
      deepDelete: 'Удаление · пройти к предкам',
      sorted: 'Вставка по порядку · 1…7',
      empty: 'Пустое дерево',
    },
    height: 'Высота дерева',
    rotations: 'Повороты',
    visits: 'Посещения',
    invariant: 'Порядок ключей IN',
    events: {
      start: 'Исходное AVL-дерево уже сбалансировано. Выполним выбранную операцию.',
      visit: 'Сравниваем ключ с выделенным узлом и выбираем ветку по правилу BST.',
      inserted: 'Создан новый лист высоты 0. Возвращаемся к его предкам.',
      height: 'Пересчитана высота выделенного узла по высотам его детей.',
      balanced: 'Фактор баланса этого узла в пределах −1…1. Продолжаем возврат к родителю.',
      unbalanced: 'Узел вышел за пределы −1…1. Случай {pattern} определяет нужные повороты.',
      rotateLeft:
        'Левый поворот поднимает правого ребёнка. Его левое поддерево становится правым поддеревом прежнего корня. Высоты обновлены сначала у нижнего узла, затем у нового корня.',
      rotateRight:
        'Правый поворот поднимает левого ребёнка. Его правое поддерево становится левым поддеревом прежнего корня. Высоты обновлены снизу вверх.',
      successor: 'При удалении узла с двумя детьми ищем минимум его правого поддерева.',
      copy: 'Переносим ключ преемника. Далее удаляем прежний узел преемника и проверяем баланс предков.',
      removed:
        'Удалён узел с нулём или одним ребёнком. Ребёнок занимает его место. Проверяем высоты предков.',
      duplicate: 'Ключ уже существует. Повторный узел не добавляется.',
      missing: 'Достигли null. Такого ключа в дереве нет.',
      done: 'Операция завершена. Высоты обновлены, правило BST и баланс AVL восстановлены.',
    },
    cases: 'Как выбрать поворот',
    rules:
      'При BF > 1 и BF левого ребёнка ≥ 0 применяется правый поворот (LL). Если BF левого ребёнка < 0, сначала левый у ребёнка, затем правый у узла (LR). При BF < −1 правила зеркальны (RR и RL). Нулевой BF ребёнка тоже учитывается при удалении.',
    preserve:
      'Следи за IN-порядком под рисунком. Поворот меняет связи и корень поддерева, сохраняя порядок ключей. Двойной поворот показан двумя отдельными шагами.',
    deletionNote:
      'После удаления высота поддерева может уменьшиться. Поэтому проверка продолжается до корня и иногда требует нескольких исправлений. Выбери пример удаления и следи за возвратом к предкам.',
    comparison: 'Одинаковые ключи · обычное BST и AVL',
    bst: 'BST · вставка 1…7',
    avl: 'AVL · вставка 1…7',
    compareNote:
      'Поиск 7 посещает 7 узлов в BST и 3 в AVL. Обычное BST выросло в цепочку высоты 6, AVL имеет высоту 2.',
    complexity:
      'AVL гарантирует высоту O(log n). Поиск, вставка и удаление занимают O(log n). Один поворот меняет постоянное число ссылок и занимает O(1). Высота каждого узла хранится, поэтому её обновление тоже O(1). Рекурсивные изменения используют O(log n) стека, метаданные высот — O(n) памяти.',
    source: 'Java на узлах TRA',
    sourceNote:
      'Это учебная реализация AVL поверх BTreeNode<Integer>. Высоты хранятся во внешнем IdentityHashMap, связанном с конкретными узлами. Для запуска нужен traj.jar.',
    download: 'Скачать TraAvlLesson.java',
    empty: 'Пустое дерево',
  },
  en: {
    title: 'AVL — keeping the tree balanced',
    intro:
      'AVL maintains the BST ordering and limits the difference between child subtree heights at every node. Empty-subtree height is −1 and leaf height is 0. BF = h(left) − h(right). After an operation finishes, every BF is −1, 0 or 1.',
    metadata:
      'Below each node are its cached height h and balance factor BF. Heights update from the bottom up as recursive calls return. An intermediate frame may show a parent whose height is still awaiting its update.',
    preset: 'Example',
    operation: 'Operation',
    insert: 'Insert',
    delete: 'Delete',
    key: 'Key',
    presets: {
      LR: 'LR · insert 20 into [30, 10]',
      LL: 'LL · insert 10 into [30, 20]',
      RR: 'RR · insert 30 into [10, 20]',
      RL: 'RL · insert 20 into [10, 30]',
      deletion: 'Deletion · remove 40',
      deepDelete: 'Deletion · revisit ancestors',
      sorted: 'Ordered insertion · 1…7',
      empty: 'Empty tree',
    },
    height: 'Tree height',
    rotations: 'Rotations',
    visits: 'Visits',
    invariant: 'IN key order',
    events: {
      start: 'The initial AVL tree is balanced. Perform the selected operation.',
      visit: 'Compare the key with the highlighted node and choose a branch using BST ordering.',
      inserted: 'A new leaf has height 0. Return towards its ancestors.',
      height: 'Recompute the highlighted node’s height from its children’s heights.',
      balanced: 'This node’s balance factor is within −1…1. Continue returning to its parent.',
      unbalanced: 'The node is outside −1…1. Case {pattern} determines the rotations.',
      rotateLeft:
        'A left rotation raises the right child. Its left subtree becomes the old root’s right subtree. Update the lower node’s height before the new root’s.',
      rotateRight:
        'A right rotation raises the left child. Its right subtree becomes the old root’s left subtree. Update heights from bottom to top.',
      successor: 'To delete a node with two children, find the minimum in its right subtree.',
      copy: 'Copy the successor key. Next remove the original successor node and check ancestor balance.',
      removed:
        'Remove a node with at most one child. Its child takes its place. Check ancestor heights.',
      duplicate: 'The key already exists. No extra node is added.',
      missing: 'Reached null. The key is absent.',
      done: 'The operation is complete. Cached heights, BST ordering and AVL balance are restored.',
    },
    cases: 'Choosing the rotation',
    rules:
      'For BF > 1 with left-child BF ≥ 0, rotate right (LL). If left-child BF < 0, rotate the child left and then the node right (LR). For BF < −1, apply the mirrored rules (RR and RL). A child BF of zero matters during deletion too.',
    preserve:
      'Watch the IN order below the drawing. A rotation changes links and the subtree root while preserving key order. Double rotations have two separate steps.',
    deletionNote:
      'Deletion can reduce subtree height. Continue checking ancestors up to the root, sometimes repairing more than one subtree. Select a deletion example and follow the return towards the ancestors.',
    comparison: 'Same keys · ordinary BST and AVL',
    bst: 'BST · insert 1…7',
    avl: 'AVL · insert 1…7',
    compareNote:
      'Searching for 7 visits 7 nodes in the BST and 3 in the AVL. The ordinary BST is a chain of height 6; the AVL has height 2.',
    complexity:
      'AVL guarantees O(log n) height. Search, insertion and deletion take O(log n). A rotation changes a constant number of links in O(1). Caching each node’s height makes height updates O(1) too. Recursive updates use O(log n) stack space and height metadata uses O(n) space.',
    source: 'Java with TRA nodes',
    sourceNote:
      'This teaching AVL implementation uses BTreeNode<Integer>. An external IdentityHashMap associates cached heights with actual nodes. Run with traj.jar.',
    download: 'Download TraAvlLesson.java',
    empty: 'Empty tree',
  },
  fi: {
    title: 'AVL — puun tasapainon ylläpito',
    intro:
      'AVL säilyttää BST:n avainjärjestyksen ja rajoittaa lapsialipuiden korkeuseroa jokaisessa solmussa. Tyhjän alipuun korkeus on −1 ja lehden 0. BF = h(left) − h(right). Operaation päätyttyä jokaisen solmun BF on −1, 0 tai 1.',
    metadata:
      'Solmun alla näkyvät tallennettu korkeus h ja tasapainokerroin BF. Korkeudet päivitetään alhaalta ylöspäin rekursion palatessa. Välivaiheessa vanhemman korkeuden päivitys voi vielä odottaa.',
    preset: 'Esimerkki',
    operation: 'Operaatio',
    insert: 'Lisäys',
    delete: 'Poisto',
    key: 'Avain',
    presets: {
      LR: 'LR · lisää 20 puuhun [30, 10]',
      LL: 'LL · lisää 10 puuhun [30, 20]',
      RR: 'RR · lisää 30 puuhun [10, 20]',
      RL: 'RL · lisää 20 puuhun [10, 30]',
      deletion: 'Poisto · poista 40',
      deepDelete: 'Poisto · tarkista esi-isät',
      sorted: 'Lisäys järjestyksessä · 1…7',
      empty: 'Tyhjä puu',
    },
    height: 'Puun korkeus',
    rotations: 'Kierrot',
    visits: 'Käynnit',
    invariant: 'Avainten IN-järjestys',
    events: {
      start: 'Alkupuu on tasapainoinen AVL-puu. Suorita valittu operaatio.',
      visit: 'Vertaa avainta korostettuun solmuun ja valitse haara BST-säännöllä.',
      inserted: 'Uuden lehden korkeus on 0. Palaa kohti esi-isiä.',
      height: 'Päivitä korostetun solmun korkeus sen lasten korkeuksista.',
      balanced: 'Solmun tasapainokerroin on välillä −1…1. Jatka paluuta vanhempaan.',
      unbalanced: 'Solmu ylittää välin −1…1. Tapaus {pattern} määrää tarvittavat kierrot.',
      rotateLeft:
        'Vasen kierto nostaa oikean lapsen. Sen vasen alipuu siirtyy vanhan juuren oikeaksi alipuuksi. Päivitä alemman solmun korkeus ennen uuden juuren korkeutta.',
      rotateRight:
        'Oikea kierto nostaa vasemman lapsen. Sen oikea alipuu siirtyy vanhan juuren vasemmaksi alipuuksi. Päivitä korkeudet alhaalta ylöspäin.',
      successor: 'Kahden lapsen solmua poistettaessa etsitään oikean alipuun minimi.',
      copy: 'Kopioi seuraajan avain. Poista sitten alkuperäinen seuraajasolmu ja tarkista esi-isien tasapaino.',
      removed:
        'Poista solmu, jolla on enintään yksi lapsi. Lapsi tulee sen paikalle. Tarkista esi-isien korkeudet.',
      duplicate: 'Avain on jo puussa. Uutta solmua ei lisätä.',
      missing: 'Saavutit null-viitteen. Avainta ei ole.',
      done: 'Operaatio on valmis. Korkeudet, BST-järjestys ja AVL-tasapaino on palautettu.',
    },
    cases: 'Kierron valinta',
    rules:
      'Kun BF > 1 ja vasemman lapsen BF ≥ 0, kierrä oikealle (LL). Jos vasemman lapsen BF < 0, kierrä ensin lasta vasemmalle ja sitten solmua oikealle (LR). Kun BF < −1, käytä peilikuvana samoja sääntöjä (RR ja RL). Poistossa myös lapsen BF = 0 on huomioitava.',
    preserve:
      'Seuraa IN-järjestystä kuvan alla. Kierto muuttaa viitteitä ja alipuun juurta säilyttäen avainjärjestyksen. Kaksoiskierto esitetään kahtena askeleena.',
    deletionNote:
      'Poisto voi pienentää alipuun korkeutta. Tarkistusta jatketaan juureen asti, ja useampi alipuu voi tarvita korjauksen. Valitse poistoesimerkki ja seuraa paluuta esi-isiin.',
    comparison: 'Samat avaimet · tavallinen BST ja AVL',
    bst: 'BST · lisää 1…7',
    avl: 'AVL · lisää 1…7',
    compareNote:
      'Avaimen 7 haku käy BST:ssä 7 solmussa ja AVL:ssä 3 solmussa. Tavallinen BST on ketju, jonka korkeus on 6. AVL:n korkeus on 2.',
    complexity:
      'AVL takaa korkeuden O(log n). Haku, lisäys ja poisto vievät O(log n) aikaa. Kierto muuttaa vakion määrän viitteitä ajassa O(1). Tallennetun korkeuden päivitys vie myös O(1). Rekursiiviset muutokset käyttävät O(log n) pinotilaa ja korkeustiedot O(n) tilaa.',
    source: 'Java TRA-solmuilla',
    sourceNote:
      'Opetustoteutus käyttää BTreeNode<Integer>-solmuja. Ulkoinen IdentityHashMap yhdistää tallennetut korkeudet oikeisiin solmuihin. Aja traj.jar-tiedoston kanssa.',
    download: 'Lataa TraAvlLesson.java',
    empty: 'Tyhjä puu',
  },
}
