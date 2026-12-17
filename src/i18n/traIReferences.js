export const traIReferenceTranslations = {
  ru: {
    material: 'Материалы курса (Moodle)',
    edition: 'Редакция',
    contribution: 'Указанный в конспекте автор раздела',
    scopeTitle: 'Сверка деревьев с TRA I · Simo Juvaste',
    foundation:
      'В traI_runko.pdf (24.11.2026) основы деревьев, четыре порядка обхода, бинарный и обычный Tree разобраны в §3, стр. 41–52; представление узлов — в §7.4, стр. 95–97; AVL и реализация итераторов — в §8.4–8.5, стр. 105–108. Ссылка на конспект указывает материал для изучения; часть этих тем ещё требует отдельных уроков на сайте.',
    extensions:
      'На стр. 107 красно-чёрное, B-, 2–3 и splay-деревья перечислены без подробных алгоритмов. Наши подробные уроки красно-чёрного и 2–3/2–3–4 деревьев — дополнения. B+ и специализированные семейства также следует отличать от подробно изложенной основы TRA I.',
    emptyTree:
      'Пустое дерево TRA — существующий объект new BTree<>() или new Tree<>(), у которого getRoot() возвращает null. В учебной схеме root = null обозначает отсутствие узлов. Это не означает, что сама переменная коллекции должна быть null.',
    generalInorder:
      'Определение 3.4 на стр. 45–46 задаёт и обобщённый IN: первое дочернее поддерево → узел → остальные поддеревья. Это отдельное соглашение. Ссылку nextSibling нельзя просто считать правым ребёнком и применять бинарный IN к представлению «ребёнок — брат».',
    avlNote:
      'Сверка с Simo Juvaste, TRA I, §8.4, стр. 105–106: в конспекте правый перевес положителен, то есть баланс соответствует h(right) − h(left). Здесь явно выбрано BF = h(left) − h(right), поэтому знаки противоположны. Конспект хранит только баланс; наш учебный вариант хранит высоты и обновляет их локально за O(1), сохраняя логарифмическую сложность операций.',
    heapNote:
      'Simo Juvaste, TRA I, стр. 104–105: корень A[1], дети 2i и 2i + 1. Здесь массив начинается с 0: корень a[0], дети 2i + 1 и 2i + 2. Это одна схема с разным началом индексации.',
  },
  en: {
    material: 'Course material (Moodle)',
    edition: 'Edition',
    contribution: 'Section author credited in the handout',
    scopeTitle: 'Tree alignment with TRA I · Simo Juvaste',
    foundation:
      'traI_runko.pdf (24.11.2026) covers tree basics, four traversal orders, binary trees and general Tree in §3, pp. 41–52; node representations in §7.4, pp. 95–97; AVL and iterator implementation in §8.4–8.5, pp. 105–108. The citation identifies related reading; some of these topics still need dedicated lessons on this site.',
    extensions:
      'Page 107 lists red-black, B-, 2–3 and splay trees without detailed algorithms. Our detailed red-black and 2–3/2–3–4 lessons are supplements. B+ and specialised families should also be distinguished from the core treatment in TRA I.',
    emptyTree:
      'An empty TRA tree is an existing new BTree<>() or new Tree<>() object whose getRoot() returns null. In the teaching diagram, root = null denotes the absence of nodes. It does not mean that the collection variable itself must be null.',
    generalInorder:
      'Definition 3.4 on pp. 45–46 also defines a generalised IN: first child subtree → node → remaining subtrees. This is a separate convention. nextSibling cannot simply be treated as a right child when applying binary IN to a first-child/next-sibling representation.',
    avlNote:
      'Alignment with Simo Juvaste, TRA I, §8.4, pp. 105–106: the handout gives right-heavy nodes positive balance, corresponding to h(right) − h(left). This lesson explicitly uses BF = h(left) − h(right), reversing the signs. The handout stores balance only; our teaching variant caches heights and updates them locally in O(1), preserving logarithmic operation bounds.',
    heapNote:
      'Simo Juvaste, TRA I, pp. 104–105: root A[1], children 2i and 2i + 1. This array is zero-based: root a[0], children 2i + 1 and 2i + 2. The same layout uses a different starting index.',
  },
  fi: {
    material: 'Kurssimateriaali (Moodle)',
    edition: 'Versio',
    contribution: 'Monisteessa mainittu osion tekijä',
    scopeTitle: 'Puiden vastaavuus TRA I:een · Simo Juvaste',
    foundation:
      'traI_runko.pdf (24.11.2026) käsittelee puiden perusteet, neljä läpikäyntijärjestystä, binääripuun ja yleisen Tree-puun luvussa 3, s. 41–52; solmuesitykset kohdassa 7.4, s. 95–97; AVL:n ja iteraattorien toteutuksen kohdissa 8.4–8.5, s. 105–108. Viite osoittaa lukumateriaalia; osa aiheista tarvitsee vielä oman oppitunnin tällä sivustolla.',
    extensions:
      'Sivulla 107 mainitaan punamustat, B-, 2–3- ja splay-puut ilman yksityiskohtaisia algoritmeja. Sivustomme tarkat punamustan ja 2–3/2–3–4-puun oppitunnit ovat lisämateriaalia. Myös B+ ja erikoistuneet puuperheet on erotettava TRA I:n perusteiden käsittelystä.',
    emptyTree:
      'Tyhjä TRA-puu on olemassa oleva new BTree<>()- tai new Tree<>()-olio, jonka getRoot() palauttaa nullin. Opetuskuvan root = null tarkoittaa solmujen puuttumista. Se ei tarkoita, että itse kokoelmamuuttujan pitäisi olla null.',
    generalInorder:
      'Määritelmä 3.4 sivuilla 45–46 antaa myös yleistetyn IN-järjestyksen: ensimmäinen lapsialipuu → solmu → muut alipuut. Kyseessä on erillinen sopimus. nextSibling-viitettä ei voi vain tulkita oikeaksi lapseksi ja soveltaa binääristä IN-läpikäyntiä lapsi–sisarus-esitykseen.',
    avlNote:
      'Vertailu: Simo Juvaste, TRA I, §8.4, s. 105–106. Monisteessa oikealle painottunut solmu on positiivinen eli tasapaino vastaa h(right) − h(left). Tässä BF = h(left) − h(right), joten merkit ovat vastakkaiset. Moniste tallentaa vain tasapainon; opetusversiomme tallentaa korkeudet ja päivittää ne paikallisesti ajassa O(1), jolloin operaatioiden logaritmiset rajat säilyvät.',
    heapNote:
      'Simo Juvaste, TRA I, s. 104–105: juuri A[1], lapset 2i ja 2i + 1. Tässä indeksointi alkaa nollasta: juuri a[0], lapset 2i + 1 ja 2i + 2. Sama rakenne käyttää eri aloitusindeksiä.',
  },
}
