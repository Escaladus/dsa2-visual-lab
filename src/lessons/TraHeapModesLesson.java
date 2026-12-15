import fi.uef.cs.tra.PriorityQueue;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/** Real TRA queue: duplicates and reversed priority. Java 11+ and traj.jar. */
public class TraHeapModesLesson {
    public static List<Integer> drain(boolean min, int[] values) {
        Comparator<Integer> order = min ? Comparator.naturalOrder() : Comparator.reverseOrder();
        PriorityQueue<Integer> queue = new PriorityQueue<>(11, order);
        for (int value : values) queue.offer(value);
        List<Integer> removed = new ArrayList<>();
        while (!queue.isEmpty()) removed.add(queue.poll());
        return removed;
    }

    public static void main(String[] args) {
        System.out.println(drain(true, new int[]{5, 5, 2}));
        System.out.println(drain(false, new int[]{5, 5, 2}));
    }
}
