import fi.uef.cs.tra.DiGraph;
import fi.uef.cs.tra.LinkedQueue;
import fi.uef.cs.tra.Vertex;
import java.util.ArrayList;
import java.util.Collections;
import java.util.IdentityHashMap;
import java.util.List;
import java.util.Map;

/** Design a shortest path by hop count. Requires traj.jar and Java 11+. */
public class TraDesignShortestPath {
    /**
     * Both endpoints are non-null vertices of the same directed graph.
     * Returns actual vertices from start to target, or an empty list if unreachable.
     * Any shortest path is valid. The method preserves every graph field and edge.
     */
    // lesson:start
    public static List<Vertex> shortestPath(Vertex start, Vertex target) {
        Map<Vertex, Vertex> parent = new IdentityHashMap<>();
        LinkedQueue<Vertex> queue = new LinkedQueue<>();
        parent.put(start, null);
        queue.offer(start);

        while (!queue.isEmpty()) {
            Vertex current = queue.remove();
            for (Vertex next : current.neighbors()) {
                if (!parent.containsKey(next)) {
                    parent.put(next, current);
                    queue.offer(next);
                }
            }
        }

        if (!parent.containsKey(target)) return List.of();
        List<Vertex> path = new ArrayList<>();
        for (Vertex vertex = target; vertex != null; vertex = parent.get(vertex)) {
            path.add(vertex);
        }
        Collections.reverse(path);
        return path;
    }
    // lesson:end

    private static List<String> labels(List<Vertex> path) {
        List<String> labels = new ArrayList<>();
        for (Vertex vertex : path) labels.add(vertex.getLabel());
        return labels;
    }

    public static void main(String[] args) {
        DiGraph graph = new DiGraph();
        Vertex start = graph.addVertex("0");
        Vertex one = graph.addVertex("1");
        Vertex target = graph.addVertex("2");
        Vertex three = graph.addVertex("3");
        Vertex isolated = graph.addVertex("4");
        start.addEdge(one);
        start.addEdge(target);
        start.addEdge(three);
        one.addEdge(target);
        three.addEdge(target);

        System.out.println("0 -> 2: " + labels(shortestPath(start, target)));
        System.out.println("0 -> 4: " + labels(shortestPath(start, isolated)));
        System.out.println("0 -> 0: " + labels(shortestPath(start, start)));
    }
}
