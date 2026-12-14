import fi.uef.cs.tra.BTreeNode;

/** Classic red-black tree. Node adds a colour to a TRA BTreeNode<Integer>.
 * Missing children are black NIL leaves, represented by null in TRA links.
 * Java 11+ and traj.jar are required. Keys are unique.
 */
public class TraRedBlackLesson {
    public static class Node extends BTreeNode<Integer> {
        boolean red = true;
        Node(int key) { super(key); }
    }

    private final Node nil = new Node(0);
    public Node root = nil;

    public TraRedBlackLesson() { nil.red = false; }

    private Node left(Node n) {
        return n == nil || n.getLeftChild() == null ? nil : (Node) n.getLeftChild();
    }
    private Node right(Node n) {
        return n == nil || n.getRightChild() == null ? nil : (Node) n.getRightChild();
    }
    private Node parent(Node n) {
        return n.getParent() == null ? nil : (Node) n.getParent();
    }
    private void setLeft(Node n, Node child) {
        n.setLeftChild(child == nil ? (BTreeNode<Integer>) null : child);
    }
    private void setRight(Node n, Node child) {
        n.setRightChild(child == nil ? (BTreeNode<Integer>) null : child);
    }
    private void setParent(Node n, Node p) { n.setParent(p == nil ? null : p); }
    private void colour(Node n, boolean red) { if (n != nil) n.red = red; }

    private void rotate(Node n, boolean toLeft) {
        Node top = toLeft ? right(n) : left(n);
        Node p = parent(n);
        if (toLeft) {
            setRight(n, left(top));
        } else {
            setLeft(n, right(top));
        }
        setParent(top, p);
        if (p == nil) root = top;
        else if (n == left(p)) setLeft(p, top);
        else setRight(p, top);
        if (toLeft) setLeft(top, n);
        else setRight(top, n);
    }

    public void insert(int key) {
        Node p = nil;
        Node n = root;
        while (n != nil) {
            p = n;
            if (key == n.getElement()) return;
            n = key < n.getElement() ? left(n) : right(n);
        }
        n = new Node(key);
        setParent(n, p);
        if (p == nil) root = n;
        else if (key < p.getElement()) setLeft(p, n);
        else setRight(p, n);
        while (parent(n).red) {
            boolean onLeft = parent(n) == left(parent(parent(n)));
            Node uncle = onLeft ? right(parent(parent(n))) : left(parent(parent(n)));
            if (uncle.red) {
                colour(parent(n), false);
                colour(uncle, false);
                colour(parent(parent(n)), true);
                n = parent(parent(n));
            } else {
                boolean inner = onLeft ? n == right(parent(n)) : n == left(parent(n));
                if (inner) {
                    n = parent(n);
                    rotate(n, onLeft);
                }
                colour(parent(n), false);
                colour(parent(parent(n)), true);
                rotate(parent(parent(n)), !onLeft);
            }
        }
        colour(root, false);
    }

    private void transplant(Node old, Node replacement) {
        Node p = parent(old);
        if (p == nil) root = replacement;
        else if (old == left(p)) setLeft(p, replacement);
        else setRight(p, replacement);
        setParent(replacement, p);
    }

    public void delete(int key) {
        Node n = root;
        while (n != nil && n.getElement() != key) n = key < n.getElement() ? left(n) : right(n);
        if (n == nil) return;
        Node moved = n;
        boolean wasRed = moved.red;
        Node replacement;
        if (left(n) == nil) {
            replacement = right(n);
            transplant(n, replacement);
        } else if (right(n) == nil) {
            replacement = left(n);
            transplant(n, replacement);
        } else {
            moved = right(n);
            while (left(moved) != nil) moved = left(moved);
            wasRed = moved.red;
            replacement = right(moved);
            if (parent(moved) == n) setParent(replacement, moved);
            else {
                transplant(moved, right(moved));
                setRight(moved, right(n));
            }
            transplant(n, moved);
            setLeft(moved, left(n));
            moved.red = n.red;
        }
        if (!wasRed) fixDeletion(replacement);
    }

    private void fixDeletion(Node n) {
        while (n != root && !n.red) {
            boolean onLeft = n == left(parent(n));
            Node sibling = onLeft ? right(parent(n)) : left(parent(n));
            if (sibling.red) {
                colour(sibling, false);
                colour(parent(n), true);
                rotate(parent(n), onLeft);
                sibling = onLeft ? right(parent(n)) : left(parent(n));
            }
            Node near = onLeft ? left(sibling) : right(sibling);
            Node far = onLeft ? right(sibling) : left(sibling);
            if (!near.red && !far.red) {
                colour(sibling, true);
                n = parent(n);
            } else {
                if (!far.red) {
                    colour(near, false);
                    colour(sibling, true);
                    rotate(sibling, !onLeft);
                    sibling = onLeft ? right(parent(n)) : left(parent(n));
                    far = onLeft ? right(sibling) : left(sibling);
                }
                colour(sibling, parent(n).red);
                colour(parent(n), false);
                colour(far, false);
                rotate(parent(n), onLeft);
                n = root;
            }
        }
        colour(n, false);
    }

    public String shape() { return shape(root); }
    private String shape(Node n) {
        return n == nil ? "." : n.getElement() + (n.red ? "R" : "B") + "(" + shape(left(n)) + "," + shape(right(n)) + ")";
    }

    /** Check key order, parent links, red-parent rule and equal black counts. */
    public void validate() {
        if (root != nil && (root.red || parent(root) != nil)) throw new AssertionError("root");
        validate(root, nil, Long.MIN_VALUE, Long.MAX_VALUE);
    }
    private int validate(Node n, Node p, long lo, long hi) {
        if (n == nil) return 1;
        if (parent(n) != p || n.getElement() <= lo || n.getElement() >= hi) throw new AssertionError("links/order");
        if (n.red && (left(n).red || right(n).red)) throw new AssertionError("red child");
        int a = validate(left(n), n, lo, n.getElement());
        int b = validate(right(n), n, n.getElement(), hi);
        if (a != b) throw new AssertionError("black height");
        return a + (n.red ? 0 : 1);
    }

    public static void main(String[] args) {
        TraRedBlackLesson tree = new TraRedBlackLesson();
        if (!args[0].isEmpty()) for (String value : args[0].split(",")) tree.insert(Integer.parseInt(value));
        if (args[1].equals("insert")) tree.insert(Integer.parseInt(args[2]));
        else tree.delete(Integer.parseInt(args[2]));
        tree.validate();
        System.out.println(tree.shape());
    }
}
