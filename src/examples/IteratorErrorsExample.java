import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.ListIterator;

/** See which operations the iterator or list rejects. */
public class IteratorErrorsExample {
    public static void main(String[] args) {
        // lesson:start
        List<String> letters = new ArrayList<>(List.of("A"));
        ListIterator<String> it = letters.listIterator();
        String earlyRemove = attempt(it::remove);
        String earlySet = attempt(() -> it.set("B"));
        String beforeStart = attempt(it::previous);
        String first = it.next();
        String afterEnd = attempt(it::next);
        it.remove();
        String repeatRemove = attempt(it::remove);
        String setAfterRemove = attempt(() -> it.set("B"));
        it.add("A");
        String removeAfterAdd = attempt(it::remove);
        String setAfterAdd = attempt(() -> it.set("B"));
        List<String> fixed = List.of("A");
        ListIterator<String> readOnly = fixed.listIterator();
        String unsupported = attempt(() -> readOnly.add("B"));
        // lesson:end

        System.out.println(List.of(earlyRemove, earlySet, beforeStart, first, afterEnd));
        System.out.println(List.of(repeatRemove, setAfterRemove, removeAfterAdd, setAfterAdd, unsupported));
        System.out.println(directChanges());
    }

    private static String attempt(Runnable operation) {
        try {
            operation.run();
            return "OK";
        } catch (RuntimeException error) {
            return error.getClass().getSimpleName();
        }
    }

    private static List<String> directChanges() {
        List<String> letters = new ArrayList<>(List.of("A", "B"));
        Iterator<String> it = letters.iterator();
        it.next();
        letters.remove(1);
        // ArrayList's hasNext() does not detect this change; next() does.
        return List.of(Boolean.toString(it.hasNext()), attempt(it::next));
    }
}
