export const listIteratorTranslations = {
  ru: {
    topic: ['ListIterator', 'Курсор, обход и вставка в список'],
    page: {
      title: 'Как работает ListIterator',
      intro:
        'Найди «c» с помощью next() и вставь «b» перед ним. Курсор стоит в промежутке между элементами или у края списка.',
      cards: [],
    },
    title: 'Вставляем «b» в список',
    cursor: 'Курсор',
    board: 'Список с указателем позиции курсора: {position}',
    code: 'Строка Java на этом шаге',
    returned: 'Результат вызова',
    controls: 'Шаги выполнения',
    rewind: 'Предыдущий кадр',
    afterInsert: 'Что вернёт первый вызов из этой позиции',
    progress: 'Шаг {step} из {total}',
    moments: {
      start: 'Список [a, c, d]. listIterator() ставит курсор перед первым элементом.',
      afterA: 'next() возвращает «a». Ищем «c», поэтому продолжаем обход. Курсор между «a» и «c».',
      foundC:
        'next() возвращает «c». Мы нашли нужный элемент, а курсор уже справа от него. Для вставки перед «c» надо вернуться на один шаг.',
      beforeC:
        'previous() возвращает «c» и переносит курсор перед «c», в промежуток между «a» и «c». Теперь можно вставлять «b».',
      insert:
        'add("b") вставляет в этот промежуток. «c» и «d» сдвигаются вправо, а курсор остаётся перед «c», теперь между «b» и «c».',
      afterInsert:
        'Проверяем следующим вызовом next(). Он читает «c» справа от курсора и переносит курсор за «c».',
    },
    shortcut: 'Если позиция уже известна',
    shortcutNote:
      'На исходном списке listIterator(1) сразу ставит курсор перед элементом с индексом 1, то есть перед «c». После вставки next() вернёт «c», а previous() при первом движении влево вернёт «b». Для вставки нужен изменяемый список, например ArrayList.',
    link: 'Посмотреть вставку через ListIterator',
    example: [
      'Вставка в позиции курсора',
      'Цикл находит c. Вызов previous() возвращает курсор перед c, и add("b") вставляет b. После вставки next() снова читает c.',
      'В ArrayList один переход курсора занимает O(1). Поиск и вставка в середину списка занимают O(n) в худшем случае.',
    ],
  },
  en: {
    topic: ['ListIterator', 'Cursor, traversal and insertion'],
    page: {
      title: 'How ListIterator works',
      intro:
        'Find “c” with next() and insert “b” before it. The cursor sits between elements or at either end of the list.',
      cards: [],
    },
    title: 'Insert “b” into the list',
    cursor: 'Cursor',
    board: 'List and cursor position: {position}',
    code: 'Java line at this step',
    returned: 'Call result',
    controls: 'Execution steps',
    rewind: 'Previous frame',
    afterInsert: 'What the first call from here returns',
    progress: 'Step {step} of {total}',
    moments: {
      start: 'The list is [a, c, d]. listIterator() puts the cursor before the first element.',
      afterA: 'next() returns “a”. Keep looking for “c”. The cursor is between “a” and “c”.',
      foundC:
        'next() returns “c”. The target is found and the cursor is already to its right. Move back one step to insert before “c”.',
      beforeC:
        'previous() returns “c” and moves the cursor in front of it, between “a” and “c”. The gap is ready for “b”.',
      insert:
        'add("b") inserts into this gap. “c” and “d” shift right, and the cursor stays in front of “c”, now between “b” and “c”.',
      afterInsert:
        'Call next() to check. It reads “c” to the right of the cursor and moves the cursor past it.',
    },
    shortcut: 'When you already know the position',
    shortcutNote:
      'On the original list, listIterator(1) starts immediately before index 1, which holds “c”. After insertion, a first move with next() would return “c”, and a first move with previous() would return “b”. Use a mutable list, such as ArrayList, for insertion.',
    link: 'Explore insertion with ListIterator',
    example: [
      'Insert at the cursor',
      'The loop finds c. Calling previous() puts the cursor before c, and add("b") inserts b. The next() after insertion reads c again.',
      'On an ArrayList, one cursor move takes O(1). Searching and inserting in the middle both take O(n) in the worst case.',
    ],
  },
  fi: {
    topic: ['ListIterator', 'Kohdistin, läpikäynti ja lisäys'],
    page: {
      title: 'Näin ListIterator toimii',
      intro:
        'Etsi ”c” next()-kutsuilla ja lisää ”b” sen eteen. Kohdistin on alkioiden välissä tai listan jommassakummassa päässä.',
      cards: [],
    },
    title: 'Lisää ”b” listaan',
    cursor: 'Kohdistin',
    board: 'Lista ja kohdistimen paikka: {position}',
    code: 'Tämän vaiheen Java-rivi',
    returned: 'Kutsun tulos',
    controls: 'Suorituksen vaiheet',
    rewind: 'Edellinen kuva',
    afterInsert: 'Mitä ensimmäinen kutsu tästä kohdasta palauttaa',
    progress: 'Askel {step}/{total}',
    moments: {
      start: 'Lista on [a, c, d]. listIterator() asettaa kohdistimen ensimmäisen alkion eteen.',
      afterA:
        'next() palauttaa alkion ”a”. Jatkamme alkion ”c” etsimistä. Kohdistin on alkioiden ”a” ja ”c” välissä.',
      foundC:
        'next() palauttaa alkion ”c”. Kohde löytyi, ja kohdistin on jo sen oikealla puolella. Siirry askel taaksepäin, jotta voit lisätä ennen alkiota ”c”.',
      beforeC:
        'previous() palauttaa alkion ”c” ja siirtää kohdistimen sen eteen alkioiden ”a” ja ”c” väliin. Nyt voit lisätä alkion ”b”.',
      insert:
        'add("b") lisää tähän väliin. ”c” ja ”d” siirtyvät oikealle, ja kohdistin pysyy alkion ”c” edessä, nyt alkioiden ”b” ja ”c” välissä.',
      afterInsert:
        'Tarkista seuraavalla next()-kutsulla. Se lukee alkion ”c” kohdistimen oikealta puolelta ja siirtää kohdistimen sen ohi.',
    },
    shortcut: 'Kun paikka on jo tiedossa',
    shortcutNote:
      'Alkuperäisessä listassa listIterator(1) aloittaa heti indeksin 1 eli alkion ”c” edestä. Lisäyksen jälkeen ensimmäinen next() palauttaisi ”c”:n ja ensimmäinen previous() palauttaisi ”b”:n. Lisäys vaatii muokattavan listan, kuten ArrayListin.',
    link: 'Katso lisäys ListIteratorilla',
    example: [
      'Lisäys kohdistimen kohdalle',
      'Silmukka löytää alkion c. previous() siirtää kohdistimen sen eteen, ja add("b") lisää alkion b. Lisäyksen jälkeinen next() lukee alkion c uudelleen.',
      'ArrayListissa yksi kohdistimen siirto vie O(1) aikaa. Haku ja lisäys listan keskelle vievät kumpikin pahimmillaan O(n) aikaa.',
    ],
  },
}
