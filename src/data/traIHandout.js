// Verified against the user-supplied 110-page edition, not the older public course PDF.
export const traIHandout = {
  filename: 'traI_runko.pdf',
  title: 'Tietorakenteet ja algoritmit I',
  author: 'Simo Juvaste',
  // Title-page contact + the official course page identify the author.
  authorUrl: 'https://cs.uef.fi/pages/sjuva/traI.html',
  courseUrl: 'https://moodle.uef.fi/course/view.php?id=883',
  date: '2026-11-24',
  displayDate: '24.11.2026',
  year: 2026,
  pageCount: 110,
}

// Printed page numbers equal PDF page numbers in this exact edition.
// A citation identifies related reading, not complete coverage by this website.
export const traISections = {
  overview: { section: '1–8', pages: '2–109' },
  'algorithm-design': {
    section: '1.1, 1.5',
    pages: '2–8, 20–22',
    contributor: 'Matti Nykänen (§1.5)',
  },
  complexity: { section: '1.3–1.5', pages: '10–22', contributor: 'Matti Nykänen (§1.5)' },
  adts: { section: '1.2, 2, 7.1–7.3', pages: '8–10, 22–41, 78–95' },
  'sorted-lists': { section: '2.1, 4.1, 8.1', pages: '24–32, 54–59, 98–99' },
  'list-iterator': { section: '2.1, 8.5', pages: '27–32, 107–108' },
  'sets-maps': { section: '4.1–4.3, 8.1–8.3', pages: '54–61, 98–103' },
  sets: { section: '4.1, 8.1–8.4', pages: '54–59, 98–107' },
  maps: { section: '4.2–4.3, 8.2–8.3', pages: '59–61, 99–103' },
  trees: { section: '3, 7.4, 8.4–8.5', pages: '41–52, 95–97, 105–108' },
  heap: { section: '4.5, 6.5, 8.3', pages: '62–64, 76, 103–105' },
  sorting: { section: '6, 8.3', pages: '69–77, 103–105' },
  'graph-basics': { section: '5, 8.6', pages: '65–69, 109' },
  'java-tools': { section: '2.1, 7.1, 8.5', pages: '24–32, 78–86, 107–108' },
}
