export const iteratorScenarioTranslations = {
  ru: {
    scenariosLabel: 'Сценарий обхода',
    lastReturned: 'Последний возвращённый элемент выделен',
    forwardPosition: 'Элементов пройдено',
    emptyList: 'Пустой список',
    editTarget: 'remove() и set() применяются к выделенному элементу с индексом {index}.',
    noEditTarget: 'Для remove() и set() сначала нужен успешный next() или previous().',
    scenarios: {
      insert: { tab: 'Вставка' },
      walk: {
        tab: 'Iterator',
        title: 'Обход вперёд через Iterator',
        moments: {
          start:
            'Iterable<String> предоставляет iterator(). Новый итератор готов прочитать первый элемент.',
          check: 'hasNext() проверяет наличие следующего элемента. Курсор остаётся перед A.',
          checkAgain: 'Повторный hasNext() снова возвращает true. Элемент читает только next().',
          first: 'next() возвращает A и продвигает курсор к B.',
          second: 'next() возвращает B и продвигает курсор к C.',
          third: 'next() возвращает C. Курсор достиг конца списка.',
          end: 'hasNext() возвращает false. Цикл обхода на этом заканчивается.',
        },
        note: 'Цикл for-each по Iterable получает собственный итератор и использует hasNext() и next(). Позиция на схеме условная. У Iterator нет методов индексов и движения назад.',
      },
      navigate: {
        tab: 'В обе стороны',
        title: 'Движение и границы ListIterator',
        moments: {
          start: 'listIterator(1) ставит новый курсор перед элементом с индексом 1, то есть B.',
          hasLeft: 'Слева есть A, поэтому hasPrevious() возвращает true. Курсор остаётся на месте.',
          hasRight: 'Справа есть B, поэтому hasNext() возвращает true. Курсор остаётся на месте.',
          right: 'next() читает B справа и переходит за него.',
          same: 'previous() читает тот же B слева и возвращает курсор перед ним.',
          left: 'Ещё один previous() возвращает A. Курсор теперь в начале списка.',
          beginning: 'Перед первым элементом hasPrevious() даёт false, а previousIndex() равен −1.',
          seekEnd:
            'listIterator(letters.size()) создаёт новый итератор в конце. nextIndex() равен размеру списка.',
          end: 'Справа больше нет элементов. hasNext() возвращает false.',
          empty:
            'Пустой список содержит одну позицию курсора. Индексы слева и справа равны −1 и 0.',
          emptyRight: 'В пустом списке hasNext() возвращает false.',
          emptyLeft: 'В пустом списке hasPrevious() тоже возвращает false.',
        },
      },
      edit: {
        tab: 'Изменение',
        title: 'Как remove() и set() выбирают элемент',
        moments: {
          start:
            'Курсор перед первым B. add() уже доступен, цель для remove() и set() появится после чтения.',
          first:
            'next() прочитал первый B. Из двух одинаковых значений выделен именно элемент с индексом 1.',
          removeRight:
            'remove() удалил первый B слева от курсора. Курсор сдвинулся на один индекс влево и стоит перед вторым B.',
          second: 'next() возвращает оставшийся B. Теперь он цель для set() и remove().',
          set: 'set("D") заменил выделенный B на D. Индексы курсора остались прежними, и D можно изменить или удалить.',
          left: 'previous() возвращает D. Теперь выделенный элемент справа от курсора.',
          removeLeft: 'remove() удалил D справа. Индекс курсора не изменился. Теперь справа C.',
          add: 'add("B") вставил B в промежуток и оставил курсор после него. Для remove() и set() нужен новый next() или previous().',
        },
      },
      errors: {
        tab: 'Ошибки',
        title: 'Когда Java выбрасывает исключение',
        moments: {
          start:
            'Каждый вызов attempt выполняет одну операцию и показывает имя выброшенного исключения.',
          earlyRemove: 'remove() до первого чтения вызывает IllegalStateException.',
          earlySet: 'set() до первого чтения также вызывает IllegalStateException.',
          beforeStart: 'previous() в начале вызывает NoSuchElementException. Слева нет элемента.',
          read: 'Успешный next() вернул A и сделал его доступным для remove() и set().',
          afterEnd: 'next() в конце вызывает NoSuchElementException. Справа нет элемента.',
          remove: 'remove() удаляет A. Цель для следующего удаления или замены сбрасывается.',
          repeatRemove: 'Повторный remove() без нового чтения вызывает IllegalStateException.',
          setAfterRemove:
            'После remove() вызов set() также вызывает IllegalStateException до нового чтения.',
          add: 'add() разрешён в пустой изменяемый список. Теперь он содержит A, а курсор после A.',
          removeAfterAdd: 'После add() вызов remove() требует заново прочитать элемент.',
          setAfterAdd: 'После add() вызов set() тоже требует успешного next() или previous().',
          readOnly: 'Создали новый итератор для неизменяемого списка из List.of().',
          unsupported:
            'Эта реализация не поддерживает add(). Результат — UnsupportedOperationException.',
        },
      },
    },
    representation: {
      title: 'Одна позиция курсора в ArrayList и LinkedList',
      intro:
        'Для A | B C контракт один. Конкретное состояние итератора зависит от реализации списка.',
      array:
        'В ArrayList итератор хранит индекс следующего элемента. Ячейка с индексом 1 содержит B.',
      linked:
        'В LinkedList итератор хранит ссылку на следующий узел и его индекс. next указывает на узел B, а движение использует ссылки между узлами.',
      cost: 'Полный проход LinkedList итератором занимает O(n). Повторный get(i) в цикле заново ищет узел от ближайшего края и даёт O(n²) суммарно.',
    },
    changes: {
      title: 'Изменение списка во время обхода',
      safe: 'Чтобы удалить только что прочитанный элемент из изменяемого списка, используй Iterator.remove(). Итератор согласует позицию с изменением списка.',
      direct:
        'Если после чтения A из [A, B] удалить B напрямую через ArrayList.remove(1), старый итератор устареет. В этом примере hasNext() вернёт false, а следующий next() вызовет ConcurrentModificationException.',
      contract:
        'Fail-fast помогает обнаруживать ошибки по мере возможности. Отсутствие ConcurrentModificationException не гарантирует корректный обход после прямого изменения.',
    },
    connections: {
      title: 'Два итератора в объединении и отдельные итераторы в DFS',
      union:
        'В SortedUnionExample каждый входной список имеет свой итератор и текущее прочитанное значение. Для [1, 3] и [2, 3] сначала x = 1 и y = 2. Продвигается только левый итератор. Затем x = 3 и y = 2, продвигается только правый. При x = y = 3 продвигаются оба, а 3 попадает в результат один раз.',
      dfs: 'В рекурсивном DFS каждому вызову нужен свой итератор по соседям. Когда дочерний вызов завершается, родитель продолжает обход с сохранённой позиции.',
      unionLink: 'К объединению списков',
      dfsLink: 'К рекурсивному DFS',
    },
    examples: {
      iteratorWalk: [
        'Iterator и for-each',
        'Две проверки hasNext() сохраняют позицию. for-each выполняет ещё один обход.',
        'Один полный проход ArrayList или LinkedList занимает O(n).',
      ],
      iteratorRemove: [
        'Удаление по условию',
        'Iterator.remove() безопасно удаляет оба B из изменяемого списка. Для ArrayList каждое удаление сдвигает хвост.',
        'Проход с удалениями из ArrayList может занять O(n²).',
      ],
      iteratorNavigation: [
        'Старт по индексу и смена направления',
        'next() и previous() последовательно возвращают B. Проверки в начале, в конце и в пустом списке показывают границы.',
        'Стоимость старта по индексу зависит от реализации списка.',
      ],
      iteratorEdit: [
        'Удаление и замена в двух направлениях',
        'Раздельные чтения выбирают первый и второй B. Удаление слева и справа меняет позицию по-разному.',
        'В ArrayList set() заменяет значение за O(1), а вставка и удаление могут стоить O(n).',
      ],
      iteratorErrors: [
        'Исключения и прямое изменение списка',
        'Короткие вызовы показывают ошибку границы, незаконное состояние, запрет операции и обнаружение прямого изменения ArrayList.',
        'Каждый пример выполняет фиксированное число операций над коротким списком.',
      ],
    },
  },
  en: {
    scenariosLabel: 'Traversal scenario',
    lastReturned: 'The last returned element is highlighted',
    forwardPosition: 'Elements passed',
    emptyList: 'Empty list',
    editTarget: 'remove() and set() act on the highlighted element at index {index}.',
    noEditTarget: 'remove() and set() require a successful next() or previous() first.',
    scenarios: {
      insert: { tab: 'Insertion' },
      walk: {
        tab: 'Iterator',
        title: 'Forward traversal with Iterator',
        moments: {
          start:
            'Iterable<String> provides iterator(). The new iterator is ready to read the first element.',
          check: 'hasNext() checks whether an element follows. The cursor stays before A.',
          checkAgain:
            'Calling hasNext() again still gives true. next() is the call that reads an element.',
          first: 'next() returns A and moves the cursor towards B.',
          second: 'next() returns B and moves the cursor towards C.',
          third: 'next() returns C. The cursor has reached the end of the list.',
          end: 'hasNext() returns false. The traversal loop ends here.',
        },
        note: 'A for-each loop over an Iterable obtains its own iterator and uses hasNext() and next(). The cursor is a visual aid. Iterator exposes no index or backward navigation methods.',
      },
      navigate: {
        tab: 'Both directions',
        title: 'ListIterator movement and boundaries',
        moments: {
          start: 'listIterator(1) creates a cursor before the element at index 1, which is B.',
          hasLeft: 'A is on the left, so hasPrevious() returns true. The cursor stays in place.',
          hasRight: 'B is on the right, so hasNext() returns true. The cursor stays in place.',
          right: 'next() reads B on the right and moves past it.',
          same: 'previous() reads that same B on the left and puts the cursor before it again.',
          left: 'Another previous() returns A. The cursor is at the start of the list.',
          beginning:
            'Before the first element, hasPrevious() returns false and previousIndex() is −1.',
          seekEnd:
            'listIterator(letters.size()) creates a new iterator at the end. nextIndex() equals the list size.',
          end: 'There are no elements to the right. hasNext() returns false.',
          empty: 'An empty list has one cursor position. The left and right indices are −1 and 0.',
          emptyRight: 'On an empty list, hasNext() returns false.',
          emptyLeft: 'On an empty list, hasPrevious() also returns false.',
        },
      },
      edit: {
        tab: 'Editing',
        title: 'How remove() and set() choose an element',
        moments: {
          start:
            'The cursor is before the first B. add() is available now. remove() and set() need a read first.',
          first:
            'next() reads the first B. Of the two equal values, the element at index 1 is highlighted.',
          removeRight:
            'remove() deletes the first B on the left. The cursor index drops by one and the cursor is before the second B.',
          second: 'next() returns the remaining B. It is now the target of set() and remove().',
          set: 'set("D") replaces the highlighted B with D. The cursor indices stay the same, and D can still be replaced or removed.',
          left: 'previous() returns D. The highlighted element is now on the right of the cursor.',
          removeLeft:
            'remove() deletes D on the right. The cursor index stays the same and C is now on the right.',
          add: 'add("B") inserts B at the gap and leaves the cursor after it. remove() and set() need a fresh next() or previous().',
        },
      },
      errors: {
        tab: 'Errors',
        title: 'When Java throws an exception',
        moments: {
          start: 'Each call to attempt tries one operation and reports the exception name.',
          earlyRemove: 'remove() before the first read throws IllegalStateException.',
          earlySet: 'set() before the first read also throws IllegalStateException.',
          beforeStart:
            'previous() at the start throws NoSuchElementException. There is no element on the left.',
          read: 'A successful next() returns A and makes it available to remove() and set().',
          afterEnd:
            'next() at the end throws NoSuchElementException. There is no element on the right.',
          remove: 'remove() deletes A and clears the target for editing.',
          repeatRemove: 'Calling remove() again without another read throws IllegalStateException.',
          setAfterRemove:
            'After remove(), set() also throws IllegalStateException until another read.',
          add: 'add() is valid on an empty mutable list. The list now holds A and the cursor is after it.',
          removeAfterAdd: 'After add(), remove() requires reading an element again.',
          setAfterAdd: 'After add(), set() also requires a successful next() or previous().',
          readOnly: 'A fresh iterator reads an unmodifiable list created with List.of().',
          unsupported: 'This implementation rejects add() with UnsupportedOperationException.',
        },
      },
    },
    representation: {
      title: 'One cursor position in ArrayList and LinkedList',
      intro:
        'The contract for A | B C is the same. The iterator stores that position differently in each list implementation.',
      array: 'In ArrayList, the iterator stores the next element index. Index 1 holds B.',
      linked:
        'In LinkedList, the iterator stores the next node reference and its index. next points at node B, and movement follows links.',
      cost: 'Traversing a LinkedList with an iterator takes O(n). A loop calling get(i) repeatedly searches from the nearer end and costs O(n²) in total.',
    },
    changes: {
      title: 'Changing a list during traversal',
      safe: 'To delete the element just read from a mutable list, use Iterator.remove(). The iterator updates its position to account for the change.',
      direct:
        'After reading A from [A, B], deleting B through ArrayList.remove(1) invalidates the old iterator. Here hasNext() returns false, and a call to next() throws ConcurrentModificationException.',
      contract:
        'Fail-fast detects mistakes on a best-effort basis. Successful calls without ConcurrentModificationException give no guarantee of a valid traversal after direct changes.',
    },
    connections: {
      title: 'Independent iterators in sorted union and DFS',
      union:
        'In SortedUnionExample each input has its own iterator and current value. For [1, 3] and [2, 3], start with x = 1 and y = 2 and advance the left iterator. At x = 3 and y = 2, advance the right iterator. At x = y = 3, advance both iterators and emit 3 once.',
      dfs: 'In recursive DFS, each call has its own neighbour iterator. After a child finishes, its parent resumes from its saved position.',
      unionLink: 'Open sorted union',
      dfsLink: 'Open recursive DFS',
    },
    examples: {
      iteratorWalk: [
        'Iterator and for-each',
        'Two hasNext() checks leave the cursor in place. for-each performs a fresh traversal.',
        'One full traversal of an ArrayList or LinkedList takes O(n).',
      ],
      iteratorRemove: [
        'Remove matching elements',
        'Iterator.remove() safely deletes both occurrences of B from the mutable list. Each ArrayList removal shifts the tail.',
        'A traversal with removals from an ArrayList can take O(n²).',
      ],
      iteratorNavigation: [
        'Indexed start and changing direction',
        'next() and previous() both return B in succession. Checks show the start, end and empty-list positions.',
        'The cost of starting at an index depends on the list implementation.',
      ],
      iteratorEdit: [
        'Remove and replace in both directions',
        'Separate reads select the first and second B. Removing to the left and right affects the cursor differently.',
        'ArrayList.set() takes O(1), while insertion and removal can take O(n).',
      ],
      iteratorErrors: [
        'Exceptions and direct changes',
        'Short calls show invalid positions, invalid states, unsupported operations and direct ArrayList changes.',
        'Each demonstration runs a fixed number of operations on a small list.',
      ],
    },
  },
  fi: {
    scenariosLabel: 'Läpikäynnin esimerkki',
    lastReturned: 'Viimeksi palautettu alkio on korostettu',
    forwardPosition: 'Ohitetut alkiot',
    emptyList: 'Tyhjä lista',
    editTarget: 'remove() ja set() kohdistuvat korostettuun alkioon indeksissä {index}.',
    noEditTarget:
      'Ennen remove()- tai set()-kutsua tarvitaan onnistunut next()- tai previous()-kutsu.',
    scenarios: {
      insert: { tab: 'Lisäys' },
      walk: {
        tab: 'Iterator',
        title: 'Eteenpäin Iteratorilla',
        moments: {
          start:
            'Iterable<String> tarjoaa iterator()-metodin. Uusi iteraattori on valmis lukemaan ensimmäisen alkion.',
          check: 'hasNext() tarkistaa, onko seuraava alkio olemassa. Kohdistin pysyy A:n edessä.',
          checkAgain: 'Toinen hasNext() palauttaa edelleen true. Alkio luetaan next()-kutsulla.',
          first: 'next() palauttaa A:n ja siirtää kohdistimen B:n eteen.',
          second: 'next() palauttaa B:n ja siirtää kohdistimen C:n eteen.',
          third: 'next() palauttaa C:n. Kohdistin on listan lopussa.',
          end: 'hasNext() palauttaa false. Läpikäyntisilmukka päättyy tähän.',
        },
        note: 'Iterable-olion for-each-silmukka saa oman iteraattorin ja käyttää hasNext()- ja next()-metodeja. Kohdistin kuvaa läpikäynnin etenemistä. Iterator ei tarjoa indeksi- tai peruutusmetodeja.',
      },
      navigate: {
        tab: 'Molempiin suuntiin',
        title: 'ListIteratorin liike ja listan rajat',
        moments: {
          start: 'listIterator(1) asettaa kohdistimen indeksissä 1 olevan alkion B eteen.',
          hasLeft:
            'Vasemmalla on A, joten hasPrevious() palauttaa true. Kohdistin pysyy paikallaan.',
          hasRight: 'Oikealla on B, joten hasNext() palauttaa true. Kohdistin pysyy paikallaan.',
          right: 'next() lukee oikealta B:n ja siirtyy sen ohi.',
          same: 'previous() lukee saman B:n vasemmalta ja palauttaa kohdistimen sen eteen.',
          left: 'Toinen previous() palauttaa A:n. Kohdistin on nyt listan alussa.',
          beginning:
            'Ennen ensimmäistä alkiota hasPrevious() palauttaa false, ja previousIndex() on −1.',
          seekEnd:
            'listIterator(letters.size()) luo uuden iteraattorin listan loppuun. nextIndex() on listan koko.',
          end: 'Oikealla ei ole alkioita. hasNext() palauttaa false.',
          empty:
            'Tyhjällä listalla on yksi kohdistimen paikka. Vasemman ja oikean puolen indeksit ovat −1 ja 0.',
          emptyRight: 'Tyhjällä listalla hasNext() palauttaa false.',
          emptyLeft: 'Tyhjällä listalla myös hasPrevious() palauttaa false.',
        },
      },
      edit: {
        tab: 'Muokkaus',
        title: 'Mihin remove() ja set() kohdistuvat',
        moments: {
          start:
            'Kohdistin on ensimmäisen B:n edessä. add() on jo käytettävissä. remove() ja set() vaativat alkion lukemisen.',
          first:
            'next() lukee ensimmäisen B:n. Samanarvoisista alkioista korostuu indeksissä 1 oleva alkio.',
          removeRight:
            'remove() poistaa ensimmäisen B:n vasemmalta. Kohdistimen indeksi pienenee yhdellä, ja kohdistin on toisen B:n edessä.',
          second: 'next() palauttaa jäljellä olevan B:n. set() ja remove() kohdistuvat nyt siihen.',
          set: 'set("D") korvaa korostetun B:n D:llä. Kohdistimen indeksit pysyvät samoina. D:n voi edelleen korvata tai poistaa.',
          left: 'previous() palauttaa D:n. Korostettu alkio on nyt kohdistimen oikealla puolella.',
          removeLeft:
            'remove() poistaa D:n oikealta. Kohdistimen indeksi pysyy samana, ja oikealla on nyt C.',
          add: 'add("B") lisää B:n väliin ja jättää kohdistimen sen jälkeen. remove() ja set() vaativat uuden next()- tai previous()-kutsun.',
        },
      },
      errors: {
        tab: 'Virheet',
        title: 'Milloin Java heittää poikkeuksen',
        moments: {
          start: 'Jokainen attempt-kutsu kokeilee yhtä toimintoa ja näyttää poikkeuksen nimen.',
          earlyRemove:
            'remove() ennen ensimmäistä lukua aiheuttaa IllegalStateException-poikkeuksen.',
          earlySet:
            'Myös set() ennen ensimmäistä lukua aiheuttaa IllegalStateException-poikkeuksen.',
          beforeStart:
            'previous() listan alussa aiheuttaa NoSuchElementException-poikkeuksen. Vasemmalla ei ole alkiota.',
          read: 'Onnistunut next() palauttaa A:n. remove() ja set() voivat nyt kohdistua siihen.',
          afterEnd:
            'next() listan lopussa aiheuttaa NoSuchElementException-poikkeuksen. Oikealla ei ole alkiota.',
          remove: 'remove() poistaa A:n ja nollaa muokkauksen kohteen.',
          repeatRemove:
            'Toinen remove() ilman uutta lukua aiheuttaa IllegalStateException-poikkeuksen.',
          setAfterRemove:
            'remove()-kutsun jälkeen myös set() aiheuttaa IllegalStateException-poikkeuksen ennen uutta lukua.',
          add: 'add() toimii tyhjällä muokattavalla listalla. Listalla on nyt A ja kohdistin on sen jälkeen.',
          removeAfterAdd: 'add()-kutsun jälkeen remove() vaatii uuden alkion lukemisen.',
          setAfterAdd:
            'add()-kutsun jälkeen myös set() vaatii onnistuneen next()- tai previous()-kutsun.',
          readOnly: 'Uusi iteraattori käy läpi List.of()-kutsulla luotua muuttumatonta listaa.',
          unsupported:
            'Tämä toteutus ei tue add()-kutsua. Seurauksena on UnsupportedOperationException.',
        },
      },
    },
    representation: {
      title: 'Sama kohdistimen paikka ArrayListissä ja LinkedListissä',
      intro: 'Paikka A | B C tarkoittaa samaa kummassakin. Toteutukset tallentavat sen eri tavoin.',
      array: 'ArrayListin iteraattori tallentaa seuraavan alkion indeksin. Indeksissä 1 on B.',
      linked:
        'LinkedListin iteraattori tallentaa seuraavan solmun viitteen ja indeksin. next viittaa solmuun B, ja iteraattori liikkuu solmujen linkkejä pitkin.',
      cost: 'LinkedListin läpikäynti iteraattorilla kestää O(n). Toistuvat get(i)-kutsut etsivät solmun uudelleen lähempää päätä, joten kokonaisaika on O(n²).',
    },
    changes: {
      title: 'Listan muuttaminen läpikäynnin aikana',
      safe: 'Poista juuri luettu alkio muokattavalta listalta Iterator.remove()-kutsulla. Iteraattori päivittää paikkansa muutoksen mukaan.',
      direct:
        'Jos A:n lukemisen jälkeen poistat B:n listalta [A, B] suoraan ArrayList.remove(1)-kutsulla, vanha iteraattori ei ole enää kelvollinen. Tässä hasNext() palauttaa false, ja next() aiheuttaa ConcurrentModificationException-poikkeuksen.',
      contract:
        'Fail-fast pyrkii havaitsemaan virheet. ConcurrentModificationException-poikkeuksen puuttuminen ei takaa oikeaa läpikäyntiä suoran muutoksen jälkeen.',
    },
    connections: {
      title: 'Omat iteraattorit listojen yhdistämisessä ja DFS:ssä',
      union:
        'SortedUnionExample käyttää kummallekin listalle omaa iteraattoria ja nykyistä arvoa. Listoilla [1, 3] ja [2, 3] aloitetaan arvoista x = 1 ja y = 2 ja siirretään vasenta iteraattoria. Kun x = 3 ja y = 2, siirretään oikeaa iteraattoria. Kun x = y = 3, molemmat siirtyvät ja 3 lisätään tulokseen kerran.',
      dfs: 'Rekursiivisessa DFS:ssä jokaisella kutsulla on oma naapuri-iteraattori. Lapsikutsun palattua kutsuja jatkaa tallennetusta kohdasta.',
      unionLink: 'Avaa listojen yhdistäminen',
      dfsLink: 'Avaa rekursiivinen DFS',
    },
    examples: {
      iteratorWalk: [
        'Iterator ja for-each',
        'Kaksi hasNext()-tarkistusta jättää kohdistimen paikalleen. for-each aloittaa uuden läpikäynnin.',
        'ArrayListin tai LinkedListin läpikäynti kestää O(n).',
      ],
      iteratorRemove: [
        'Alkioiden poistaminen ehdolla',
        'Iterator.remove() poistaa turvallisesti molemmat B:t muokattavalta listalta. ArrayListissa poisto siirtää loppupään alkioita.',
        'ArrayListin läpikäynti ja poistot voivat kestää O(n²).',
      ],
      iteratorNavigation: [
        'Aloitus indeksistä ja suunnan vaihto',
        'next() ja previous() palauttavat peräkkäin B:n. Tarkistukset näyttävät alun, lopun ja tyhjän listan.',
        'Indeksistä aloittamisen kustannus riippuu listan toteutuksesta.',
      ],
      iteratorEdit: [
        'Poisto ja korvaus molempiin suuntiin',
        'Erilliset haut valitsevat ensimmäisen ja toisen B:n. Poistot kohdistimen vasemmalta ja oikealta vaikuttavat paikkaan eri tavoin.',
        'ArrayListin set() kestää O(1), kun taas lisäys ja poisto voivat kestää O(n).',
      ],
      iteratorErrors: [
        'Poikkeukset ja suorat muutokset',
        'Lyhyet kutsut havainnollistavat listan rajat, virheelliset tilat, tukemattomat operaatiot ja ArrayListin suorat muutokset.',
        'Kukin esimerkki suorittaa vakion määrän operaatioita pienellä listalla.',
      ],
    },
  },
}
