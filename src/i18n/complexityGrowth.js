export const complexityGrowthTranslations = {
  ru: {
    title: 'Что измеряет временная сложность',
    intro:
      'Сложность описывает, как растёт работа алгоритма с размером входа. На графике условные единицы работы, например итерации цикла или сравнения. Высота линии показывает рост по выбранной формуле.',
    graph:
      'График роста условной работы с линейными осями. Значения для выбранного n приведены в таблице.',
    work: 'Условная работа',
    input: 'Размер входа n',
    sample: 'Выбрать n на графике',
    classes: 'Классы для сравнения',
    base: 'Основные',
    rapid: 'С 2ⁿ и n! (до n = 16)',
    cropped:
      'Быстрые кривые продолжаются выше {limit} единиц. Таблица показывает их значения для выбранного n, в том числе за верхней границей графика.',
    guide: 'Выбери n на графике или ползунком. Нажми класс, чтобы скрыть или показать его линию.',
    takeaway:
      'При удвоении n линейная работа удваивается, квадратичная вырастает в четыре раза, а постоянная остаётся прежней. Так можно сравнить рост независимо от скорости компьютера.',
    rapidRows: [
      ['O(2ⁿ)', 'Экспоненциальная', 'Число подмножеств'],
      ['O(n!)', 'Факториальная', 'Число перестановок'],
    ],
  },
  en: {
    title: 'What time complexity measures',
    intro:
      'Complexity describes how an algorithm’s work grows with input size. The chart uses illustrative units of work such as loop iterations or comparisons. Each line shows the growth of its formula.',
    graph:
      'Chart of growth on linear axes. The table gives the illustrative work values at the selected input size.',
    work: 'Work units',
    input: 'Input size n',
    sample: 'Choose n on the chart',
    classes: 'Growth classes to compare',
    base: 'Standard',
    rapid: 'Include 2ⁿ and n! (up to n = 16)',
    cropped:
      'Faster curves continue above {limit} work units. The table includes values at the selected n that lie above the chart.',
    guide: 'Choose n on the chart or slider. Toggle a class to hide or show its line.',
    takeaway:
      'When n doubles, linear work doubles, quadratic work quadruples, and constant work stays the same. You can compare growth independently of computer speed.',
    rapidRows: [
      ['O(2ⁿ)', 'Exponential', 'Number of subsets'],
      ['O(n!)', 'Factorial', 'Number of permutations'],
    ],
  },
  fi: {
    title: 'Mitä aikavaativuus mittaa',
    intro:
      'Aikavaativuus kuvaa, miten algoritmin työmäärä kasvaa syötteen koon mukana. Kuvaajan työyksiköt voivat tarkoittaa esimerkiksi silmukan kierroksia tai vertailuja. Kukin viiva näyttää oman kaavansa kasvun.',
    graph:
      'Työmäärän kasvun kuvaaja lineaarisilla akseleilla. Taulukossa on valitun syötekoon arvot.',
    work: 'Työyksiköt',
    input: 'Syötteen koko n',
    sample: 'Valitse kuvaajan n',
    classes: 'Vertailtavat kasvuluokat',
    base: 'Perusluokat',
    rapid: 'Mukana 2ⁿ ja n! (enintään n = 16)',
    cropped:
      'Nopeammin kasvavat käyrät jatkuvat {limit} työyksikön yläpuolelle. Taulukko näyttää valitun n:n arvot myös kuvaajan ylärajan ulkopuolelta.',
    guide:
      'Valitse n kuvaajasta tai liukusäätimellä. Kasvuluokan painike näyttää tai piilottaa sen viivan.',
    takeaway:
      'Kun n kaksinkertaistuu, lineaarinen työmäärä kaksinkertaistuu, neliöllinen nelinkertaistuu ja vakio pysyy samana. Kasvua voi verrata tietokoneen nopeudesta riippumatta.',
    rapidRows: [
      ['O(2ⁿ)', 'Eksponentiaalinen', 'Osajoukkojen määrä'],
      ['O(n!)', 'Kertoma', 'Permutaatioiden määrä'],
    ],
  },
}
