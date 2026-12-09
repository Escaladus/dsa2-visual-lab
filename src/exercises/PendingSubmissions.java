import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

public class PendingSubmissions {
    // lesson:start
    static Set<String> pending(Set<String> enrolled, Set<String> submitted) {
        Set<String> result = new HashSet<>();
        // TODO
        return result;
    }
    // lesson:end

    public static void main(String[] args) {
        boolean browser = args.length > 0 && args[0].equals("--browser");
        List<Set<String>> enrolledCases = List.of(
            Set.of("Aino", "Mika", "Olli"),
            Set.of("Aino", "Olli"),
            Set.of("Mika", "Olli"),
            Set.of(),
            Set.of("Aino", "Mika"),
            Set.of()
        );
        List<Set<String>> submittedCases = List.of(
            Set.of("Mika"),
            Set.of(),
            Set.of("Mika", "Olli"),
            Set.of("Aino"),
            Set.of("Mika", "Olli"),
            Set.of()
        );
        List<Set<String>> expectedCases = List.of(
            Set.of("Aino", "Olli"),
            Set.of("Aino", "Olli"),
            Set.of(),
            Set.of(),
            Set.of("Aino"),
            Set.of()
        );

        for (int i = 0; i < enrolledCases.size(); i++) {
            Set<String> enrolled = Collections.unmodifiableSet(new HashSet<>(enrolledCases.get(i)));
            Set<String> submitted = Collections.unmodifiableSet(new HashSet<>(submittedCases.get(i)));
            Set<String> expected = expectedCases.get(i);
            String input = "enrolled = " + formatSet(enrolled) + "\nsubmitted = " + formatSet(submitted);
            Set<String> actual;
            try {
                actual = pending(enrolled, submitted);
            } catch (RuntimeException error) {
                report(browser, "exception", input, error);
                return;
            }
            if (actual == enrolled || actual == submitted) {
                report(browser, "mismatch", input, formatSet(expected), formatSet(actual) + " (input set returned)");
                return;
            }
            if (!expected.equals(actual)) {
                report(browser, "mismatch", input, formatSet(expected), formatSet(actual));
                return;
            }
        }
        report(browser, "passed", enrolledCases.size());
    }

    private static String formatSet(Set<?> values) {
        if (values == null) return "null";
        return values.stream().map(String::valueOf).sorted().collect(Collectors.joining(", ", "{", "}"));
    }

    private static void report(boolean browser, String status, Object... fields) {
        if (!browser) {
            switch (status) {
                case "passed":
                    System.out.println("Passed " + fields[0] + " tests.");
                    break;
                case "mismatch":
                    System.out.println("Input: " + fields[0]);
                    System.out.println("Expected: " + fields[1]);
                    System.out.println("Actual: " + fields[2]);
                    break;
                default:
                    System.out.println("Input: " + fields[0]);
                    System.out.println(fields[1]);
            }
            return;
        }
        StringBuilder line = new StringBuilder("DSA_JAVA_EXERCISE ").append(status);
        for (Object field : fields) {
            byte[] bytes = String.valueOf(field).getBytes(StandardCharsets.UTF_8);
            line.append(' ').append(Base64.getEncoder().encodeToString(bytes));
        }
        System.out.println("\n" + line);
    }
}
