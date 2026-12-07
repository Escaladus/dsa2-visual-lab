export const listIteratorSteps = (() => {
  const letters = ['a', 'c', 'd']
  let cursor = 0
  const steps = []

  function record(id, statement, returned = null) {
    steps.push({ id, statement, letters: [...letters], cursor, returned })
  }

  record('start', 'ListIterator<String> it = letters.listIterator();')
  record('afterA', 'String current = it.next();', letters[cursor++])
  record('foundC', 'String current = it.next();', letters[cursor++])
  record('beforeC', 'String previous = it.previous();', letters[--cursor])
  letters.splice(cursor, 0, 'b')
  cursor++
  record('insert', 'it.add("b");')
  record('afterInsert', 'String next = it.next();', letters[cursor++])
  return steps
})()
