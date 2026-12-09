function trace(initial, operations) {
  let nextId = 0
  const cells = values => values.map(value => ({ id: nextId++, value }))
  let items = cells(initial)
  let cursor = 0
  let last = null

  return operations.map(([id, statement, operation, argument]) => {
    let returned = null
    let added = null

    switch (operation) {
      case 'reset':
        cursor = argument ?? 0
        last = null
        break
      case 'replaceList':
        items = cells(argument)
        cursor = 0
        last = null
        break
      case 'next':
        last = items[cursor++].id
        returned = items[cursor - 1].value
        break
      case 'previous':
        last = items[--cursor].id
        returned = items[cursor].value
        break
      case 'hasNext':
        returned = cursor < items.length
        break
      case 'hasPrevious':
        returned = cursor > 0
        break
      case 'remove': {
        const index = items.findIndex(item => item.id === last)
        items.splice(index, 1)
        if (index < cursor) cursor--
        last = null
        break
      }
      case 'set': {
        const index = items.findIndex(item => item.id === last)
        items[index] = { id: last, value: argument }
        break
      }
      case 'add': {
        const [item] = cells([argument])
        added = item.id
        items.splice(cursor++, 0, item)
        last = null
        break
      }
    }

    return {
      id,
      statement,
      operation,
      error: operation === 'error' ? argument : null,
      items: [...items],
      letters: items.map(item => item.value),
      cursor,
      last,
      added,
      returned,
    }
  })
}

export const listIteratorSteps = trace(
  ['a', 'c', 'd'],
  [
    ['start', 'ListIterator<String> it = letters.listIterator();', 'reset'],
    ['afterA', 'String current = it.next();', 'next'],
    ['foundC', 'String current = it.next();', 'next'],
    ['beforeC', 'String previous = it.previous();', 'previous'],
    ['insert', 'it.add("b");', 'add', 'b'],
    ['afterInsert', 'String next = it.next();', 'next'],
  ],
)

const stateError = 'IllegalStateException'
const edgeError = 'NoSuchElementException'

export const iteratorScenarios = {
  insert: { className: 'ListIteratorExample', steps: listIteratorSteps },
  walk: {
    className: 'IteratorWalkExample',
    forwardOnly: true,
    steps: trace(
      ['A', 'B', 'C'],
      [
        ['start', 'Iterator<String> it = source.iterator();', 'reset'],
        ['check', 'boolean available = it.hasNext();', 'hasNext'],
        ['checkAgain', 'boolean stillAvailable = it.hasNext();', 'hasNext'],
        ['first', 'String first = it.next();', 'next'],
        ['second', 'String second = it.next();', 'next'],
        ['third', 'String third = it.next();', 'next'],
        ['end', 'boolean more = it.hasNext();', 'hasNext'],
      ],
    ),
  },
  navigate: {
    className: 'ListIteratorNavigationExample',
    steps: trace(
      ['A', 'B', 'C'],
      [
        ['start', 'ListIterator<String> it = letters.listIterator(1);', 'reset', 1],
        ['hasLeft', 'boolean hasLeft = it.hasPrevious();', 'hasPrevious'],
        ['hasRight', 'boolean hasRight = it.hasNext();', 'hasNext'],
        ['right', 'String right = it.next();', 'next'],
        ['same', 'String same = it.previous();', 'previous'],
        ['left', 'String left = it.previous();', 'previous'],
        ['beginning', 'boolean beforeFirst = it.hasPrevious();', 'hasPrevious'],
        ['seekEnd', 'it = letters.listIterator(letters.size());', 'reset', 3],
        ['end', 'boolean afterLast = it.hasNext();', 'hasNext'],
        ['empty', 'it = letters.listIterator();', 'replaceList', []],
        ['emptyRight', 'boolean emptyRight = it.hasNext();', 'hasNext'],
        ['emptyLeft', 'boolean emptyLeft = it.hasPrevious();', 'hasPrevious'],
      ],
    ),
  },
  edit: {
    className: 'ListIteratorEditExample',
    steps: trace(
      ['A', 'B', 'B', 'C'],
      [
        ['start', 'ListIterator<String> it = letters.listIterator(1);', 'reset', 1],
        ['first', 'String firstB = it.next();', 'next'],
        ['removeRight', 'it.remove();', 'remove'],
        ['second', 'String secondB = it.next();', 'next'],
        ['set', 'it.set("D");', 'set', 'D'],
        ['left', 'String changed = it.previous();', 'previous'],
        ['removeLeft', 'it.remove(); // After previous()', 'remove'],
        ['add', 'it.add("B");', 'add', 'B'],
      ],
    ),
  },
  errors: {
    className: 'IteratorErrorsExample',
    steps: trace(
      ['A'],
      [
        ['start', 'ListIterator<String> it = letters.listIterator();', 'reset'],
        ['earlyRemove', 'String earlyRemove = attempt(it::remove);', 'error', stateError],
        ['earlySet', 'String earlySet = attempt(() -> it.set("B"));', 'error', stateError],
        ['beforeStart', 'String beforeStart = attempt(it::previous);', 'error', edgeError],
        ['read', 'String first = it.next();', 'next'],
        ['afterEnd', 'String afterEnd = attempt(it::next);', 'error', edgeError],
        ['remove', 'it.remove();', 'remove'],
        ['repeatRemove', 'String repeatRemove = attempt(it::remove);', 'error', stateError],
        [
          'setAfterRemove',
          'String setAfterRemove = attempt(() -> it.set("B"));',
          'error',
          stateError,
        ],
        ['add', 'it.add("A");', 'add', 'A'],
        ['removeAfterAdd', 'String removeAfterAdd = attempt(it::remove);', 'error', stateError],
        ['setAfterAdd', 'String setAfterAdd = attempt(() -> it.set("B"));', 'error', stateError],
        ['readOnly', 'ListIterator<String> readOnly = fixed.listIterator();', 'replaceList', ['A']],
        [
          'unsupported',
          'String unsupported = attempt(() -> readOnly.add("B"));',
          'error',
          'UnsupportedOperationException',
        ],
      ],
    ),
  },
}
