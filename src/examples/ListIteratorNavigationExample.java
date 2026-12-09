import java.util.List;
import java.util.ListIterator;

/** Visit the same element in both directions and inspect the end positions. */
public class ListIteratorNavigationExample {
    public static void main(String[] args) {
        // lesson:start
        List<String> letters = List.of("A", "B", "C");
        ListIterator<String> it = letters.listIterator(1);
        boolean hasLeft = it.hasPrevious();
        boolean hasRight = it.hasNext();
        String right = it.next();
        String same = it.previous();
        String left = it.previous();
        boolean beforeFirst = it.hasPrevious();
        it = letters.listIterator(letters.size());
        boolean afterLast = it.hasNext();
        letters = List.of();
        it = letters.listIterator();
        boolean emptyRight = it.hasNext();
        boolean emptyLeft = it.hasPrevious();
        // lesson:end

        System.out.println(List.of(right, same, left));
        System.out.println(List.of(hasLeft, hasRight, beforeFirst, afterLast, emptyRight, emptyLeft));
        System.out.println(List.of(it.previousIndex(), it.nextIndex()));
    }
}
