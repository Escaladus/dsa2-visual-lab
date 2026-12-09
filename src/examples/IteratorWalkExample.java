import java.util.Iterator;
import java.util.List;

/** Iterator moves forward. Asking whether it can move leaves it in place. */
public class IteratorWalkExample {
    public static void main(String[] args) {
        List<String> letters = List.of("A", "B", "C");
        // lesson:start
        Iterable<String> source = letters;
        Iterator<String> it = source.iterator();
        boolean available = it.hasNext();
        boolean stillAvailable = it.hasNext();
        String first = it.next();
        String second = it.next();
        String third = it.next();
        boolean more = it.hasNext();
        // lesson:end

        System.out.println(List.of(available, stillAvailable, more));
        System.out.println(List.of(first, second, third));
        for (String letter : source) {
            System.out.print(letter);
        }
        System.out.println();
    }
}
