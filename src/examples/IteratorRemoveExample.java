import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

/** Remove all matching values during a forward traversal. */
public class IteratorRemoveExample {
    public static void main(String[] args) {
        List<String> letters = new ArrayList<>(List.of("A", "B", "B", "C"));
        for (Iterator<String> it = letters.iterator(); it.hasNext(); ) {
            if ("B".equals(it.next())) {
                it.remove();
            }
        }
        System.out.println(letters);
    }
}
