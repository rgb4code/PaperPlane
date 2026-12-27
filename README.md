# PaperPlane

Smart Airport Baggage & Flight Dispatch System.
WIA1002 Data Structure group project.

Simulates airport ground ops. Passengers check in their bags, flights wait for a departure slot, and baggage is routed across the terminal to the correct gate.

## Data structures used

- Custom LinkedList built from scratch
- Queue on our linked list (FIFO, waiting baggage)
- Stack on our linked list (LIFO, aircraft hold)
- Second stack for undo
- Priority queue for flights (urgent first, then earlier departure time)
- HashMap for fast lookup (passenger id, flight number, location name)
- Graph as adjacency list + Dijkstra for shortest path

## Features

- Manage locations and routes
- Check in a passenger
- View passengers, flights and waiting baggage
- Assign next flight for departure by priority
- Route baggage to a gate using shortest path
- Load baggage onto aircraft and unload last bag
- Depart a flight
- Cancel a flight or remove a passenger
- Undo last operation
- Search passenger or flight

## How to run

All Java source files go in `src/`.

    cd src
    javac *.java
    java Main

Needs Java 17 or newer.

## Team

- Member 1 — MYAT MOE HTUT (25089914) — LinkedList, Queue, check-in
- Member 2 — HIROSHI AL GHIFARI (25076707) — Priority queue, Stack, flights
- Member 3 — MD MUINUL ISLAM (22111481) — Graph, Dijkstra, routing
- Member 4 — MUHAMMAD AULIA FIKRI (25077948) — Undo stack, console menu
- Member 5 — ALMONZER FADL (25089712) — enhancements, testing, slides
