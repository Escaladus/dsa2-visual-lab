import java.util.ArrayList;
import java.util.List;

/** Bottom-up 2-3 / 2-3-4 teaching trees. Unique integer keys; Java 11+, no libraries. */
public class MultiwayTreeLesson {
    // lesson:node:start
    static final class Node {
        final List<Integer> keys = new ArrayList<>();
        final List<Node> children = new ArrayList<>();
        // A leaf has no children. An internal node has keys.size() + 1 children.
    }
    // lesson:node:end

    private Node root;
    private final int maxKeys;
    private int splits;

    public MultiwayTreeLesson(String type) {
        if (!(type.equals("23") || type.equals("234"))) throw new IllegalArgumentException("Tree type");
        maxKeys = type.equals("23") ? 2 : 3;
    }

    private int slot(Node node, int key) {
        int i = 0;
        while (i < node.keys.size() && key > node.keys.get(i)) i++;
        return i;
    }

    // lesson:search:start
    public boolean contains(int key) {
        Node node = root;
        while (node != null) {
            int i = slot(node, key);
            if (i < node.keys.size() && key == node.keys.get(i)) return true;
            if (node.children.isEmpty()) return false;
            node = node.children.get(i);
        }
        return false;
    }
    // lesson:search:end

    // lesson:insert:start
    public boolean insert(int key) {
        if (root == null) {
            root = new Node();
            root.keys.add(key);
            return true;
        }
        return insert(root, null, 0, key);
    }

    private boolean insert(Node node, Node parent, int branch, int key) {
        int i = slot(node, key);
        if (i < node.keys.size() && key == node.keys.get(i)) return false;
        if (node.children.isEmpty()) {
            node.keys.add(i, key);
        } else if (!insert(node.children.get(i), node, i, key)) {
            return false;
        }
        if (node.keys.size() > maxKeys) split(node, parent, branch);
        return true;
    }
    // lesson:insert:end

    // lesson:split:start
    private void split(Node node, Node parent, int branch) {
        int middle = node.keys.size() / 2;
        int promoted = node.keys.get(middle);
        Node right = new Node();
        right.keys.addAll(node.keys.subList(middle + 1, node.keys.size()));
        node.keys.subList(middle, node.keys.size()).clear();
        if (!node.children.isEmpty()) {
            right.children.addAll(node.children.subList(middle + 1, node.children.size()));
            node.children.subList(middle + 1, node.children.size()).clear();
        }
        if (parent == null) {
            parent = new Node();
            parent.children.add(node);
            root = parent;
        }
        parent.keys.add(branch, promoted);
        parent.children.add(branch + 1, right);
        splits++;
    }
    // lesson:split:end

    public String shape() { return shape(root); }
    private String shape(Node node) {
        if (node == null) return ".";
        StringBuilder text = new StringBuilder(node.keys.toString()).append('(');
        for (int i = 0; i < node.children.size(); i++) {
            if (i > 0) text.append(',');
            text.append(shape(node.children.get(i)));
        }
        return text.append(')').toString();
    }

    public void validate() { validate(root, Long.MIN_VALUE, Long.MAX_VALUE); }
    private int validate(Node node, long lower, long upper) {
        if (node == null) return -1;
        if (node.keys.isEmpty() || node.keys.size() > maxKeys) throw new AssertionError("capacity");
        long previous = lower;
        for (int key : node.keys) {
            if (key <= previous || key >= upper) throw new AssertionError("order");
            previous = key;
        }
        if (node.children.isEmpty()) return 0;
        if (node.children.size() != node.keys.size() + 1) throw new AssertionError("children");
        int height = -1;
        for (int i = 0; i < node.children.size(); i++) {
            int childHeight = validate(node.children.get(i), i == 0 ? lower : node.keys.get(i - 1), i == node.keys.size() ? upper : node.keys.get(i));
            if (height != -1 && childHeight != height) throw new AssertionError("leaf depth");
            height = childHeight;
        }
        return height + 1;
    }

    public static void main(String[] args) {
        if (args.length != 4) throw new IllegalArgumentException("Usage: 23|234 <insert-csv-or-empty> search|insert <key>");
        MultiwayTreeLesson tree = new MultiwayTreeLesson(args[0]);
        if (!args[1].isEmpty()) for (String value : args[1].split(",")) tree.insert(Integer.parseInt(value));
        tree.splits = 0;
        int key = Integer.parseInt(args[3]);
        boolean result;
        if (args[2].equals("insert")) result = tree.insert(key);
        else if (args[2].equals("search")) result = tree.contains(key);
        else throw new IllegalArgumentException("Operation");
        tree.validate();
        System.out.println(result);
        System.out.println(tree.shape());
        System.out.println(tree.splits);
    }
}
