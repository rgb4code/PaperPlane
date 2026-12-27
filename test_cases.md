# Test cases

PaperPlane QA checklist. Tick each one when it passes.
Run this after everything is merged and before taking screenshots/video.

## Setup

- [ ] program starts and shows the main menu.
- [ ] invalid menu input (letters, 0, 99) is rejected without crashing.
- [ ] sample data loads: locations, routes, 3 flights, 4 passengers.

## 4.1 locations and routes

- [ ] add a new location, it appears in display graph.
- [ ] add a route between two locations with travel time, edge shows the time.
- [ ] add route with bad time (0 or negative) is rejected.
- [ ] adding duplicate location is handled.

## 4.2 check in passenger

- [ ] check in PAX-001, MH1234, 2 bags -> passenger stored, 2 bags tagged with flight + gate.
- [ ] duplicate passenger id is rejected.
- [ ] bag count 0 or negative is rejected.
- [ ] bags appear in waiting baggage queue in check-in order.

## 4.3 view data

- [ ] view all passengers in check-in order.
- [ ] view all passengers sorted by passenger id.
- [ ] view all flights.
- [ ] view flights by status (Waiting / Boarding / Departed / Cancelled).
- [ ] view waiting baggage queue.

## 4.4 assign next flight

- [ ] urgent flight (priority 1) is picked before normal flights (priority 2).
- [ ] same priority: earlier departure time is picked first.
- [ ] chosen flight status becomes Boarding.
- [ ] if departure gate is already occupied, flight is not assigned (gate occupied case).

## 4.5 route baggage to gate

- [ ] waiting bags for the boarding flight are routed in FIFO order.
- [ ] other flights' bags stay in the waiting queue.
- [ ] shortest path and total travel time are shown.
- [ ] bags not for that flight are not routed.
- [ ] route when no path exists is handled without crashing.

## 4.6 load baggage onto aircraft

- [ ] load routed bags pushes them onto the flight stack.
- [ ] display aircraft hold shows the LIFO order.
- [ ] unload last bag pops the most recent bag.
- [ ] unload on empty stack is handled without crashing.

## 4.7 depart flight

- [ ] boarding flight status becomes Departed.
- [ ] loaded baggage is removed from active structures / marked Delivered.
- [ ] departure gate is freed and can be used by another flight.
- [ ] linked passengers updated to Departed.

## 4.8 cancel flight / remove passenger

- [ ] cancel flight by flight number works for waiting/boarding flights.
- [ ] cancelled flight updates its linked passengers and baggage.
- [ ] cancelling a boarding flight frees its gate.
- [ ] remove passenger by id removes passenger and releases their baggage.
- [ ] remove non-existent passenger is handled.

## 4.9 undo last operation

- [ ] undo reverses the most recent operation first (check-in / cancel / depart / remove / add location / add route).
- [ ] undo check-in restores passenger and puts bags back in queue in the right FIFO order.
- [ ] undo on empty undo stack is handled without crashing.
- [ ] doing undo then another action works correctly.

## 4.10 search

- [ ] search passenger by id finds exact match.
- [ ] search passenger by name finds all matches.
- [ ] search passenger by flight number finds all matches.
- [ ] search flight by flight number finds exact match.
- [ ] search flight by status lists all matching flights.
- [ ] search with no match shows a clear "not found" message.

## Data structure checks

- [ ] custom LinkedList uses no java.util.LinkedList / ArrayDeque as backbone.
- [ ] Queue is FIFO and built on our linked list.
- [ ] Stack is LIFO and built on our linked list.
- [ ] undo uses a second stack.
- [ ] priority queue puts urgent before normal, tie by departure time.
- [ ] HashMap used for passenger id, flight number, location name.
- [ ] graph is adjacency list HashMap<String, List<Edge>>.
- [ ] shortest path uses Dijkstra and prints path + total time.

## Enhancements

- [ ] save writes locations.txt, routes.txt, flights.txt, passengers.txt, baggage.txt.
- [ ] load restores all saved data correctly.
- [ ] save/load with empty data does not crash.
- [ ] auto dispatch handles all waiting flights in priority order.
- [ ] auto dispatch with no waiting flights is handled.
- [ ] statistics numbers match actual data (flights, passengers, bags/kg, avg time, busiest gate).

## Edge cases

- [ ] gate occupied.
- [ ] duplicate passenger id / duplicate flight number / duplicate location.
- [ ] undo restoring FIFO order.
- [ ] empty queue and empty stack.
- [ ] cancel flight with no passengers/bags.
- [ ] route baggage when no bags waiting.
- [ ] depart flight when no bags loaded.
