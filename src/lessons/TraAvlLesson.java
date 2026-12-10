import fi.uef.cs.tra.BTreeNode;
import java.util.IdentityHashMap;
import java.util.Map;

/** AVL over TRA nodes. Cached heights are separate metadata. Java 11+ and traj.jar. */
public class TraAvlLesson {
    private final Map<BTreeNode<Integer>, Integer> heights = new IdentityHashMap<>();

    private int height(BTreeNode<Integer> node) {
        return node == null ? -1 : heights.get(node);
    }

    private int balance(BTreeNode<Integer> node) {
        return node == null ? 0 : height(node.getLeftChild()) - height(node.getRightChild());
    }

    private void update(BTreeNode<Integer> node) {
        heights.put(node, 1 + Math.max(height(node.getLeftChild()), height(node.getRightChild())));
    }

    private BTreeNode<Integer> rotateLeft(BTreeNode<Integer> node) {
        BTreeNode<Integer> top = node.getRightChild();
        BTreeNode<Integer> middle = top.getLeftChild();
        node.removeRightChild();
        top.removeLeftChild();
        if (middle != null) node.setRightChild(middle);
        top.setLeftChild(node);
        update(node);
        update(top);
        return top;
    }

    private BTreeNode<Integer> rotateRight(BTreeNode<Integer> node) {
        BTreeNode<Integer> top = node.getLeftChild();
        BTreeNode<Integer> middle = top.getRightChild();
        node.removeLeftChild();
        top.removeRightChild();
        if (middle != null) node.setLeftChild(middle);
        top.setRightChild(node);
        update(node);
        update(top);
        return top;
    }

    private BTreeNode<Integer> rebalance(BTreeNode<Integer> node) {
        update(node);
        if (balance(node) > 1) {
            if (balance(node.getLeftChild()) < 0) node.setLeftChild(rotateLeft(node.getLeftChild()));
            return rotateRight(node);
        }
        if (balance(node) < -1) {
            if (balance(node.getRightChild()) > 0) node.setRightChild(rotateRight(node.getRightChild()));
            return rotateLeft(node);
        }
        return node;
    }

    public BTreeNode<Integer> insert(BTreeNode<Integer> node, int key) {
        if (node == null) {
            BTreeNode<Integer> added = new BTreeNode<>(key);
            heights.put(added, 0);
            return added;
        }
        if (key < node.getElement()) node.setLeftChild(insert(node.getLeftChild(), key));
        else if (key > node.getElement()) node.setRightChild(insert(node.getRightChild(), key));
        else return node;
        return rebalance(node);
    }

    public BTreeNode<Integer> delete(BTreeNode<Integer> node, int key) {
        if (node == null) return null;
        if (key < node.getElement()) deleteLeft(node, key);
        else if (key > node.getElement()) deleteRight(node, key);
        else if (node.getLeftChild() == null || node.getRightChild() == null) {
            BTreeNode<Integer> child = node.getLeftChild() != null ? node.getLeftChild() : node.getRightChild();
            node.removeLeftChild();
            node.removeRightChild();
            heights.remove(node);
            if (child != null) child.setParent(null);
            return child;
        } else {
            BTreeNode<Integer> successor = node.getRightChild();
            while (successor.getLeftChild() != null) successor = successor.getLeftChild();
            node.setElement(successor.getElement());
            deleteRight(node, successor.getElement());
        }
        return rebalance(node);
    }

    private void deleteLeft(BTreeNode<Integer> node, int key) {
        BTreeNode<Integer> child = node.getLeftChild();
        node.removeLeftChild();
        child = delete(child, key);
        if (child != null) node.setLeftChild(child);
    }

    private void deleteRight(BTreeNode<Integer> node, int key) {
        BTreeNode<Integer> child = node.getRightChild();
        node.removeRightChild();
        child = delete(child, key);
        if (child != null) node.setRightChild(child);
    }

    public static String shape(BTreeNode<Integer> node) {
        return node == null ? "." : node.getElement() + "(" + shape(node.getLeftChild()) + "," + shape(node.getRightChild()) + ")";
    }

    public static void main(String[] args) {
        TraAvlLesson avl = new TraAvlLesson();
        BTreeNode<Integer> root = null;
        if (!args[0].isEmpty()) {
            for (String value : args[0].split(",")) root = avl.insert(root, Integer.parseInt(value));
        }
        int key = Integer.parseInt(args[2]);
        root = args[1].equals("insert") ? avl.insert(root, key) : avl.delete(root, key);
        if (root != null) root.setParent(null);
        System.out.println(shape(root));
    }
}
