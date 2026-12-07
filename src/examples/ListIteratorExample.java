import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

/** Find "c" and insert "b" immediately before it. */
public class ListIteratorExample {
    public static void main(String[] args) {
        // lesson:start
        List<String> letters = new ArrayList<>(List.of("a", "c", "d"));
        ListIterator<String> it = letters.listIterator();
        while (it.hasNext()) {
            String current = it.next();
            if (current.equals("c")) {
                String previous = it.previous();
                it.add("b");
                String next = it.next();
                System.out.println(List.of(current, previous, next));
                break;
            }
        }
        // lesson:end

        System.out.println(letters);
    }
}
