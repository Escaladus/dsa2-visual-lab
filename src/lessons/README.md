# Supplementary heap examples

The Heap topic provides two independent downloads, outside the existing JDK and TRA example catalogues. Both require JDK 11 or newer.

## Array-based teaching heap

`HeapOperationsLesson.java` implements `offer`, `peek` and `poll` on an `ArrayList<Integer>`. The visualiser uses the same comparisons and swaps. This is a teaching implementation, not a reconstruction of TRA's internal array.

```sh
javac HeapOperationsLesson.java
java HeapOperationsLesson min 2,5,3,9,7,6 offer 1
java HeapOperationsLesson max 9,7,6,5,2,3 poll 0
java HeapOperationsLesson min "" peek 0
```

Arguments are mode (`min` or `max`), the initial heap in comma-separated level order (or an empty string), operation (`offer`, `peek` or `poll`) and insertion value. The fourth argument is required but unused by `peek` and `poll`. The initial array must already satisfy the chosen heap property. Output is the return value, final array, then `comparisons,swaps`.

The operations retain duplicate values and use strict priority, so equal values do not swap. The comparison counter counts only calls to `better`; the swap counter counts exchanges of two cells. Input validation, loop bounds, drawing and preview sorting are excluded. The standalone file has no 15-element visualisation limit.

`peek` is O(1); repair is O(log n). `offer` is amortised O(log n), including occasional array growth. The array takes O(n) space and iterative operations use O(1) working space. The command-line input validation scans the initial array separately.

## Actual TRA priority queues

Place the unchanged course `traj.jar` alongside `TraHeapModesLesson.java`.

```sh
javac -cp traj.jar TraHeapModesLesson.java
java -cp ".:traj.jar" TraHeapModesLesson
```

On Windows, use `;` instead of `:` in the classpath.

Expected output:

```text
[2, 5, 5]
[5, 5, 2]
```

TRA supports a constructor with an initial capacity and comparator. Natural integer order gives minimum-first removal; reverse order gives maximum-first removal. Duplicate entries are retained. The API does not promise sorted iteration, a particular internal array layout or stable removal among equal-priority objects. `null` insertions are forbidden; `peek` and `poll` return `null` on an empty queue.
