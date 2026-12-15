export const heapTranslations = {
  fi: {
    title: 'Tutki kekoa ja prioriteettijonoa',
    intro:
      'Valitse toiminto ja seuraa sitä askel kerrallaan tai animaationa. Puu ja taulukko esittävät samaa minimi- tai maksimikekoa.',
    value: 'Lisättävä arvo',
    offer: 'Lisää (offer)',
    peek: 'Katso juuri (peek)',
    poll: 'Poista juuri (poll)',
    tree: 'Binäärikeko puuna',
    array: 'Opetuskeon taulukko',
    queue: 'PriorityQueue',
    order: 'Poistumisjärjestys toistuvilla poll-kutsuilla',
    queueNote:
      'Esikatselu näyttää poistumisprioriteetin. Opetustaulukko ja TRA-iteraattori eivät ole lajiteltuja; yksittäisellä jonolla voi olla toinen kelvollinen sisäinen järjestys.',
    repairing:
      'Kekoehtoa palautetaan. Poistumisjärjestys näytetään, kun keko on jälleen kelvollinen.',
    invariant: 'Kekoehto voimassa',
    transient: 'Kekoehtoa korjataan',
    rule: 'Vanhemman arvo {relation} lasten arvot. Indeksistä i: vanhempi ⌊(i − 1)/2⌋ (i > 0), lapset 2i + 1 ja 2i + 2, jos ne ovat taulukossa.',
    active: 'Vertailu / korostus',
    swapping: 'Vaihdettavat alkiot',
    minimum: 'Juuren etusija-alkio',
    result: 'Palautusarvo',
    history: 'Jo poistetut arvot',
    noHistory: 'Ei vielä poistoja',
    empty: 'Keko on tyhjä',
    size: '{count}/{max} alkiota',
    timeline: 'Keko-operaation vaihe',
    cancel: 'Peruuta toiminto',
    finish: 'Loppuun',
    reset: 'Palauta esimerkki',
    clear: 'Tyhjennä keko',
    finishHint:
      'Uusi toiminto viimeistelee nykyisen heti. Peruuta toiminto palauttaa sitä edeltävän tilanteen.',
    limit: 'Visualisointiin mahtuu {max} alkiota. Poista ensin juuren alkio.',
    invalid: 'Anna kokonaisluku väliltä {min}–{max}.',
    costs:
      'Keko-operaatiot: peek O(1), poll O(log n), offer amortoidusti O(log n) taulukon kasvatus mukaan lukien. Visualisointi on rajattu 15 alkioon.',
    messages: {
      cancelled:
        'Toiminto peruttiin. Keko ja poistohistoria palautettiin sitä edeltävään tilanteeseen.',
      ready:
        'Juuri sisältää valitun järjestyksen etusija-alkion. Kokeile lisäämistä, peek- tai poll-kutsua.',
      emptyReady: 'Tyhjä keko: lisää alkio tai kokeile, mitä peek ja poll palauttavat.',
      offerStart: 'Aloitetaan offer({value}). Uusi alkio lisätään ensin taulukon loppuun.',
      offerAppend: 'Arvo {value} lisättiin indeksiin {index}, puun seuraavaan vapaaseen paikkaan.',
      compareUp: 'Verrataan lapsen arvoa {child} vanhemman arvoon {parent}.',
      upFits:
        '{child} {relation} {parent}: kekoehto täyttyy. Ylöspäin siirtämistä ei enää tarvita.',
      swapUp:
        '{child} {relation} {parent}: vaihdetaan alkiot ja jatketaan uuden alkion nostamista.',
      offerDone: 'offer on valmis: {value} on indeksissä {index} ja kekoehto pätee koko puussa.',
      peekStart: 'peek tarkastelee juurta. Taulukkoa ei muuteta.',
      peekResult: 'peek palauttaa juuren arvon {value}. Alkio pysyy keossa.',
      peekEmpty: 'Tyhjän PriorityQueuen peek palauttaa null. Jono ei muutu.',
      pollStart: 'poll poistaa juuren. Viimeinen alkio siirretään sen tilalle.',
      pollEmpty: 'Tyhjän PriorityQueuen poll palauttaa null.',
      pollSingle: 'poll palauttaa arvon {value}. Viimeinen alkio poistui, joten keko on nyt tyhjä.',
      pollReplace:
        'Poistettiin {removed}. Viimeinen arvo {value} siirrettiin juureen. Palautetaan kekoehto alaspäin.',
      chooseChild:
        'Lapsien arvot ovat {left} ja {right}. Valittu järjestys antaa etusijan arvolle {child}.',
      compareDown: 'Verrataan vanhemman arvoa {parent} valitun lapsen arvoon {child}.',
      downFits:
        '{parent} {relation} {child}: kekoehto täyttyy tässä. Alaspäin siirtäminen päättyy.',
      swapDown:
        '{parent} {relation} {child}: vaihdetaan alkiot ja jatketaan entisen vanhemman siirtämistä alaspäin.',
      pollDone: 'poll palautti arvon {value}. Jäljellä oleva keko täyttää kekoehdon.',
    },
  },
  en: {
    title: 'Explore a heap and PriorityQueue',
    intro:
      'Choose an operation, then follow it step by step or play the animation. The tree and array represent the same min-heap or max-heap.',
    value: 'Value to insert',
    offer: 'Insert (offer)',
    peek: 'Peek root (peek)',
    poll: 'Remove root (poll)',
    tree: 'Binary heap as a tree',
    array: 'Array of this teaching heap',
    queue: 'PriorityQueue',
    order: 'Removal order with repeated poll calls',
    queueNote:
      'The preview shows removal priority. The teaching array and the TRA iterator are not sorted; an individual queue may use another valid internal layout.',
    repairing: 'Restoring the heap property. Removal order is shown once the heap is valid again.',
    invariant: 'Heap property holds',
    transient: 'Restoring heap order',
    rule: 'Parent value {relation} child values. From index i: parent ⌊(i − 1)/2⌋ (i > 0), children 2i + 1 and 2i + 2 when within the array.',
    active: 'Comparison / highlight',
    swapping: 'Elements being swapped',
    minimum: 'Priority element at the root',
    result: 'Return value',
    history: 'Values already removed',
    noHistory: 'No removals yet',
    empty: 'The heap is empty',
    size: '{count}/{max} elements',
    timeline: 'Heap operation step',
    cancel: 'Undo operation',
    finish: 'Finish operation',
    reset: 'Restore example',
    clear: 'Empty the heap',
    finishHint:
      'A new operation finishes the current one immediately. Undo operation restores the state before it.',
    limit: 'The visualisation holds {max} elements. Remove the root first.',
    invalid: 'Enter an integer from {min} to {max}.',
    costs:
      'Heap operations: peek O(1), poll O(log n), offer amortised O(log n) including occasional array growth. The visualisation is limited to 15 elements.',
    messages: {
      cancelled:
        'Operation undone. The heap and removal history are restored to their previous state.',
      ready: 'The root holds the priority element for the selected order. Try offer, peek or poll.',
      emptyReady: 'The heap is empty: insert an element or try the return values of peek and poll.',
      offerStart: 'Start offer({value}). First append the new element to the array.',
      offerAppend: 'Value {value} was appended at index {index}, the next free tree position.',
      compareUp: 'Compare child value {child} with parent value {parent}.',
      upFits: '{child} {relation} {parent}: the heap property holds. No further sift-up is needed.',
      swapUp:
        '{child} {relation} {parent}: swap the elements and continue moving the new element upwards.',
      offerDone:
        'offer is complete: {value} is at index {index}, and the entire tree satisfies the heap property.',
      peekStart: 'peek looks at the root without changing the array.',
      peekResult: 'peek returns the root value {value}. The element stays in the heap.',
      peekEmpty: 'peek on an empty PriorityQueue returns null. The queue is unchanged.',
      pollStart: 'poll removes the root. Move the last element into its place.',
      pollEmpty: 'poll on an empty PriorityQueue returns null.',
      pollSingle: 'poll returns {value}. The last element was removed, so the heap is now empty.',
      pollReplace:
        'Removed {removed}. Moved the last value {value} to the root. Restore heap order by sifting down.',
      chooseChild:
        'The children are {left} and {right}. The selected order gives priority to {child}.',
      compareDown: 'Compare parent value {parent} with the chosen child value {child}.',
      downFits: '{parent} {relation} {child}: the heap property holds here. Sifting down stops.',
      swapDown:
        '{parent} {relation} {child}: swap them and continue moving the former parent downwards.',
      pollDone: 'poll returned {value}. The remaining heap satisfies the heap property.',
    },
  },
  ru: {
    title: 'Исследуй кучу и PriorityQueue',
    intro:
      'Выбери операцию и пройди её по шагам или запусти анимацию. Дерево и массив показывают одну и ту же min- или max-кучу.',
    value: 'Добавляемое значение',
    offer: 'Добавить (offer)',
    peek: 'Посмотреть корень (peek)',
    poll: 'Извлечь корень (poll)',
    tree: 'Бинарная куча как дерево',
    array: 'Массив учебной кучи',
    queue: 'PriorityQueue',
    order: 'Порядок извлечения повторными вызовами poll',
    queueNote:
      'Просмотр показывает приоритет удаления. Учебный массив и итератор TRA не отсортированы; конкретная очередь может иметь другое допустимое внутреннее расположение.',
    repairing:
      'Восстанавливаем свойство кучи. Порядок извлечения появится, когда куча снова станет корректной.',
    invariant: 'Свойство кучи выполняется',
    transient: 'Восстанавливаем порядок кучи',
    rule: 'Родитель {relation} своих детей. Для индекса i: родитель ⌊(i − 1)/2⌋ (i > 0), дети 2i + 1 и 2i + 2, если они находятся в массиве.',
    active: 'Сравнение / выделение',
    swapping: 'Обмениваемые элементы',
    minimum: 'Приоритетный элемент в корне',
    result: 'Возвращаемое значение',
    history: 'Уже извлечённые значения',
    noHistory: 'Извлечений ещё не было',
    empty: 'Куча пуста',
    size: 'Элементов: {count}/{max}',
    timeline: 'Шаг операции с кучей',
    cancel: 'Отменить действие',
    finish: 'Завершить операцию',
    reset: 'Вернуть пример',
    clear: 'Очистить кучу',
    finishHint:
      'Новая операция сразу завершит текущую. Отмена вернёт состояние перед этим действием.',
    limit: 'В визуализации помещается {max} элементов. Сначала извлеки корень.',
    invalid: 'Введи целое число от {min} до {max}.',
    costs:
      'Операции кучи: peek O(1), poll O(log n), offer амортизированно O(log n) с учётом расширения массива. Визуализация ограничена 15 элементами.',
    messages: {
      cancelled: 'Действие отменено. Куча и история извлечений возвращены к предыдущему состоянию.',
      ready:
        'В корне находится приоритетный элемент выбранного режима. Попробуй offer, peek или poll.',
      emptyReady: 'Куча пуста: добавь элемент или проверь, что возвращают peek и poll.',
      offerStart: 'Начинаем offer({value}). Сначала добавим новый элемент в конец массива.',
      offerAppend:
        'Значение {value} добавлено в индекс {index}, на следующую свободную позицию дерева.',
      compareUp: 'Сравниваем значение ребёнка {child} со значением родителя {parent}.',
      upFits: '{child} {relation} {parent}: свойство кучи выполняется. Дальнейший подъём не нужен.',
      swapUp:
        '{child} {relation} {parent}: меняем элементы местами и продолжаем поднимать новый элемент.',
      offerDone:
        'offer завершён: {value} находится в индексе {index}, всё дерево удовлетворяет свойству кучи.',
      peekStart: 'peek смотрит на корень, не изменяя массив.',
      peekResult: 'peek возвращает значение корня {value}. Элемент остаётся в куче.',
      peekEmpty: 'peek для пустой PriorityQueue возвращает null. Очередь не меняется.',
      pollStart: 'poll удаляет корень. На его место переносится последний элемент.',
      pollEmpty: 'poll для пустой PriorityQueue возвращает null.',
      pollSingle: 'poll возвращает {value}. Последний элемент удалён, теперь куча пуста.',
      pollReplace:
        'Извлекли {removed}. Последнее значение {value} перенесено в корень. Восстановим кучу просеиванием вниз.',
      chooseChild: 'Значения детей — {left} и {right}. В выбранном режиме приоритетнее {child}.',
      compareDown: 'Сравниваем значение родителя {parent} с выбранным ребёнком {child}.',
      downFits:
        '{parent} {relation} {child}: свойство кучи здесь выполняется. Просеивание вниз завершено.',
      swapDown:
        '{parent} {relation} {child}: меняем элементы и продолжаем опускать прежнего родителя.',
      pollDone: 'poll вернул {value}. Оставшаяся куча удовлетворяет своему свойству.',
    },
  },
}
