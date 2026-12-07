import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.ListIterator;

public class PlaylistPause {
    // lesson:start
    static void insertPause(List<String> tracks) {
        ListIterator<String> it = tracks.listIterator();
        // TODO
    }
    // lesson:end

    public static void main(String[] args) {
        boolean browser = args.length > 0 && args[0].equals("--browser");
        List<List<String>> inputs = List.of(
            List.of("jazz", "rock", "rock", "pop"),
            List.of("rock", "rock", "rock"),
            List.of("rock", "jazz", "rock"),
            List.of("jazz", "pop", "pop"),
            List.of("rock"),
            List.of()
        );
        List<List<String>> expected = List.of(
            List.of("jazz", "rock", "pause", "rock", "pop"),
            List.of("rock", "pause", "rock", "rock"),
            List.of("rock", "jazz", "rock"),
            List.of("jazz", "pop", "pause", "pop"),
            List.of("rock"),
            List.of()
        );

        for (int i = 0; i < inputs.size(); i++) {
            List<String> input = inputs.get(i);
            List<String> tracks = new ArrayList<>();
            // Equal track names may be distinct String objects.
            for (String track : input) tracks.add(new String(track));
            try {
                insertPause(tracks);
            } catch (RuntimeException error) {
                report(browser, "exception", input, error);
                return;
            }
            if (!tracks.equals(expected.get(i))) {
                report(browser, "mismatch", input, expected.get(i), tracks);
                return;
            }
        }
        report(browser, "passed", inputs.size());
    }

    private static void report(boolean browser, String status, Object... fields) {
        if (!browser) {
            if (status.equals("passed")) {
                System.out.println("Passed " + fields[0] + " tests.");
            } else {
                System.out.println("Input: " + fields[0]);
                if (status.equals("mismatch")) {
                    System.out.println("Expected: " + fields[1]);
                    System.out.println("Actual: " + fields[2]);
                } else {
                    System.out.println(fields[1]);
                }
            }
            return;
        }
        StringBuilder line = new StringBuilder("DSA_PLAYLIST_PAUSE ").append(status);
        for (Object field : fields) {
            byte[] bytes = String.valueOf(field).getBytes(StandardCharsets.UTF_8);
            line.append(' ').append(Base64.getEncoder().encodeToString(bytes));
        }
        System.out.println("\n" + line);
    }
}
