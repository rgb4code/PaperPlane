public class Flight {
    
    private String flightNumber;
    private String destination;
    private String departureTime;
    private int priority;
    private String departureGate;
    private String status;

    private MyStack<Baggage> aircraftHold;

    public Flight(String flightNumber, String destination, String departureTime, int priority, String departureGate, String status){
        this.flightNumber = flightNumber;
        this.destination = destination;
        this.departureTime = departureTime;
        this.priority = priority;
        this.departureGate = departureGate;
        this.status = status;
    }

     public String getFlightNumber() {
        return flightNumber;
    }

    public String getDestination() {
        return destination;
    }

    public String getDepartureTime() {
        return departureTime;
    }

    public int getPriority() {
        return priority;
    }

    public String getDepartureGate() {
        return departureGate;
    }

    public String getStatus() {
        return status;
    }

    public MyStack<Baggage> getAircraftHold() {
        return aircraftHold;
    }

    public void setDestination(String destination) {
        this.destination = destination;
    }

    public void setDepartureTime(String departureTime) {
        this.departureTime = departureTime;
    }

    public void setPriority(int priority) {
        this.priority = priority;
    }

    public void setDepartureGate(String departureGate) {
        this.departureGate = departureGate;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPriorityLabel() {
        if (priority == 1) {
            return "Urgent";
        }
        return "Normal";
    }

    @Override
    public String toString() {
        return "Flight " + flightNumber
                + " \n| To: " + destination
                + " \n| Time: " + departureTime
                + " \n| Priority: " + getPriorityLabel()
                + " \n| Gate: " + departureGate
                + " \n| Status: " + status;
    }
}
