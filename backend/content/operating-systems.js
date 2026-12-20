
module.exports = {
  subject: "Operating Systems",
  description:
    "Detailed Operating Systems study material covering OS fundamentals, processes, CPU scheduling, synchronization, deadlocks, memory management, virtual memory, file systems, disk scheduling and protection.",

  syllabus: [
    "Introduction to Operating Systems",
    "Operating System Structures and Services",
    "Process Management",
    "CPU Scheduling Algorithms",
    "Process Synchronization",
    "Deadlocks",
    "Memory Management",
    "Virtual Memory",
    "File System Management",
    "Disk Scheduling and Security"
  ],

  chapters: [
    {
      title: "1. Introduction to Operating Systems",
      topics: [
        {
          heading: "What is an Operating System?",
          explanation:
            "An Operating System (OS) is system software that manages computer hardware and software resources. It acts as an interface between the user and computer hardware. It manages processes, memory, files and input/output devices.",
          keyPoints: [
            "OS stands for Operating System.",
            "It acts as an interface between user and hardware.",
            "It manages system resources.",
            "It provides an environment for application programs.",
            "Examples include Windows, Linux, macOS and Android."
          ],
          example:
            "User\n  |\nApplication Programs\n  |\nOperating System\n  |\nComputer Hardware",
          practice: [
            "Define Operating System.",
            "Explain the role of an OS."
          ]
        },
        {
          heading: "Objectives of Operating System",
          explanation:
            "The main objectives of an operating system are to make the computer convenient to use, utilize hardware efficiently and provide a reliable environment for executing programs.",
          keyPoints: [
            "Convenience: makes computer usage easier.",
            "Efficiency: uses hardware resources effectively.",
            "Resource management: controls CPU, memory and devices.",
            "Security: protects system resources.",
            "Reliability: supports stable system operation."
          ],
          practice: [
            "Explain the main objectives of an OS."
          ]
        },
        {
          heading: "Functions of Operating System",
          explanation:
            "An operating system performs several important functions to coordinate computer activities and provide services to users and applications.",
          keyPoints: [
            "Process management.",
            "Memory management.",
            "File management.",
            "Device management.",
            "Security and protection.",
            "User interface.",
            "Error detection and handling."
          ],
          practice: [
            "Explain any five functions of an operating system."
          ]
        },
        {
          heading: "Types of Operating Systems",
          explanation:
            "Operating systems are classified according to how they process jobs, manage users and share resources.",
          keyPoints: [
            "Batch OS processes jobs in groups.",
            "Multiprogramming OS keeps multiple programs in memory.",
            "Multitasking OS supports multiple tasks over time.",
            "Time-sharing OS provides interactive access to multiple users.",
            "Multiprocessing OS uses multiple processors or CPU cores.",
            "Real-time OS provides responses within defined timing requirements.",
            "Distributed OS coordinates multiple connected computers."
          ],
          practice: [
            "Explain different types of operating systems.",
            "Differentiate batch and time-sharing systems."
          ]
        },
        {
          heading: "System Calls",
          explanation:
            "A system call is a controlled way for an application program to request a service from the operating system kernel. Examples include creating processes, reading files and communicating with devices.",
          keyPoints: [
            "System calls provide access to OS services.",
            "They form an interface between applications and the kernel.",
            "Process control includes process-related operations.",
            "File management includes file operations.",
            "Device management includes device requests.",
            "Communication calls support data exchange."
          ],
          example:
            "Application Program\n       |\n   System Call\n       |\n      Kernel\n       |\n Hardware",
          practice: [
            "Define system call.",
            "Explain different categories of system calls."
          ]
        }
      ]
    },

    {
      title: "2. Operating System Structures and Services",
      topics: [
        {
          heading: "Operating System Services",
          explanation:
            "An operating system provides services that help users and application programs perform tasks safely and efficiently.",
          keyPoints: [
            "Program execution.",
            "Input/output operations.",
            "File system operations.",
            "Communication between processes.",
            "Error detection.",
            "Resource allocation.",
            "Accounting and protection."
          ],
          practice: [
            "Explain the services provided by an OS."
          ]
        },
        {
          heading: "Kernel",
          explanation:
            "The kernel is the central component of an operating system. It manages important resources such as CPU scheduling, memory, device communication and system calls.",
          keyPoints: [
            "Kernel is the core of the OS.",
            "It manages hardware resources.",
            "It handles system calls.",
            "It controls important system operations.",
            "It runs with elevated privileges."
          ],
          practice: [
            "Define kernel.",
            "Explain the functions of a kernel."
          ]
        },
        {
          heading: "Monolithic Structure",
          explanation:
            "In a monolithic operating system structure, many OS services run together in kernel space. This can provide efficient communication, but a fault in one component may affect the entire system.",
          keyPoints: [
            "Many services execute in kernel space.",
            "Components can communicate directly.",
            "Performance can be efficient.",
            "Kernel faults can have broad effects."
          ],
          practice: [
            "Explain monolithic OS structure."
          ]
        },
        {
          heading: "Microkernel Structure",
          explanation:
            "A microkernel keeps only essential functions in the kernel. Other services may run as separate user-space processes. This improves modularity and isolation but can introduce communication overhead.",
          keyPoints: [
            "Small core kernel.",
            "Many services operate in user space.",
            "Improves modularity.",
            "Supports better isolation.",
            "Communication between services can add overhead."
          ],
          practice: [
            "Explain microkernel architecture.",
            "Differentiate monolithic and microkernel structures."
          ]
        },
        {
          heading: "Layered and Modular Structures",
          explanation:
            "A layered OS organizes functionality into levels, where each layer uses services from lower layers. A modular OS uses separate components that can be combined with a central kernel.",
          keyPoints: [
            "Layered design separates responsibilities.",
            "Modular design supports independent components.",
            "Both approaches improve organization.",
            "Design choices affect performance and maintenance."
          ],
          practice: [
            "Explain layered operating system structure.",
            "Explain modular kernel design."
          ]
        },
        {
          heading: "User Mode and Kernel Mode",
          explanation:
            "Modern processors support privilege levels. User mode restricts applications from directly performing sensitive operations. Kernel mode allows the operating system to execute privileged instructions and manage hardware.",
          keyPoints: [
            "User mode is restricted.",
            "Kernel mode has elevated privileges.",
            "System calls request privileged services.",
            "Mode switching supports protection."
          ],
          practice: [
            "Differentiate user mode and kernel mode."
          ]
        }
      ]
    },

    {
      title: "3. Process Management",
      topics: [
        {
          heading: "What is a Process?",
          explanation:
            "A process is a program in execution. It includes the program code, current activity, memory, CPU state and other resources required during execution.",
          keyPoints: [
            "A program is a passive set of instructions.",
            "A process is an executing instance of a program.",
            "Each process has its own process identifier.",
            "Processes require CPU and memory resources."
          ],
          practice: [
            "Define process.",
            "Differentiate program and process."
          ]
        },
        {
          heading: "Process States",
          explanation:
            "A process changes its state during execution. Common states are new, ready, running, waiting and terminated.",
          keyPoints: [
            "New: process is being created.",
            "Ready: process is waiting for CPU allocation.",
            "Running: instructions are executing.",
            "Waiting: process is waiting for an event or I/O.",
            "Terminated: process has completed."
          ],
          example:
            "New -> Ready -> Running -> Terminated\n                  |\n                  v\n                Waiting\n                  |\n                  v\n                 Ready",
          practice: [
            "Draw and explain the process state diagram."
          ]
        },
        {
          heading: "Process Control Block (PCB)",
          explanation:
            "A Process Control Block is a data structure maintained by the OS to store information about a process. It helps the operating system manage and resume processes.",
          keyPoints: [
            "Process ID.",
            "Process state.",
            "Program counter.",
            "CPU registers.",
            "Scheduling information.",
            "Memory management information.",
            "I/O status information."
          ],
          example:
            "PCB\n+----------------------+\n| Process ID           |\n| Process State        |\n| Program Counter      |\n| CPU Registers        |\n| Scheduling Details   |\n| Memory Information   |\n| I/O Information      |\n+----------------------+",
          practice: [
            "Define PCB.",
            "List the information stored in a PCB."
          ]
        },
        {
          heading: "Process Scheduling Queues",
          explanation:
            "The operating system maintains queues to organize processes waiting for different resources. The ready queue contains processes waiting for CPU time, while device queues contain processes waiting for I/O.",
          keyPoints: [
            "Ready queue stores ready processes.",
            "Device queues store processes waiting for devices.",
            "Schedulers select processes for execution.",
            "Queue organization affects system performance."
          ],
          practice: [
            "Explain ready queue and device queue."
          ]
        },
        {
          heading: "Context Switching",
          explanation:
            "Context switching occurs when the CPU changes from executing one process or thread to another. The OS saves the current execution state and restores the state of the next process.",
          keyPoints: [
            "Saves current CPU state.",
            "Restores another process state.",
            "Uses PCB information.",
            "Allows multitasking.",
            "Context switching creates overhead."
          ],
          practice: [
            "Define context switching.",
            "Explain its steps."
          ]
        },
        {
          heading: "Threads",
          explanation:
            "A thread is the smallest unit of CPU execution within a process. Threads belonging to the same process share resources such as code and data, but each thread has its own execution state and stack.",
          keyPoints: [
            "A process can contain multiple threads.",
            "Threads share process resources.",
            "Each thread has its own program counter and stack.",
            "Multithreading can improve responsiveness.",
            "Synchronization is required for shared data."
          ],
          practice: [
            "Define thread.",
            "Differentiate process and thread."
          ]
        },
        {
          heading: "Inter-Process Communication",
          explanation:
            "Inter-Process Communication (IPC) allows processes to exchange information and coordinate their activities. Common methods include shared memory and message passing.",
          keyPoints: [
            "Shared memory provides a common memory area.",
            "Message passing sends and receives messages.",
            "Pipes support communication streams.",
            "Sockets support communication between processes or computers.",
            "Synchronization may be required."
          ],
          practice: [
            "Define IPC.",
            "Explain shared memory and message passing."
          ]
        }
      ]
    },

    {
      title: "4. CPU Scheduling Algorithms",
      topics: [
        {
          heading: "Introduction to CPU Scheduling",
          explanation:
            "CPU scheduling is the process of selecting a process from the ready queue and allocating the CPU to it. The scheduler decides which ready process should execute next.",
          keyPoints: [
            "Selects a process from the ready queue.",
            "Improves CPU utilization.",
            "Helps manage waiting time.",
            "Supports multitasking.",
            "May be preemptive or non-preemptive."
          ],
          practice: [
            "Define CPU scheduling.",
            "Explain the need for CPU scheduling."
          ]
        },
        {
          heading: "Scheduling Criteria",
          explanation:
            "Scheduling algorithms are evaluated using different performance measures. These measures help compare how efficiently an algorithm executes a set of processes.",
          keyPoints: [
            "CPU utilization: percentage of time CPU is busy.",
            "Throughput: processes completed per unit time.",
            "Turnaround time: completion time minus arrival time.",
            "Waiting time: total time spent waiting in the ready queue.",
            "Response time: first CPU start time minus arrival time."
          ],
          example:
            "Turnaround Time = Completion Time - Arrival Time\n\nWaiting Time = Turnaround Time - Burst Time\n\nResponse Time = First Start Time - Arrival Time",
          practice: [
            "Define turnaround time.",
            "Define waiting time and response time."
          ]
        },
        {
          heading: "First Come First Served (FCFS)",
          explanation:
            "FCFS is a non-preemptive scheduling algorithm. Processes are executed in the order they arrive in the ready queue. It is simple but may cause the convoy effect when a long process delays shorter processes.",
          keyPoints: [
            "Non-preemptive algorithm.",
            "Uses arrival order.",
            "Simple to implement.",
            "May cause high average waiting time.",
            "Can suffer from convoy effect."
          ],
          example:
            "Processes:\nP1 = 5 ms\nP2 = 3 ms\nP3 = 2 ms\n\nArrival order: P1, P2, P3\n\nGantt Chart:\n0 ---- P1 ---- 5 --- P2 --- 8 -- P3 -- 10",
          output:
            "Completion times: P1 = 5, P2 = 8, P3 = 10\nWaiting times: P1 = 0, P2 = 5, P3 = 8\nAverage waiting time = (0 + 5 + 8) / 3 = 4.33 ms",
          practice: [
            "Solve an FCFS scheduling problem.",
            "Explain the convoy effect."
          ]
        },
        {
          heading: "Shortest Job First (SJF)",
          explanation:
            "SJF selects the ready process with the smallest CPU burst time. Non-preemptive SJF allows the selected process to finish, while preemptive SJF is commonly known as Shortest Remaining Time First.",
          keyPoints: [
            "Selects the shortest available burst.",
            "Non-preemptive SJF runs the selected process to completion.",
            "Can reduce average waiting time.",
            "Long processes may experience starvation.",
            "Burst-time estimation may be required."
          ],
          example:
            "Processes:\nP1 = 6 ms\nP2 = 2 ms\nP3 = 4 ms\n\nAssume all arrive at time 0.\n\nExecution order: P2 -> P3 -> P1",
          output:
            "Waiting times:\nP2 = 0 ms\nP3 = 2 ms\nP1 = 6 ms\n\nAverage waiting time = (0 + 2 + 6) / 3 = 2.67 ms",
          practice: [
            "Solve a non-preemptive SJF problem.",
            "Explain the limitation of SJF."
          ]
        },
        {
          heading: "Shortest Remaining Time First (SRTF)",
          explanation:
            "SRTF is the preemptive version of SJF. The CPU is allocated to the ready process with the shortest remaining execution time. A newly arrived process can preempt the running process if its remaining time is shorter.",
          keyPoints: [
            "Preemptive scheduling algorithm.",
            "Selects the shortest remaining burst.",
            "Can improve average waiting time.",
            "Requires tracking remaining execution time.",
            "Long processes may experience starvation."
          ],
          example:
            "At each scheduling decision:\n1. Check all ready processes.\n2. Compare their remaining burst times.\n3. Run the process with the smallest remaining time.\n4. Reconsider when a process arrives or execution finishes.",
          practice: [
            "Explain SRTF with a Gantt chart.",
            "Differentiate SJF and SRTF."
          ]
        },
        {
          heading: "Priority Scheduling",
          explanation:
            "Priority scheduling selects the ready process with the highest priority according to the system's priority convention. It can be preemptive or non-preemptive. A common problem is starvation of low-priority processes.",
          keyPoints: [
            "Each process is assigned a priority.",
            "Higher-priority processes are selected first according to the defined convention.",
            "Can be preemptive or non-preemptive.",
            "Starvation may occur.",
            "Aging gradually improves waiting processes' priorities."
          ],
          example:
            "Process | Priority\nP1      | 3\nP2      | 1\nP3      | 2\n\nAssume smaller number means higher priority.\nExecution order: P2 -> P3 -> P1",
          practice: [
            "Explain priority scheduling.",
            "What is starvation?",
            "Explain aging."
          ]
        },
        {
          heading: "Round Robin Scheduling",
          explanation:
            "Round Robin is a preemptive scheduling algorithm that assigns each ready process a fixed time quantum. If a process does not finish within its quantum, it returns to the ready queue.",
          keyPoints: [
            "Preemptive scheduling algorithm.",
            "Uses a fixed time quantum.",
            "Suitable for time-sharing systems.",
            "Very small quantum increases context switching.",
            "Very large quantum makes it similar to FCFS."
          ],
          example:
            "Processes:\nP1 = 5 ms\nP2 = 3 ms\n\nTime quantum = 2 ms\n\nExecution:\nP1 (2) -> P2 (2) -> P1 (2) -> P2 (1) -> P1 (1)",
          output:
            "Completion times:\nP1 = 9 ms\nP2 = 7 ms\n\nAssuming both arrive at time 0:\nP1 turnaround = 9 ms\nP2 turnaround = 7 ms",
          practice: [
            "Solve a Round Robin problem using a Gantt chart.",
            "Explain the effect of time quantum."
          ]
        },
        {
          heading: "Comparison of CPU Scheduling Algorithms",
          explanation:
            "Different CPU scheduling algorithms are suitable for different workloads. FCFS is simple, SJF can reduce average waiting time, priority scheduling handles importance, and Round Robin supports time-sharing.",
          keyPoints: [
            "FCFS: non-preemptive and arrival-based.",
            "SJF: selects the shortest burst.",
            "SRTF: selects the shortest remaining time.",
            "Priority: selects according to priority.",
            "Round Robin: uses time quantum.",
            "No single algorithm is best for every workload."
          ],
          practice: [
            "Compare FCFS, SJF, SRTF, Priority and Round Robin.",
            "Explain preemptive and non-preemptive scheduling."
          ]
        }
      ]
    },

    {
      title: "5. Process Synchronization",
      topics: [
        {
          heading: "Introduction to Process Synchronization",
          explanation:
            "Process synchronization coordinates multiple processes or threads that share data or resources. It helps prevent inconsistent results when concurrent operations access shared information.",
          keyPoints: [
            "Coordinates concurrent processes.",
            "Protects shared resources.",
            "Helps maintain data consistency.",
            "Uses synchronization mechanisms."
          ],
          practice: [
            "Define process synchronization.",
            "Why is synchronization required?"
          ]
        },
        {
          heading: "Race Condition",
          explanation:
            "A race condition occurs when the result of concurrent operations depends on the timing or order of their execution. It can produce unexpected results when shared data is accessed without proper coordination.",
          example:
            "Two threads update the same shared counter.\n\nWithout synchronization, their operations may overlap and cause an incorrect final value.",
          keyPoints: [
            "Occurs with concurrent access.",
            "May produce inconsistent results.",
            "Can be prevented using suitable synchronization."
          ],
          practice: [
            "Define race condition with an example."
          ]
        },
        {
          heading: "Critical Section Problem",
          explanation:
            "A critical section is the part of a program where shared resources are accessed or modified. A correct solution should satisfy mutual exclusion, progress and bounded waiting.",
          keyPoints: [
            "Entry section prepares access.",
            "Critical section accesses shared data.",
            "Exit section releases access.",
            "Remainder section performs other work.",
            "Mutual exclusion prevents conflicting simultaneous access.",
            "Progress prevents unnecessary delay in selecting the next process.",
            "Bounded waiting limits how long a process waits."
          ],
          example:
            "Entry Section\n     |\nCritical Section\n     |\nExit Section\n     |\nRemainder Section",
          practice: [
            "Explain the critical section problem.",
            "List the three requirements of a correct solution."
          ]
        },
        {
          heading: "Mutex Locks",
          explanation:
            "A mutex lock is a synchronization mechanism that provides mutual exclusion. A thread or process acquires the lock before entering a protected section and releases it after completing the operation.",
          keyPoints: [
            "Protects shared resources.",
            "Only one owner holds a mutex at a time.",
            "Locking and unlocking must be managed correctly.",
            "Incorrect use may cause deadlocks."
          ],
          practice: [
            "Define mutex lock.",
            "Explain its role in synchronization."
          ]
        },
        {
          heading: "Semaphores",
          explanation:
            "A semaphore is a synchronization variable accessed using atomic operations. A counting semaphore can represent multiple available resource units, while a binary semaphore has two logical states.",
          keyPoints: [
            "wait() attempts to acquire or decrement the semaphore.",
            "signal() releases or increments the semaphore.",
            "Binary semaphore has two logical states.",
            "Counting semaphore manages multiple resource instances.",
            "Atomic operations are required."
          ],
          example:
            "wait(semaphore);\n// Critical section\nsignal(semaphore);",
          practice: [
            "Define semaphore.",
            "Differentiate binary and counting semaphores."
          ]
        },
        {
          heading: "Classical Synchronization Problems",
          explanation:
            "Classical synchronization problems demonstrate how processes coordinate access to shared resources. Important examples include producer-consumer, readers-writers and dining philosophers.",
          keyPoints: [
            "Producer-consumer problem uses a shared bounded buffer.",
            "Readers-writers problem coordinates readers and writers.",
            "Dining philosophers illustrates resource allocation and deadlock concerns.",
            "Semaphores and mutex locks can help solve these problems."
          ],
          practice: [
            "Explain producer-consumer problem.",
            "Explain readers-writers problem.",
            "Explain dining philosophers problem."
          ]
        }
      ]
    },

    {
      title: "6. Deadlocks",
      topics: [
        {
          heading: "What is Deadlock?",
          explanation:
            "A deadlock is a situation in which a group of processes is permanently blocked because each process is waiting for a resource held by another process in the group.",
          keyPoints: [
            "Processes cannot proceed.",
            "Each process waits for a resource.",
            "Resources may be held by other waiting processes.",
            "Deadlocks can affect system progress."
          ],
          example:
            "Process P1 holds Resource R1 and waits for R2.\nProcess P2 holds Resource R2 and waits for R1.\n\nBoth wait indefinitely.",
          practice: [
            "Define deadlock.",
            "Give a simple example of deadlock."
          ]
        },
        {
          heading: "Necessary Conditions for Deadlock",
          explanation:
            "A deadlock can occur only when all four Coffman conditions hold simultaneously. These are mutual exclusion, hold and wait, no preemption and circular wait.",
          keyPoints: [
            "Mutual exclusion: a resource cannot be shared simultaneously when it is exclusive.",
            "Hold and wait: a process holds resources while waiting for others.",
            "No preemption: resources cannot be forcibly taken away under the model.",
            "Circular wait: processes form a circular chain of resource waiting."
          ],
          practice: [
            "Explain all four necessary conditions for deadlock."
          ]
        },
        {
          heading: "Deadlock Prevention",
          explanation:
            "Deadlock prevention designs resource allocation rules so that at least one necessary deadlock condition cannot occur.",
          keyPoints: [
            "Reduce mutual exclusion where resources can safely be shared.",
            "Require processes to request resources in advance to reduce hold and wait.",
            "Allow resource preemption where safe.",
            "Impose a consistent ordering on resource requests to prevent circular wait."
          ],
          practice: [
            "Explain deadlock prevention techniques."
          ]
        },
        {
          heading: "Deadlock Avoidance",
          explanation:
            "Deadlock avoidance examines resource requests before granting them. It grants a request only when the resulting allocation keeps the system in a safe state.",
          keyPoints: [
            "Checks resource allocation before granting requests.",
            "Requires information about resource needs.",
            "A safe state has at least one safe execution sequence.",
            "Banker's algorithm is a classic avoidance algorithm."
          ],
          practice: [
            "Define safe state.",
            "Explain deadlock avoidance."
          ]
        },
        {
          heading: "Banker's Algorithm",
          explanation:
            "Banker's algorithm is a deadlock avoidance algorithm. It checks whether granting a resource request leaves the system in a safe state by comparing available resources, current allocations and maximum demands.",
          keyPoints: [
            "Available represents free resource instances.",
            "Max represents maximum resource demand.",
            "Allocation represents currently allocated resources.",
            "Need = Max - Allocation.",
            "A safe sequence demonstrates that all processes can finish in some order."
          ],
          example:
            "Need = Max - Allocation\n\nThe algorithm repeatedly selects a process whose remaining need can be satisfied by the currently available resources. After that process finishes, its allocated resources are returned to the available pool.",
          practice: [
            "Explain Banker's algorithm.",
            "Calculate Need using Max and Allocation matrices."
          ]
        },
        {
          heading: "Deadlock Detection and Recovery",
          explanation:
            "Deadlock detection allows deadlocks to occur and checks whether they exist. Recovery methods may terminate selected processes or reclaim resources where the system permits.",
          keyPoints: [
            "Detection identifies deadlocked processes.",
            "A wait-for graph can help detect deadlocks in certain single-instance resource models.",
            "Recovery may terminate processes.",
            "Recovery may reclaim resources.",
            "The choice involves performance and data-loss considerations."
          ],
          practice: [
            "Explain deadlock detection.",
            "Describe deadlock recovery methods."
          ]
        }
      ]
    },

    {
      title: "7. Memory Management",
      topics: [
        {
          heading: "Introduction to Memory Management",
          explanation:
            "Memory management is an operating system function that controls how main memory is allocated and released to processes. It tracks memory usage and helps provide safe access to memory.",
          keyPoints: [
            "Tracks memory allocation.",
            "Allocates memory to processes.",
            "Releases unused memory.",
            "Supports address translation.",
            "Helps protect process memory."
          ],
          practice: [
            "Define memory management.",
            "Explain its functions."
          ]
        },
        {
          heading: "Logical and Physical Addresses",
          explanation:
            "A logical address is generated by the CPU during program execution. A physical address identifies a location in main memory. The Memory Management Unit (MMU) performs address translation.",
          keyPoints: [
            "Logical address is also called virtual address in many contexts.",
            "Physical address refers to RAM location.",
            "MMU performs address translation.",
            "Relocation supports flexible memory placement."
          ],
          practice: [
            "Differentiate logical and physical addresses.",
            "Explain the function of MMU."
          ]
        },
        {
          heading: "Contiguous Memory Allocation",
          explanation:
            "Contiguous memory allocation assigns each process a continuous block of physical memory. It can use fixed or variable partitions.",
          keyPoints: [
            "Fixed partitioning divides memory into predefined blocks.",
            "Variable partitioning creates blocks based on process requirements.",
            "External fragmentation can occur.",
            "Internal fragmentation can occur."
          ],
          practice: [
            "Explain fixed and variable partitioning."
          ]
        },
        {
          heading: "Fragmentation",
          explanation:
            "Fragmentation is inefficient memory usage caused by unused space. Internal fragmentation is wasted space inside an allocated block. External fragmentation is free space scattered into separate small blocks.",
          keyPoints: [
            "Internal fragmentation occurs inside allocated blocks.",
            "External fragmentation occurs between allocated blocks.",
            "Compaction can reduce external fragmentation in suitable systems.",
            "Paging avoids external fragmentation in physical frame allocation."
          ],
          practice: [
            "Differentiate internal and external fragmentation."
          ]
        },
        {
          heading: "Paging",
          explanation:
            "Paging divides logical memory into fixed-size pages and physical memory into fixed-size frames. A page table maps logical pages to physical frames.",
          keyPoints: [
            "Pages are logical memory blocks.",
            "Frames are physical memory blocks.",
            "Page size and frame size are equal.",
            "Page tables map pages to frames.",
            "Paging avoids external fragmentation in frame allocation."
          ],
          example:
            "Logical Memory:\nPage 0, Page 1, Page 2\n\nPhysical Memory:\nFrame 0, Frame 1, Frame 2, Frame 3\n\nPage Table maps each page to a frame.",
          practice: [
            "Define paging.",
            "Explain page table."
          ]
        },
        {
          heading: "Segmentation",
          explanation:
            "Segmentation divides a program into logical units such as code, data and stack. Each segment has a base address and a limit.",
          keyPoints: [
            "Segments have variable sizes.",
            "Each segment represents a logical program unit.",
            "Segment tables store base and limit information.",
            "External fragmentation may occur."
          ],
          practice: [
            "Define segmentation.",
            "Differentiate paging and segmentation."
          ]
        },
        {
          heading: "Swapping",
          explanation:
            "Swapping moves processes or memory contents between main memory and secondary storage to manage available RAM. Modern operating systems often use more advanced paging-based memory management rather than simple whole-process swapping.",
          keyPoints: [
            "Helps manage limited memory.",
            "Uses secondary storage.",
            "Moving data has time overhead.",
            "Excessive swapping can reduce performance."
          ],
          practice: [
            "Define swapping.",
            "Explain its advantages and disadvantages."
          ]
        }
      ]
    },

    {
      title: "8. Virtual Memory",
      topics: [
        {
          heading: "Introduction to Virtual Memory",
          explanation:
            "Virtual memory provides processes with a logical address space that can be larger than the available physical RAM. The OS and hardware load the required pages into RAM when needed.",
          keyPoints: [
            "Separates logical address space from physical RAM.",
            "Allows programs to use large address spaces.",
            "Uses secondary storage as backing storage.",
            "Supports demand paging.",
            "Requires address translation."
          ],
          practice: [
            "Define virtual memory.",
            "Explain its advantages."
          ]
        },
        {
          heading: "Demand Paging",
          explanation:
            "Demand paging loads a page into memory only when it is required. If a process accesses a page that is not currently in RAM, a page fault occurs.",
          keyPoints: [
            "Loads pages when needed.",
            "Reduces unnecessary initial loading.",
            "Page faults trigger page loading.",
            "Disk access can increase response time."
          ],
          example:
            "Process requests a page\n        |\nIs page in RAM?\n   /          \\\n Yes          No\n  |            |\nContinue    Page Fault\n               |\n          Load page\n               |\n          Continue",
          practice: [
            "Define demand paging.",
            "Explain page fault handling."
          ]
        },
        {
          heading: "Page Fault",
          explanation:
            "A page fault occurs when a process accesses a virtual page that is not currently mapped to a usable physical frame. The OS checks the access, obtains the page if valid and updates the page table.",
          keyPoints: [
            "Occurs when a required page is absent from RAM.",
            "OS validates the memory access.",
            "Page may be loaded from backing storage.",
            "Page table information is updated.",
            "Invalid memory accesses may cause a protection exception."
          ],
          practice: [
            "What is a page fault?",
            "List the steps in page fault handling."
          ]
        },
        {
          heading: "Page Replacement Algorithms",
          explanation:
            "When no free frame is available, the OS may replace an existing page to load the required page. A page replacement algorithm chooses which page should be removed.",
          keyPoints: [
            "FIFO removes the oldest loaded page.",
            "LRU replaces the page least recently used.",
            "Optimal replaces the page whose next use is farthest in the future.",
            "Optimal is mainly used as a theoretical comparison because future references are unknown.",
            "Replacement policy affects page fault rate."
          ],
          practice: [
            "Explain FIFO page replacement.",
            "Explain LRU page replacement.",
            "Compare FIFO and LRU."
          ]
        },
        {
          heading: "FIFO Page Replacement",
          explanation:
            "FIFO replaces the page that entered memory earliest. It is simple to implement using a queue, but it may sometimes produce more page faults when additional frames are added. This behavior is known as Belady's anomaly.",
          example:
            "Reference string: 1, 2, 3, 1\nFrames: 3\n\nAfter loading pages 1, 2 and 3, a reference to 1 is a hit because it is already in memory.",
          practice: [
            "Solve a FIFO page replacement problem.",
            "Define Belady's anomaly."
          ]
        },
        {
          heading: "LRU Page Replacement",
          explanation:
            "Least Recently Used replaces the page that has not been accessed for the longest time. It uses recent access history as an estimate of future requirements.",
          keyPoints: [
            "Uses recent page access history.",
            "Replaces the least recently used page.",
            "Can be implemented using timestamps or suitable data structures.",
            "Implementation requires tracking usage."
          ],
          practice: [
            "Solve an LRU page replacement problem.",
            "Differentiate FIFO and LRU."
          ]
        },
        {
          heading: "Thrashing",
          explanation:
            "Thrashing occurs when a system spends excessive time handling page faults and moving pages between RAM and storage instead of executing useful work.",
          keyPoints: [
            "Caused by excessive paging activity.",
            "CPU utilization may decrease.",
            "Working-set management can help.",
            "Allocating sufficient frames can reduce thrashing."
          ],
          practice: [
            "Define thrashing.",
            "Explain causes and prevention of thrashing."
          ]
        }
      ]
    },

    {
      title: "9. File System Management",
      topics: [
        {
          heading: "Introduction to File Systems",
          explanation:
            "A file system organizes and manages files on storage devices. It provides naming, storage, retrieval, directory management and access control.",
          keyPoints: [
            "Stores and organizes files.",
            "Maintains file information.",
            "Supports directories.",
            "Controls access permissions.",
            "Manages free storage space."
          ],
          practice: [
            "Define file system.",
            "Explain its functions."
          ]
        },
        {
          heading: "File Attributes",
          explanation:
            "File attributes are metadata maintained by the operating system about a file. They help identify the file and manage its access and storage.",
          keyPoints: [
            "Name.",
            "Identifier.",
            "Type.",
            "Location.",
            "Size.",
            "Protection permissions.",
            "Creation and modification timestamps."
          ],
          practice: [
            "Explain different file attributes."
          ]
        },
        {
          heading: "File Operations",
          explanation:
            "The operating system provides operations for creating, opening, reading, writing, closing, renaming and deleting files.",
          keyPoints: [
            "Create makes a new file.",
            "Open prepares a file for access.",
            "Read retrieves data.",
            "Write stores or modifies data.",
            "Close releases the open file handle.",
            "Delete removes a file."
          ],
          practice: [
            "Explain common file operations."
          ]
        },
        {
          heading: "Directory Structures",
          explanation:
            "Directories organize files and provide a way to locate them. Common structures include single-level, two-level, tree-structured and graph-based directories.",
          keyPoints: [
            "Single-level directory stores files in one directory.",
            "Two-level directory separates user directories.",
            "Tree directory supports hierarchy.",
            "Graph directory can support shared links.",
            "Directory organization affects searching and sharing."
          ],
          example:
            "Root\n |\n +-- Documents\n |    +-- Notes.txt\n |\n +-- Pictures\n      +-- Photo.jpg",
          practice: [
            "Explain types of directory structures.",
            "Draw a tree-structured directory."
          ]
        },
        {
          heading: "File Allocation Methods",
          explanation:
            "File allocation determines how disk blocks are assigned to files. Common methods are contiguous allocation, linked allocation and indexed allocation.",
          keyPoints: [
            "Contiguous allocation stores a file in consecutive blocks.",
            "Linked allocation connects file blocks using pointers.",
            "Indexed allocation uses an index block to locate file blocks.",
            "Each method has different performance and fragmentation characteristics."
          ],
          practice: [
            "Explain contiguous allocation.",
            "Differentiate linked and indexed allocation."
          ]
        },
        {
          heading: "Free Space Management",
          explanation:
            "Free space management tracks unused disk blocks so that the file system can allocate them to new or growing files.",
          keyPoints: [
            "Bit map uses bits to represent block availability.",
            "Linked lists connect free blocks.",
            "Grouping stores information about multiple free blocks.",
            "Counting records sequences of consecutive free blocks."
          ],
          practice: [
            "Explain methods of free space management."
          ]
        },
        {
          heading: "File Protection and Permissions",
          explanation:
            "File protection controls which users can read, write or execute files. Operating systems use permissions and access control mechanisms to protect stored information.",
          keyPoints: [
            "Read permission allows reading.",
            "Write permission allows modification.",
            "Execute permission allows execution where applicable.",
            "Ownership and groups help manage permissions.",
            "Access control supports system security."
          ],
          practice: [
            "Explain file permissions.",
            "Differentiate read, write and execute permissions."
          ]
        }
      ]
    },

    {
      title: "10. Disk Scheduling and Security",
      topics: [
        {
          heading: "Introduction to Disk Scheduling",
          explanation:
            "Disk scheduling decides the order in which disk I/O requests are serviced. In traditional hard disk drives, scheduling can reduce head movement and improve access performance.",
          keyPoints: [
            "Manages pending disk requests.",
            "Can reduce disk head movement.",
            "Improves I/O performance.",
            "Different algorithms use different request-ordering rules."
          ],
          practice: [
            "Define disk scheduling.",
            "Explain its purpose."
          ]
        },
        {
          heading: "FCFS Disk Scheduling",
          explanation:
            "First Come First Served services disk requests in the order they arrive. It is simple and fair by arrival order but may cause large head movement.",
          example:
            "Initial head position = 50\nRequests = 82, 170, 43, 140\n\nFCFS order:\n50 -> 82 -> 170 -> 43 -> 140",
          output:
            "Total head movement = |82-50| + |170-82| + |43-170| + |140-43| = 336 cylinders",
          practice: [
            "Solve an FCFS disk scheduling problem."
          ]
        },
        {
          heading: "SSTF Disk Scheduling",
          explanation:
            "Shortest Seek Time First selects the pending disk request closest to the current head position. It can reduce movement but may cause starvation of requests far away.",
          keyPoints: [
            "Selects the nearest pending request.",
            "Often reduces total movement.",
            "May starve distant requests.",
            "Requires comparing pending requests."
          ],
          practice: [
            "Explain SSTF with an example.",
            "Differentiate FCFS and SSTF."
          ]
        },
        {
          heading: "SCAN Disk Scheduling",
          explanation:
            "SCAN moves the disk head in one direction and services requests along the way. After reaching the end of the disk or the chosen boundary, it reverses direction. It is also called the elevator algorithm.",
          keyPoints: [
            "Moves in one direction first.",
            "Services requests along the path.",
            "Reverses direction at the boundary.",
            "Provides more regular service than some simple strategies."
          ],
          practice: [
            "Explain SCAN scheduling.",
            "Why is it called the elevator algorithm?"
          ]
        },
        {
          heading: "C-SCAN and LOOK Algorithms",
          explanation:
            "C-SCAN services requests in one direction and returns to the beginning without servicing requests on the return path. LOOK moves only as far as the last request in the current direction before reversing, while C-LOOK wraps around between the extreme pending requests.",
          keyPoints: [
            "C-SCAN provides more uniform waiting time across cylinders.",
            "LOOK avoids unnecessary movement to the physical disk boundary.",
            "C-LOOK provides circular service between pending request extremes.",
            "The exact head movement depends on direction and disk boundaries."
          ],
          practice: [
            "Differentiate SCAN and C-SCAN.",
            "Differentiate SCAN and LOOK."
          ]
        },
        {
          heading: "Disk Scheduling Comparison",
          explanation:
            "Disk scheduling algorithms can be compared using total head movement, waiting time, fairness and starvation risk. The best algorithm depends on the workload and storage device.",
          keyPoints: [
            "FCFS is simple and follows arrival order.",
            "SSTF chooses the nearest request.",
            "SCAN services requests in both directions.",
            "C-SCAN services in one direction before wrapping around.",
            "LOOK and C-LOOK avoid unnecessary movement to disk boundaries."
          ],
          practice: [
            "Compare FCFS, SSTF, SCAN and C-SCAN."
          ]
        },
        {
          heading: "Operating System Security",
          explanation:
            "Operating system security protects users, processes, files and system resources from unauthorized access and misuse. It combines authentication, authorization, isolation and security updates.",
          keyPoints: [
            "Authentication verifies user identity.",
            "Authorization determines permitted actions.",
            "Access control restricts resource usage.",
            "Encryption protects information.",
            "Updates fix known security weaknesses.",
            "Auditing records important system activities."
          ],
          practice: [
            "Explain the importance of OS security.",
            "Differentiate authentication and authorization."
          ]
        },
        {
          heading: "Protection and Access Control",
          explanation:
            "Protection mechanisms control how processes and users access system objects such as files, memory and devices. Access-control lists and permission models are commonly used.",
          keyPoints: [
            "Protection limits access to resources.",
            "Access-control lists specify permissions.",
            "Least privilege gives only required permissions.",
            "Process isolation limits unwanted interference.",
            "Secure defaults reduce accidental exposure."
          ],
          practice: [
            "Define protection in an OS.",
            "Explain the principle of least privilege."
          ]
        }
      ]
    }
  ],

  importantQuestions: [
    {
      question: "Define Operating System and explain its functions.",
      answer:
        "An Operating System is system software that acts as an interface between users and hardware. Its functions include process management, memory management, file management, device management, security, resource allocation and error handling."
    },
    {
      question: "Explain different types of operating systems.",
      answer:
        "Major types include batch, multiprogramming, multitasking, time-sharing, multiprocessing, real-time and distributed operating systems. They differ in how jobs are processed and resources are managed."
    },
    {
      question: "Differentiate kernel and shell.",
      answer:
        "The kernel is the core part of the operating system that manages hardware and system resources. A shell is an interface through which users interact with the operating system, such as a command-line shell or graphical environment."
    },
    {
      question: "Define process and explain process states.",
      answer:
        "A process is a program in execution. Common process states are new, ready, running, waiting and terminated."
    },
    {
      question: "What is a Process Control Block?",
      answer:
        "PCB is a data structure that stores process information such as process ID, state, program counter, CPU registers, scheduling information and memory information."
    },
    {
      question: "Differentiate process and thread.",
      answer:
        "A process is an executing program with its own resources and address space. A thread is an execution unit within a process. Threads of the same process share many resources but have separate execution states and stacks."
    },
    {
      question: "Explain FCFS CPU scheduling.",
      answer:
        "FCFS stands for First Come First Served. It is a non-preemptive scheduling algorithm that executes processes in arrival order. It is simple but can cause the convoy effect and high waiting time."
    },
    {
      question: "Differentiate SJF and SRTF.",
      answer:
        "SJF selects the ready process with the shortest CPU burst and is commonly non-preemptive. SRTF is its preemptive version and selects the process with the shortest remaining execution time."
    },
    {
      question: "Explain Round Robin scheduling.",
      answer:
        "Round Robin is a preemptive scheduling algorithm that gives each process a fixed time quantum. An unfinished process returns to the ready queue when its quantum expires."
    },
    {
      question: "What is process synchronization?",
      answer:
        "Process synchronization coordinates concurrent processes or threads accessing shared resources. It helps prevent race conditions and maintains data consistency."
    },
    {
      question: "Explain semaphore and mutex.",
      answer:
        "A semaphore is a synchronization variable accessed through atomic wait and signal operations. A mutex is a mutual-exclusion lock that allows only one owner to enter a protected critical section at a time."
    },
    {
      question: "Define deadlock and explain its four conditions.",
      answer:
        "Deadlock occurs when processes wait indefinitely for resources held by one another. Its four necessary conditions are mutual exclusion, hold and wait, no preemption and circular wait."
    },
    {
      question: "Explain Banker's algorithm.",
      answer:
        "Banker's algorithm is a deadlock avoidance algorithm. It checks resource availability, current allocation and maximum demand to determine whether granting a request leaves the system in a safe state."
    },
    {
      question: "Differentiate paging and segmentation.",
      answer:
        "Paging divides memory into fixed-size pages and frames. Segmentation divides a program into logical variable-size segments such as code, data and stack."
    },
    {
      question: "Explain virtual memory and page replacement.",
      answer:
        "Virtual memory allows a process to use a logical address space that can exceed available RAM. When a required page is absent, a page fault occurs. If no free frame is available, a replacement algorithm such as FIFO or LRU may select a page to remove."
    }
  ]
};
