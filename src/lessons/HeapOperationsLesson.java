import java.util.ArrayList;
import java.util.List;

/** Array-based teaching heap, not the internal layout of TRA PriorityQueue. Java 11+. */
public class HeapOperationsLesson {
    private final List<Integer> a = new ArrayList<>();
    private final boolean min;
    private int comparisons;
    private int swaps;

    public HeapOperationsLesson(boolean min) { this.min = min; }

    // Strict priority: equal values do not swap. Each call counts one value comparison.
    private boolean better(int x, int y) {
        comparisons++;
        return min ? x < y : x > y;
    }

    private void swap(int i, int j) {
        int saved = a.get(i);
        a.set(i, a.get(j));
        a.set(j, saved);
        swaps++;
    }

    // lesson:offer:start
    public boolean offer(int value) {
        // step:offerStart
        int i = a.size();
        // step:offerAppend
        a.add(value);
        while (i > 0) {
            int parent = (i - 1) / 2;
            // step:compareUp
            if (!better(a.get(i), a.get(parent))) {
                // step:upFits
                break;
            }
            // step:swapUp
            swap(i, parent);
            i = parent;
        }
        // step:offerDone
        return true;
    }
    // lesson:offer:end

    // lesson:peek:start
    public Integer peek() {
        // step:peekStart,peekResult,peekEmpty
        return a.isEmpty() ? null : a.get(0);
    }
    // lesson:peek:end

    // lesson:poll:start
    public Integer poll() {
        // step:pollEmpty
        if (a.isEmpty()) return null;
        // step:pollStart
        int result = a.get(0);
        int last = a.remove(a.size() - 1);
        // step:pollSingle
        if (a.isEmpty()) return result;
        // step:pollReplace
        a.set(0, last);
        int i = 0;
        while (2 * i + 1 < a.size()) {
            int left = 2 * i + 1;
            int right = left + 1;
            int child = left;
            // step:chooseChild
            if (right < a.size() && better(a.get(right), a.get(left))) child = right;
            // step:compareDown
            if (!better(a.get(child), a.get(i))) {
                // step:downFits
                break;
            }
            // step:swapDown
            swap(i, child);
            i = child;
        }
        // step:pollDone
        return result;
    }
    // lesson:poll:end

    public static void main(String[] args) {
        if (args.length != 4 || !(args[0].equals("min") || args[0].equals("max"))) {
            throw new IllegalArgumentException("Usage: min|max <heap-csv-or-empty> offer|peek|poll <value>");
        }
        HeapOperationsLesson heap = new HeapOperationsLesson(args[0].equals("min"));
        if (!args[1].isEmpty()) {
            for (String value : args[1].split(",")) heap.a.add(Integer.parseInt(value));
        }
        // Input is already a heap, just like the animation's initial state.
        for (int i = 1; i < heap.a.size(); i++) {
            int p = heap.a.get((i - 1) / 2);
            int child = heap.a.get(i);
            if (heap.min ? p > child : p < child) throw new IllegalArgumentException("Invalid heap");
        }
        Object result;
        if (args[2].equals("offer")) result = heap.offer(Integer.parseInt(args[3]));
        else if (args[2].equals("peek")) result = heap.peek();
        else if (args[2].equals("poll")) result = heap.poll();
        else throw new IllegalArgumentException("Unknown operation");
        System.out.println(result);
        System.out.println(heap.a);
        System.out.println(heap.comparisons + "," + heap.swaps);
    }
}
