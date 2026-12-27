* # **5-Person Group Work Division Plan**

**Project:** WIA1002 Smart Airport Baggage & Flight Dispatch System

* ## **1\. Overview & Division Strategy**

To keep the workload **fair, modular, and easy to explain during the 5-minute video**, the project is divided by **data structure ownership \+ functional feature \+ 1-minute presentation slot**.

| Member | Primary Role | Core Data Structures Owned | Primary Files | Video Slot (\~5 min total) |
| ----- | ----- | ----- | ----- | ----- |
| **Member 1** | Team Lead, Custom List/Queue & Passenger Ops | MyLinkedList\<E\>, MyQueue\<E\>, HashMap (Passengers) | [MyLinkedList.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/MyLinkedList.java), [MyQueue.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/MyQueue.java), [Passenger.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Passenger.java), [Baggage.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Baggage.java) | **0:00 – 1:00** (Intro \+ List & FIFO Queue) |
| **Member 2** | Priority Dispatch & Aircraft Stack Ops | FlightPriorityQueue, MyStack\<E\> (Aircraft Hold), HashMap (Flights) | [Flight.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Flight.java), [FlightPriorityQueue.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/FlightPriorityQueue.java), [MyStack.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/MyStack.java) | **1:00 – 2:00** (Priority Queue & Aircraft LIFO Stack) |
| **Member 3** | Airport Graph & Shortest-Path Routing | Graph (Adjacency List), HashMap (Locations), Dijkstra | [TerminalLocation.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/TerminalLocation.java), [Edge.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Edge.java), [AirportGraph.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/AirportGraph.java) | **2:00 – 3:00** (Graph Storage, Dijkstra & Complexity) |
| **Member 4** | Undo Stack, Integration & Console Menu UI | Second MyStack\<OperationRecord\> (Undo History) | [OperationRecord.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/OperationRecord.java), [Main.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Main.java), Undo in [AirportSystem.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/AirportSystem.java) | **3:00 – 4:00** (Menu Flow & Undo Stack Demo) |
| **Member 5** | Enhancements, File I/O, QA Testing & Slides Lead | Integration across all structures | [FileHelper.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/FileHelper.java), Stats/Auto-Dispatch in [AirportSystem.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/AirportSystem.java), Slides & Test Cases | **4:00 – 5:00** (Auto-Dispatch, Stats, File I/O & Checklist) |

* ## **2\. Detailed Responsibilities per Member**

  * ### **Member 1: Backbone Data Structures & Passenger/Baggage Check-In**

* **Files & Classes Owned:**  
  * [MyLinkedList.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/MyLinkedList.java): Implement generic singly linked list from scratch (add, addFirst, addAt, remove, removeFirst, removeItem, peek, get, clear, isEmpty, size, display).

  * [MyQueue.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/MyQueue.java): Implement FIFO queue backed by MyLinkedList\<E\> (enqueue, dequeue, peek, isEmpty, size, removeItem, display).

  * [Passenger.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Passenger.java) & [Baggage.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Baggage.java): Entity attributes, constructors, getters/setters, and toString().

* **Methods in [AirportSystem.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/AirportSystem.java):**  
  * checkInPassenger (creates passenger, updates passengerMap and passengerList, generates tagged Baggage items and enqueues into waitingBaggageQueue).

  * viewAllPassengersInOrder, viewAllPassengersSortedById (Bubble Sort copy), viewWaitingBaggage.

  * searchPassengerById (\$O(1)\$ HashMap lookup), searchPassengersByName, searchPassengersByFlight.

  * removePassenger (removes passenger and releases their active baggage).

* **Rubric Focus:** Proves custom LinkedList\<E\> and Queue are built from scratch without Java's built-in LinkedList or ArrayDeque.

  * ### **Member 2: Priority Dispatch & Aircraft Hold Stack**

* **Files & Classes Owned:**  
  * [Flight.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Flight.java): Entity fields (flightNumber, destination, departureTime, priority, departureGate, status).

  * [FlightPriorityQueue.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/FlightPriorityQueue.java): Ordered insertion into MyLinkedList\<Flight\> so priority \== 1 (Urgent) comes before 2 (Normal), breaking ties by earlier departureTime.

  * [MyStack.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/MyStack.java): Implement LIFO stack backed by MyLinkedList\<E\> (push, pop, peek, isEmpty, size, removeItem, display).

