# Video script — 5 minutes

PaperPlane: Smart Airport Baggage & Flight Dispatch System.
Everyone gets about 1 minute. Total must stay under 5:00, aim for 4:50.

## Before recording

- Use the slides as the background / intro for each part, then switch to the console demo.
- Run the app with sample data ready (locations, routes, 3 flights, 4 passengers).
- Record each member separately, 1080p, same browser/console zoom. File names: member1.mp4, member2.mp4, etc.
- Cut out dead air. Keep mouse movements slow and clear.
- Member 5 edits the clips together in this order and checks the final runtime.

## 0:00 – 1:00 · Member 1 · Intro + LinkedList & Queue

Slides: 1 (cover), 2 (agenda), 3 (overview), 4 (LinkedList + Queue).
Demo: menu option 2 (check in passenger), then option 3 (view passengers / waiting baggage).

Talking points:
- 0:00 – 0:10: introduce project name, team, what the system does in one line.
- 0:10 – 0:30: MyLinkedList is built from scratch, generic, no Java built-in LinkedList or ArrayDeque. MyQueue is built on top of it.
- 0:30 – 0:55: demo check-in. Show a passenger added, bags tagged with flight + gate, bags appear in waiting baggage queue in FIFO order.
- 0:55 – 1:00: why Queue fits: first bag checked in is first bag routed. Hand off to Member 2.

## 1:00 – 2:00 · Member 2 · Priority dispatch & Stack

Slides: 5 (Priority Queue + Stack).
Demo: option 4 (assign next flight), option 6 (load baggage / display hold / unload last bag), option 7 (depart flight).

Talking points:
- 1:00 – 1:20: FlightPriorityQueue orders waiting flights: priority 1 urgent before 2 normal, same priority earlier departure time first (ordered insert into our linked list).
- 1:20 – 1:40: demo assign next flight, show the urgent flight becomes Boarding.
- 1:40 – 1:55: aircraft hold is a stack (LIFO). Show load bags, display hold, unload last bag pops the top.
- 1:55 – 2:00: why Stack fits: last bag loaded is first bag unloaded. Hand off to Member 3.

## 2:00 – 3:00 · Member 3 · Graph & Dijkstra

Slides: 6 (Adjacency list + Dijkstra).
Demo: option 1 (display locations/routes), then option 5 (route baggage to a gate).

Talking points:
- 2:00 – 2:20: how the graph is stored: HashMap<String, List<Edge>>, each Edge has neighbour + travel time. HashMap gives O(1) average lookup by location name.
- 2:20 – 2:40: how Dijkstra works step by step: start at 0, always expand the cheapest unvisited location, relax its neighbours, keep best path, repeat until gate reached.
- 2:40 – 2:55: demo route baggage. Show shortest path (e.g. Baggage Hall -> Security -> Gate A3), total travel time, bags processed FIFO, queue + graph working together.
- 2:55 – 3:00: complexity at simple level: Dijkstra O(V^2) with our scan, HashMap O(1) average. Hand off to Member 4.

## 3:00 – 4:00 · Member 4 · Undo stack & menu

Slides: 7 (Second stack + console menu).
Demo: option 8 (cancel / remove), option 9 (undo), option 10 (search passenger / flight), and briefly show the menu.

Talking points:
- 3:00 – 3:20: Main.java gives the full menu (options 1–11) with safe input validation.
- 3:20 – 3:40: undo history is a second MyStack<OperationRecord>. Most recent operation is reversed first.
- 3:40 – 3:55: demo cancel/remove, then undo, show the change is reversed (e.g. passenger restored, bags back in queue). Show a search by id and by flight number/status.
- 3:55 – 4:00: why Stack fits undo: last action is first action undone. Hand off to Member 5.

## 4:00 – 5:00 · Member 5 · Enhancements, testing & checklist

Slides: 8 (enhancements), 9 (four explanation points), 10 (requirement checklist), 11 (group details).
Demo: enhancements (menu options/sub-menus for save/load, auto dispatch, statistics).

Talking points:
- 4:00 – 4:15: FileHelper saves and loads locations, routes, flights, passengers, baggage as pipe-delimited .txt files.
- 4:15 – 4:40: demo auto dispatch: all waiting flights dispatched, routed, loaded and departed in priority order. Then show statistics: flights, passengers, delivered bags/kg, average routing time, busiest gate.
- 4:40 – 4:55: show requirement checklist slide: all 4.1–4.10 done, plus custom LinkedList, Queue, 2 Stacks, Priority Queue, HashMap, Graph + Dijkstra. Also mention we can explain all structures even with AI tools around.
- 4:55 – 5:00: thank you, team slide.

## Edit / assemble checklist

- [ ] collect member1.mp4 to member5.mp4.
- [ ] trim each segment to about 1:00, keep total under 5:00.
- [ ] put slides first then console demo for each member.
- [ ] check audio levels and no long silence.
- [ ] add simple text label per member (name + part) if needed.
- [ ] final export 1080p, watch once with timer.
