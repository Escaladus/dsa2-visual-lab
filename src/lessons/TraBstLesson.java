import fi.uef.cs.tra.BTreeNode;

/** Integer BST with unique keys, using TRA nodes. Java 11+ and traj.jar. */
public class TraBstLesson {
    public static BTreeNode<Integer> insert(BTreeNode<Integer> node, int key) {
        if (node == null) return new BTreeNode<>(key);
        if (key < node.getElement()) node.setLeftChild(insert(node.getLeftChild(), key));
        if (key > node.getElement()) node.setRightChild(insert(node.getRightChild(), key));
        return node;
    }

    public static boolean contains(BTreeNode<Integer> node, int key) {
        while (node != null) {
            if (key == node.getElement()) return true;
            node = key < node.getElement() ? node.getLeftChild() : node.getRightChild();
        }
        return false;
    }

    public static BTreeNode<Integer> minimum(BTreeNode<Integer> node) {
        if (node == null) return null;
        while (node.getLeftChild() != null) node = node.getLeftChild();
        return node;
    }

    public static BTreeNode<Integer> maximum(BTreeNode<Integer> node) {
        if (node == null) return null;
        while (node.getRightChild() != null) node = node.getRightChild();
        return node;
    }

    public static BTreeNode<Integer> delete(BTreeNode<Integer> node, int key) {
        if (node == null) return null;
        if (key < node.getElement()) replaceLeft(node, delete(node.getLeftChild(), key));
        else if (key > node.getElement()) replaceRight(node, delete(node.getRightChild(), key));
        else {
            if (node.getLeftChild() == null) return detachRight(node);
            if (node.getRightChild() == null) return detachLeft(node);
            BTreeNode<Integer> successor = minimum(node.getRightChild());
            node.setElement(successor.getElement());
            replaceRight(node, delete(node.getRightChild(), successor.getElement()));
        }
        return node;
    }

    private static void replaceLeft(BTreeNode<Integer> node, BTreeNode<Integer> child) {
        node.removeLeftChild();
        if (child != null) node.setLeftChild(child);
    }

    private static void replaceRight(BTreeNode<Integer> node, BTreeNode<Integer> child) {
        node.removeRightChild();
        if (child != null) node.setRightChild(child);
    }

    private static BTreeNode<Integer> detachRight(BTreeNode<Integer> node) {
        BTreeNode<Integer> child = node.getRightChild();
        node.removeRightChild();
        if (child != null) child.setParent(null);
        return child;
    }

    private static BTreeNode<Integer> detachLeft(BTreeNode<Integer> node) {
        BTreeNode<Integer> child = node.getLeftChild();
        node.removeLeftChild();
        if (child != null) child.setParent(null);
        return child;
    }

    private static String shape(BTreeNode<Integer> node) {
        if (node == null) return ".";
        return node.getElement() + "(" + shape(node.getLeftChild()) + "," + shape(node.getRightChild()) + ")";
    }

    public static void main(String[] args) {
        BTreeNode<Integer> root = null;
        String[] values = args[0].isEmpty() ? new String[0] : args[0].split(",");
        for (String value : values) root = insert(root, Integer.parseInt(value));
        String operation = args[1];
        int key = Integer.parseInt(args[2]);
        if (operation.equals("insert")) root = insert(root, key);
        else if (operation.equals("delete")) root = delete(root, key);
        else if (operation.equals("search")) System.out.println(contains(root, key));
        else {
            BTreeNode<Integer> end = operation.equals("min") ? minimum(root) : maximum(root);
            System.out.println(end == null ? "null" : end.getElement());
        }
        if (root != null) root.setParent(null);
        System.out.println(shape(root));
    }
}
