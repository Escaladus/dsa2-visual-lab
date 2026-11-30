import fi.uef.cs.tra.AbstractGraph;
import fi.uef.cs.tra.DiGraph;
import fi.uef.cs.tra.Vertex;

/** Design a recursive count of reachable vertices. Requires traj.jar and Java 11+. */
public class TraDesignReachableCount {
    /**
     * The initial start is non-null and all vertices are WHITE.
     * A recursive call counts the still-WHITE vertices discovered from its own WHITE start.
     * Visited vertices become GREY. Edges and unreachable vertices are preserved.
     */
    // lesson:start
    public static int reachableCount(Vertex start) {
        start.setColor(AbstractGraph.GREY);
        int count = 1;
        for (Vertex next : start.neighbors()) {
            if (next.getColor() == AbstractGraph.WHITE) {
                count += reachableCount(next);
            }
        }
        return count;
    }
    // lesson:end

    public static void main(String[] args) {
        DiGraph graph = new DiGraph();
        Vertex start = graph.addVertex("0");
        Vertex one = graph.addVertex("1");
        Vertex two = graph.addVertex("2");
        Vertex three = graph.addVertex("3");
        graph.addVertex("4");
        start.addEdge(one);
        start.addEdge(two);
        start.addEdge(three);
        one.addEdge(two);
        two.addEdge(start);
        three.addEdge(two);
        for (Vertex vertex : graph.vertices()) vertex.setColor(AbstractGraph.WHITE);

        System.out.println("Reachable from 0: " + reachableCount(start));
    }
}
