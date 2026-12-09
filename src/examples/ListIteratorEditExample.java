import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

/** remove() and set() act on the element returned by next() or previous(). */
public class ListIteratorEditExample {
    public static void main(String[] args) {
        // lesson:start
        List<String> letters = new ArrayList<>(List.of("A", "B", "B", "C"));
        ListIterator<String> it = letters.listIterator(1);
        String firstB = it.next();
        it.remove();
        String secondB = it.next();
        it.set("D");
        String changed = it.previous();
        it.remove(); // After previous()
        it.add("B");
        // lesson:end

        System.out.println(List.of(firstB, secondB, changed));
        System.out.println(letters);
        System.out.println(List.of(it.previousIndex(), it.nextIndex()));
    }
}
