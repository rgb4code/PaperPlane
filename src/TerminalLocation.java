/**
 * Represents a location inside the airport terminal (node in the graph).
 */
public class TerminalLocation {

    private String name;
    private String type; // e.g., "Counter", "Security", "Hall", "Gate"
    private String occupiedByFlight; // null if gate is free

    public TerminalLocation(String name, String type) {
        this.name = name;
        this.type = type;
        this.occupiedByFlight = null;
    }

    public String getName() {
        return name;
    }

    public String getType() {
        return type;
    }

    public String getOccupiedByFlight() {
        return occupiedByFlight;
    }

    public void setOccupiedByFlight(String flightNumber) {
        this.occupiedByFlight = flightNumber;
    }

    public boolean isOccupied() {
        return occupiedByFlight != null;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        sb.append(name).append(" [").append(type).append("]");
        if (occupiedByFlight != null) {
            sb.append(" (Occupied by ").append(occupiedByFlight).append(")");
        }
        return sb.toString();
    }
}
