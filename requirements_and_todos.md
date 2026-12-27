# Requirements and todos

Smart Airport Baggage & Flight Dispatch System.

## Entities needed

- Passenger: unique id, name, flight number, bag count, check-in time or order.
- Flight: unique flight number, destination, departure time, priority (1 urgent, 2 normal), departure gate, status (Waiting, Boarding, Departed, Cancelled).
- Baggage: unique id, owner passenger id, flight number, destination gate, weight in kg (optional), status (Waiting, Loaded, Delivered).
- Terminal graph: locations are nodes (counters, security, baggage hall, gates), routes are edges, each edge has a travel time.

## Must use data structures

- [ ] Custom generic LinkedList<E> from scratch with add, remove, peek, isEmpty, size. No Java LinkedList or ArrayDeque as backbone for queue or stack.
- [ ] Queue on our linked list. FIFO for baggage waiting to be routed.
- [ ] Stack on our linked list. LIFO for aircraft hold.
- [ ] Second stack for undo.
- [ ] Priority queue for waiting flights. Priority 1 before 2, same priority earlier departure time first. Can be binary heap or ordered insert into our linked list.
- [ ] HashMap for passenger by id, flight by flight number, location by name.
- [ ] Graph adjacency list: HashMap<String, List<Edge>>, Edge stores neighbour + travel time.
- [ ] Shortest path: BFS if unweighted, Dijkstra if weighted. State which one we used. We use Dijkstra.

## Features that must work

- [ ] 4.1 add location, add route with travel time, display adjacency list.
- [ ] 4.2 check in passenger, insert into structures, create bags tagged with flight + gate.
- [ ] 4.3 view all passengers (check-in order or by id), all flights and flights by status, baggage waiting to load.
- [ ] 4.4 assign next flight: priority first, same priority earlier time first, set status to Boarding.
- [ ] 4.5 route baggage: take bags for boarding flight, shortest path from baggage hall or counter to gate, show path + total time, FIFO order.
- [ ] 4.6 load baggage onto aircraft with stack, unload last bag pops the top.
- [ ] 4.7 depart flight: mark Departed, remove loaded bags, free the gate.
- [ ] 4.8 cancel flight updates linked passengers and bags, remove passenger releases their bags.
- [ ] 4.9 undo last operation using the undo stack.
- [ ] 4.10 search passenger by id, passenger by name or flight, flight by number or status.

Menu should have these: locations/routes, check in, view, assign flight, route baggage, load baggage, depart flight, cancel/remove, undo, search, exit.

## Must explain in video/report

- how the graph is stored.
- how shortest path works step by step.
- why queue, stack and priority queue fit their tasks.
- time complexity at a simple level.
- slides/video should show we actually understand the data structures, even with AI tools around.

## Rubric (marks)

- data structure mastery 20%.
- fulfilment of requirements 25% (traversing/searching 10, editing ops 10, correctness 5).
- slides + 5 min video 5%.

## Not required but gonna do if there is time

- save/load text files.
- automatic dispatch.
- statistics.
- GUI.

## Requirements assessment

Member 1 (Myat):
- [ ] MyLinkedList, MyQueue, Passenger, Baggage.
- [ ] check in, view passengers and baggage, search passenger, remove passenger.

Member 2 (hoshi):
- [ ] Flight, MyStack, FlightPriorityQueue.
- [ ] add/view/search flight, assign next flight, load/unload/hold, depart flight, cancel flight.

Member 3 (muinul):
- [ ] TerminalLocation, Edge, AirportGraph.
- [ ] add location/route, display graph, route baggage with shortest path.

Member 4 (olly):
- [ ] OperationRecord and undo logic.
- [ ] Main menu with input validation.

Me (member 5, optional but doing):
- [ ] FileHelper.java: save/load locations, routes, flights, passengers, baggage to piped .txt files.
- [ ] loadSampleData(): preload graph, 3 flights, 4 passengers.
- [ ] runAutomaticDispatch(): dispatch, route, load, depart all waiting flights in priority order.
- [ ] displayStatistics(): locations, urgent vs normal flights, departed flights/passengers, bags and kg delivered, average routing time, busiest gate.

## Todos

- [ ] write FileHelper save/load.
- [ ] write loadSampleData, runAutomaticDispatch, displayStatistics.
- [ ] merge branches in order and fix integration issues.
- [ ] test every feature 4.1-4.10.
- [ ] test edge cases: gate occupied, duplicate id, undo restoring FIFO, empty queue/stack.
- [ ] check all custom structures are really custom (no built in LinkedList/ArrayDeque).
- [ ] slides: group details, screenshots of main functions, requirement checklist.
- [ ] 5 minute video: step by step rundown, highlight requirements met.
- [ ] keep this file updated.

## Branch status right now

- main: empty, just README.
- almonzer (me): only this doc, no code yet.
- hoshi (member 2): Flight, MyStack. MyStack is fixed array, needs linked list backing + no-arg constructor + size + removeItem. Flight aircraftHold not initialized. Files at repo root, not src/.
- muinul (member 3): Edge, TerminalLocation. No AirportGraph yet. Files in src/.
- myat: empty.
- fikri: empty.
