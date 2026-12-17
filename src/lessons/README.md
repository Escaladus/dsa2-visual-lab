# Supplementary heap and multiway tree examples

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

## 2–3 and 2–3–4 trees

`MultiwayTreeLesson.java` is a standalone Java 11+ teaching implementation. Its `Node` stores sorted integer keys and a list of child references. This supplements the course's binary TRA nodes. Search and insertion are supported; each distinct key is stored once.

```sh
javac MultiwayTreeLesson.java
java MultiwayTreeLesson 23 10,20 insert 30
java MultiwayTreeLesson 234 10,20,30 insert 40
java MultiwayTreeLesson 23 10,20,30 search 25
java MultiwayTreeLesson 234 "" search 10
```

Arguments are tree type (`23` or `234`), **previous insertion order** as CSV (or an empty string), operation (`search` or `insert`), and target key. Output is the boolean result, final shape, and the number of splits in the target operation. Splits used to construct the initial tree are excluded. Search returns whether the key exists. Insertion returns false for an existing key and leaves the shape unchanged. Calling `validate()` checks key order, node capacity, child counts and equal real-leaf depth.

Insertion repairs overflow bottom up. A temporary 3-key node in a 2–3 tree splits into two single-key nodes and promotes its middle key. A temporary 4-key node in a 2–3–4 tree promotes its third key, leaving two keys on the left and one on the right. Child references are partitioned at the same boundary. A parent overflow propagates upward; splitting a root creates a new root. Top-down splitting is a different valid variant and may produce different shapes.

Every nonempty node holds 1–2 keys (`23`) or 1–3 (`234`). An internal node has one more child than keys; a real leaf contains keys and no children. Leaves have equal depth. Height counts edges: a leaf has height 0 and an empty tree -1. Search and insertion take O(log n) time for n keys; storage is O(n), iterative search uses O(1) working space and recursive insertion O(log n) stack space. CLI setup, validation and shape printing are separate from those operation bounds.

The website's split preview keeps the existing tree intact. Actual promotion updates both parts and parent links in one snapshot, preserving all keys. Overflow may be visible only while insertion is in progress. The visual input accepts integers from -99 to 99; the standalone Java file accepts the full `int` range.
