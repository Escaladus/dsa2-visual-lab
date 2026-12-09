import { iteratorScenarioTranslations } from './iteratorScenarios.js'

export const listIteratorTranslations = {
  ru: {
    ...iteratorScenarioTranslations.ru,
    topic: ['Iterator и ListIterator', 'Курсор, обход и изменение списка'],
    page: {
      title: 'Iterator и ListIterator',
      intro:
        'Проследи, как Iterator читает элементы вперёд и как ListIterator движется в обе стороны и меняет список. Стрелка показывает позицию курсора между элементами.',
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
    shortcut: 'Та же вставка, если индекс уже известен',
    shortcutNote:
      'В анимации мы нашли «c» и вызвали previous(), чтобы поставить курсор перед ним (a | c d). Возьмём исходный список [a, c, d] заново. Индексы начинаются с нуля, поэтому у «c» индекс 1. Вызов listIterator(1) сразу ставит курсор в тот же промежуток.',
    shortcutResult:
      'Теперь add("b") вставляет «b» между «a» и «c». Получается тот же список [a, b, c, d], и курсор снова перед «c» (a b | c d).',
    link: 'Разобрать Iterator и ListIterator',
    example: [
      'Вставка в позиции курсора',
      'Цикл находит c. Вызов previous() возвращает курсор перед c, и add("b") вставляет b. После вставки next() снова читает c.',
      'В ArrayList один переход курсора занимает O(1). Поиск и вставка в середину списка занимают O(n) в худшем случае.',
    ],
  },
  en: {
    ...iteratorScenarioTranslations.en,
    topic: ['Iterator and ListIterator', 'Cursor, traversal and editing'],
    page: {
      title: 'Iterator and ListIterator',
      intro:
        'Follow Iterator as it reads forwards and ListIterator as it moves in both directions and edits the list. The arrow shows the cursor’s position between elements.',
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
    shortcut: 'The same insertion when the index is known',
    shortcutNote:
      'In the animation, we found “c” and called previous() to put the cursor before it (a | c d). Start again with the original list [a, c, d]. Indices start at zero, so “c” is at index 1. Calling listIterator(1) puts the cursor straight into the same gap.',
    shortcutResult:
      'Now add("b") inserts “b” between “a” and “c”. The result is the same list [a, b, c, d], with the cursor before “c” again (a b | c d).',
    link: 'Explore Iterator and ListIterator',
    example: [
      'Insert at the cursor',
      'The loop finds c. Calling previous() puts the cursor before c, and add("b") inserts b. The next() after insertion reads c again.',
      'On an ArrayList, one cursor move takes O(1). Searching and inserting in the middle both take O(n) in the worst case.',
    ],
  },
  fi: {
    ...iteratorScenarioTranslations.fi,
    topic: ['Iterator ja ListIterator', 'Kohdistin, läpikäynti ja muokkaus'],
    page: {
      title: 'Iterator ja ListIterator',
      intro:
        'Seuraa Iteratorin läpikäyntiä eteenpäin sekä ListIteratorin liikettä molempiin suuntiin ja listan muokkausta. Nuoli näyttää kohdistimen paikan alkioiden välissä.',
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
    shortcut: 'Sama lisäys, kun indeksi on tiedossa',
    shortcutNote:
      'Animaatiossa etsimme alkion ”c” ja siirsimme kohdistimen sen eteen previous()-kutsulla (a | c d). Aloitetaan uudelleen alkuperäisestä listasta [a, c, d]. Indeksit alkavat nollasta, joten alkion ”c” indeksi on 1. Kutsu listIterator(1) asettaa kohdistimen suoraan samaan väliin.',
    shortcutResult:
      'Nyt add("b") lisää alkion ”b” alkioiden ”a” ja ”c” väliin. Tuloksena on sama lista [a, b, c, d], ja kohdistin on jälleen alkion ”c” edessä (a b | c d).',
    link: 'Tutustu Iteratoriin ja ListIteratoriin',
    example: [
      'Lisäys kohdistimen kohdalle',
      'Silmukka löytää alkion c. previous() siirtää kohdistimen sen eteen, ja add("b") lisää alkion b. Lisäyksen jälkeinen next() lukee alkion c uudelleen.',
      'ArrayListissa yksi kohdistimen siirto vie O(1) aikaa. Haku ja lisäys listan keskelle vievät kumpikin pahimmillaan O(n) aikaa.',
    ],
  },
}
