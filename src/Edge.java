/**
 * Represents a directed route (edge) from one terminal location to a neighbour.
 */
public class Edge {

    private String neighbour;
    private int travelTime; // in minutes

    public Edge(String neighbour, int travelTime) {
        this.neighbour = neighbour;
        this.travelTime = travelTime;
    }

    public String getNeighbour() {
        return neighbour;
    }

    public int getTravelTime() {
        return travelTime;
    }

    @Override
    public String toString() {
        return neighbour + " (" + travelTime + " min)";
    }
}