* **Methods in [AirportSystem.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/AirportSystem.java):**  
  * addFlight, viewAllFlights, viewFlightsByStatus, searchFlightByNumber.

  * assignNextFlightForDeparture (dequeues from FlightPriorityQueue, checks gate availability, updates status to "Boarding").

  * loadBaggageOntoAircraft (pushes routed bags onto flight's MyStack\<Baggage\>), unloadLastBag (pops top bag from stack), displayAircraftHold.

  * departFlight (pops all loaded bags to "Delivered", removes from active lists, marks passengers "Departed", frees the departure gate).

  * cancelFlight (removes waiting flight from priority queue or frees boarding gate, updates linked passengers & baggage to "Cancelled").

* **Rubric Focus:** Demonstrates Priority Queue dispatch logic and Stack LIFO loading/unloading.

  * ### **Member 3: Airport Terminal Map (Graph) & Shortest-Path Routing**

* **Files & Classes Owned:**  
  * [TerminalLocation.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/TerminalLocation.java): Stores location name, type (Counter, Security, Hall, Gate), and occupiedByFlight.

  * [Edge.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Edge.java): Stores neighbour location name and travelTime (minutes).

  * [AirportGraph.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/AirportGraph.java):  
    * HashMap\<String, TerminalLocation\> for fast lookup by location name.

    * HashMap\<String, List\<Edge\>\> for the adjacency list.

    * addLocation, removeLocation, addRoute, removeRoute, displayGraph (adjacency list view).

    * findShortestPath(start, end) using **Dijkstra's algorithm** (PathResult returning path list and minimum total travel time).

* **Methods in [AirportSystem.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/AirportSystem.java):**  
  * addLocation, addRoute, displayAirportGraph.

  * routeBaggageForBoardingFlight (dequeues waiting bags in FIFO order, preserves other flights' bags in the waiting queue, computes shortest path from "Baggage Hall" to the flight's departureGate, displays path \+ travel time, and moves bags to routedBaggageMap).

* **Rubric Focus:** Covers all 4 required explanation points on Page 7 (how graph is stored, how Dijkstra works step by step, why Queue \+ Graph work together, and surface-level time complexity \$O(V^2)\$ / HashMap \$O(1)\$).

  * ### **Member 4: Undo System & Console Menu Interface**

* **Files & Classes Owned:**  
  * [OperationRecord.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/OperationRecord.java): Snapshot record storing operation type and affected Passenger, Flight, Baggage, or graph items with their previous statuses.

  * Undo logic in [AirportSystem.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/AirportSystem.java):  
    * undoStack (MyStack\<OperationRecord\> — second stack required by Section 5.3).

    * undoLastOperation() handling "CHECK\_IN", "REMOVE\_PASSENGER", "ASSIGN\_FLIGHT", "DEPART\_FLIGHT", "CANCEL\_FLIGHT", "ADD\_LOCATION", and "ADD\_ROUTE".

  * [Main.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/Main.java):  
    * Console menu (Options 1–14) with sub-menus (handleLocationsRoutesAndFlights, handleCheckInPassenger, handleViewData, handleRouteBaggage, handleLoadAircraft, handleDepartFlight, handleCancelOrRemove, handleSearch, handleSaveLoad).

    * Safe input validation helpers (readInt, readPositiveInt, readPositiveDouble, readNonEmptyString) and chooseBoardingFlight.

* **Rubric Focus:** Shows full interactive program interface (Section 6\) and Undo Stack (Section 4.9 & 5.3).

  * ### **Member 5: Optional Enhancements, File Persistence, QA Testing & Slides/Video Lead**

* **Files & Features Owned:**  
  * [FileHelper.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/FileHelper.java): saveToFolder and loadFromFolder using pipe-delimited .txt files (locations.txt, routes.txt, flights.txt, passengers.txt, baggage.txt).

  * Enhancements & startup data in [AirportSystem.java](../Users/muinul/.gemini/antigravity/scratch/SmartAirportSystem/src/AirportSystem.java):  
    * loadSampleData() (preloaded terminal graph, 3 flights, 4 passengers).

    * runAutomaticDispatch() (dispatches, routes, loads, and departs all waiting flights automatically in priority order).

    * displayStatistics() (total locations, urgent vs normal flights, departed flights/passengers, bags & kg delivered, average routing time, busiest gate).

* **QA Testing & Presentation Coordination:**  
  * Verify all functional requirements (4.1–4.10) and edge cases (e.g., gate occupied, duplicate ID, undo restoring FIFO order, empty queue/stack).

  * Build the presentation slides (group details, screenshots of every menu feature, requirement checklist) and assemble/time the 5-minute video.

  * ## **3\. Suggested 3-Phase Timeline**

### **![][image1]**

### **Phase 1: Core Foundations (Parallel Work — No Merge Conflicts)**

Every member codes their standalone classes independently:

* **Member 1:** MyLinkedList.java, MyQueue.java, Passenger.java, Baggage.java

* **Member 2:** Flight.java, MyStack.java, FlightPriorityQueue.java

* **Member 3:** TerminalLocation.java, Edge.java, AirportGraph.java

* **Member 4:** OperationRecord.java \+ draft Main.java menu skeleton

* **Member 5:** Design sample airport test dataset \+ draft slide deck template & test checklist

### **Phase 2: Integration into AirportSystem.java & Main.java**

Integrate in this order so dependencies are already ready:

1. **Member 1 \+ Member 3:** Wire graph \+ check-in \+ passenger views/searches \+ baggage routing.

2. **Member 2:** Wire priority dispatch \+ aircraft hold stack \+ depart/cancel flight.

3. **Member 4:** Wire undoLastOperation() across all operations and finalize Main.java.

4. **Member 5:** Wire FileHelper.java, runAutomaticDispatch(), and displayStatistics().

### **Phase 3: End-to-End Testing, Screenshots & 5-Minute Video**

1. **Member 5** runs the full menu test script and logs screenshots of every feature.

2. All 5 members review the 4 explanation questions on Page 7 and record their \~1-minute segment.

3. **Member 5** compiles the final slide deck and stitches the 5-minute video.

   * ## **4\. Team Collaboration Rules (Avoiding Code Conflicts)**

1. **Use Git branches by module** (e.g., feat/list-queue, feat/flight-stack, feat/graph-dijkstra, feat/undo-menu, feat/file-stats) and merge into main in Phase 2 order.

2. **Freeze method signatures early:** Agree on constructor parameters and getter names in Phase 1 so AirportSystem.java and Main.java compile smoothly when merged.

3. **Keep AirportSystem.java sections cleanly commented** (// 4.1, // 4.2, etc.) so two people editing different methods don't collide on the same lines.

   * ## **5\. Video Script & Page 7 Explanation Guide (5 Minutes Total)**

| Time | Speaker | What to Show & Explain |
| ----- | ----- | ----- |
| **0:00 – 1:00** | **Member 1** | Introduce the Smart Airport project & team. Show MyLinkedList & MyQueue. Explain **why Queue (FIFO) fits baggage**: first bag checked in is the first bag routed. Demo Option 2 (Check-in) & Option 3 (View). |
| **1:00 – 2:00** | **Member 2** | Explain FlightPriorityQueue (Urgent priority 1 before Normal 2, tie-break by departure time) and MyStack (**why Stack LIFO fits aircraft loading**: last bag loaded in the hold is the first unloaded at destination). Demo Options 4, 6, 7\. |
| **2:00 – 3:00** | **Member 3** | Explain **how the Graph is stored** (HashMap\<String, List\<Edge\>\>), **how Dijkstra's algorithm works step-by-step**, and **surface-level time complexity** (\$O(V^2)\$ Dijkstra scan, \$O(1)\$ average HashMap lookup). Demo Option 1 & Option 5\. |
| **3:00 – 4:00** | **Member 4** | Show Main.java menu & second MyStack\<OperationRecord\> (**why Stack LIFO fits Undo**: most recent action is reversed first). Demo Option 8 (Cancel/Remove), Option 9 (Undo), Option 10 (Search). |
| **4:00 – 5:00** | **Member 5** | Demo Option 12 (Automatic Dispatch), Option 13 (Statistics), Option 14 (Save/Load .txt). Show final **Requirement Checklist** slide confirming 100% completion. |

[image1]: <data:image/png;base64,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>