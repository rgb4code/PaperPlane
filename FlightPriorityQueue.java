public class FlightPriorityQueue {
    private MyLinkedList<Flight> list = new MyLinkedList<>();

    public void enqueue(Flight newFlight) {
        int position = 0;

        while (position < list.size()) {
            Flight current = list.get(position);

            boolean currentGoesFirst;
            if (current.getPriority() != newFlight.getPriority()){
                currentGoesFirst = current.getPriority() < newFlight.getPriority();
            } else {
                currentGoesFirst = current.getDepartureTime().compareTo(newFlight.getDepartureTime()) <=0;
            }

            if (!currentGoesFirst){
                break;
            }
            position++;            
        }
        
        list.addAt(position, newFlight);
    }

    public Flight dequeue() {
        if (list.isEmpty()) {
            return null;
        }
        Flight next = list.get(0);
        list.removeFirst();
        return next;
    }

    public Flight peek() {
        if (list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }

    public void removeItem(Flight flight) {
        list.removeItem(flight);
    }

    public boolean isEmpty() {
        return list.isEmpty();
    }

    public int size() {
        return list.size();
    }

    public void display() {
        if (list.isEmpty()) {
            System.out.println("No Flights waiting.");
            return;
        }
        for (int i = 0; i < list.size(); i++){
            System.out.println((i + 1) + ". "+ list.get(i));
        }
    }
}

