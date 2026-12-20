
module.exports = {
  subject: "Data Structures and Algorithms",
  description:
    "Detailed DSA study material covering algorithm analysis, arrays, linked lists, stacks, queues, searching, sorting, trees, graphs and hashing.",

  syllabus: [
    "Introduction to Data Structures and Algorithms",
    "Algorithm Analysis and Complexity",
    "Arrays and Strings",
    "Linked Lists",
    "Stacks",
    "Queues",
    "Searching and Sorting",
    "Trees and Binary Search Trees",
    "Graphs and Graph Traversal",
    "Hashing"
  ],

  chapters: [
    {
      title: "1. Introduction to Data Structures and Algorithms",
      topics: [
        {
          heading: "What is a Data Structure?",
          explanation:
            "A data structure is a way of organizing and storing data so that it can be accessed and modified efficiently. Different data structures are suitable for different types of operations.",
          keyPoints: [
            "Organizes data systematically.",
            "Makes data operations efficient.",
            "Helps manage large amounts of information.",
            "Examples include arrays, linked lists, stacks, queues and trees."
          ],
          example:
            "int marks[5] = {80, 75, 90, 85, 70};",
          output:
            "The array stores five student marks in consecutive indexed positions.",
          practice: [
            "Define data structure.",
            "List five examples of data structures."
          ]
        },
        {
          heading: "What is an Algorithm?",
          explanation:
            "An algorithm is a finite sequence of clear instructions used to solve a particular problem. It accepts input, processes it and produces the required output.",
          keyPoints: [
            "An algorithm must have clear steps.",
            "It should terminate after a finite number of steps.",
            "It may accept zero or more inputs.",
            "It produces one or more outputs.",
            "It should solve the given problem correctly."
          ],
          example:
            "Algorithm to add two numbers:\n1. Start.\n2. Read A and B.\n3. Calculate SUM = A + B.\n4. Display SUM.\n5. Stop.",
          practice: [
            "Define algorithm.",
            "Write an algorithm to find the largest of two numbers."
          ]
        },
        {
          heading: "Types of Data Structures",
          explanation:
            "Data structures are commonly classified as primitive and non-primitive. Non-primitive structures can be further classified as linear and non-linear.",
          keyPoints: [
            "Primitive: int, char, float and other basic types.",
            "Linear: elements are arranged in a sequence.",
            "Non-linear: elements form hierarchical or network relationships.",
            "Static structures have a fixed size.",
            "Dynamic structures can grow or shrink during execution."
          ],
          example:
            "Linear: Array, Linked List, Stack, Queue\nNon-linear: Tree, Graph",
          practice: [
            "Differentiate linear and non-linear data structures.",
            "Explain static and dynamic data structures."
          ]
        },
        {
          heading: "Operations on Data Structures",
          explanation:
            "Common operations include traversal, insertion, deletion, searching, sorting and updating. The efficiency of these operations depends on the selected data structure.",
          keyPoints: [
            "Traversal visits elements.",
            "Insertion adds an element.",
            "Deletion removes an element.",
            "Searching finds an element.",
            "Sorting arranges elements.",
            "Updating modifies an element."
          ],
          practice: [
            "Explain common data structure operations."
          ]
        }
      ]
    },

    {
      title: "2. Algorithm Analysis and Complexity",
      topics: [
        {
          heading: "Introduction to Complexity Analysis",
          explanation:
            "Algorithm analysis measures the resources required by an algorithm. Time complexity describes how running time grows with input size, while space complexity describes how memory usage grows.",
          keyPoints: [
            "Time complexity measures growth in execution work.",
            "Space complexity measures additional memory requirements.",
            "Input size is commonly represented by n.",
            "Complexity helps compare algorithms."
          ],
          practice: [
            "Define time complexity.",
            "Define space complexity."
          ]
        },
        {
          heading: "Best, Average and Worst Cases",
          explanation:
            "An algorithm can behave differently for different inputs. Best case is the minimum work, average case represents expected work under an input distribution, and worst case is the maximum work for inputs of a given size.",
          keyPoints: [
            "Best case: minimum operations.",
            "Average case: expected operations.",
            "Worst case: maximum operations.",
            "Worst-case analysis gives an upper performance bound."
          ],
          example:
            "Linear Search:\nBest case: Element is at the first position.\nAverage case: Element is around the middle.\nWorst case: Element is at the last position or absent.",
          practice: [
            "Explain the three cases of algorithm analysis."
          ]
        },
        {
          heading: "Big O Notation",
          explanation:
            "Big O notation describes an asymptotic upper bound on an algorithm's growth rate. It is commonly used to express worst-case time complexity.",
          keyPoints: [
            "O(1): Constant time.",
            "O(log n): Logarithmic time.",
            "O(n): Linear time.",
            "O(n log n): Linearithmic time.",
            "O(n²): Quadratic time.",
            "O(2ⁿ): Exponential time."
          ],
          example:
            "for (int i = 0; i < n; i++) {\n    printf(\"%d\", i);\n}\n\nTime Complexity: O(n)",
          practice: [
            "Define Big O notation.",
            "Find the complexity of a single loop."
          ]
        },
        {
          heading: "Omega and Theta Notations",
          explanation:
            "Omega notation represents an asymptotic lower bound. Theta notation represents a tight asymptotic bound when both upper and lower bounds have the same growth rate.",
          keyPoints: [
            "O(f(n)): Upper bound.",
            "Ω(f(n)): Lower bound.",
            "Θ(f(n)): Tight bound.",
            "These notations describe algorithm growth."
          ],
          practice: [
            "Differentiate Big O, Omega and Theta."
          ]
        },
        {
          heading: "Complexity Examples",
          explanation:
            "Loops and nested loops help estimate time complexity. A single loop that processes n elements usually takes O(n). Two nested loops each processing n elements usually take O(n²).",
          example:
            "// Single loop\nfor (int i = 0; i < n; i++) {\n    printf(\"%d\", i);\n}\n// O(n)\n\n// Nested loops\nfor (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        printf(\"*\");\n    }\n}\n// O(n^2)",
          output:
            "The first example performs approximately n iterations. The second performs approximately n × n iterations.",
          practice: [
            "Find the complexity of a nested loop.",
            "Find the complexity of a loop that repeatedly halves n."
          ]
        }
      ]
    },

    {
      title: "3. Arrays and Strings",
      topics: [
        {
          heading: "Introduction to Arrays",
          explanation:
            "An array is a linear data structure that stores elements of the same data type in consecutive memory locations. Each element is accessed using an index.",
          keyPoints: [
            "Stores elements of the same type.",
            "Uses index-based access.",
            "Array indexing in C starts from zero.",
            "A fixed-size array has a declared capacity."
          ],
          syntax:
            "data_type array_name[size];",
          example:
            "int marks[5] = {80, 75, 90, 85, 70};\nprintf(\"%d\", marks[0]);",
          output:
            "80",
          practice: [
            "Define array.",
            "Declare and initialize an integer array."
          ]
        },
        {
          heading: "Array Traversal",
          explanation:
            "Traversal means visiting each element of an array, usually to display, process or calculate values.",
          example:
            "#include <stdio.h>\n\nint main() {\n    int a[5] = {10, 20, 30, 40, 50};\n    for (int i = 0; i < 5; i++) {\n        printf(\"%d \", a[i]);\n    }\n    return 0;\n}",
          output:
            "10 20 30 40 50",
          practice: [
            "Write a C program to display all array elements.",
            "Find the sum of array elements."
          ]
        },
        {
          heading: "Insertion and Deletion in Arrays",
          explanation:
            "Insertion adds an element at a specified position. Deletion removes an element. In a normal array, elements may need to be shifted to maintain the order.",
          keyPoints: [
            "Insertion may require shifting elements right.",
            "Deletion may require shifting elements left.",
            "Operations depend on the position.",
            "Array capacity limits the number of stored elements."
          ],
          example:
            "Original: 10 20 30 40\nInsert 25 at position 3:\n10 20 25 30 40",
          practice: [
            "Write an algorithm to insert an element.",
            "Write an algorithm to delete an element."
          ]
        },
        {
          heading: "Two-Dimensional Arrays",
          explanation:
            "A two-dimensional array stores data in rows and columns. It is useful for representing matrices and tabular information.",
          syntax:
            "data_type array_name[rows][columns];",
          example:
            "#include <stdio.h>\n\nint main() {\n    int a[2][2] = {{1, 2}, {3, 4}};\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 2; j++) {\n            printf(\"%d \", a[i][j]);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}",
          output:
            "1 2\n3 4",
          practice: [
            "Write a program to add two matrices.",
            "Explain two-dimensional arrays."
          ]
        },
        {
          heading: "Strings",
          explanation:
            "A string in C is an array of characters terminated by the null character '\\0'. The string library provides functions for common operations.",
          keyPoints: [
            "A string is stored as a character array.",
            "The null character marks its end.",
            "strlen() calculates string length.",
            "strcpy() copies a string.",
            "strcmp() compares strings.",
            "strcat() joins strings."
          ],
          example:
            "#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char name[] = \"Ravi\";\n    printf(\"Name: %s\\n\", name);\n    printf(\"Length: %zu\", strlen(name));\n    return 0;\n}",
          output:
            "Name: Ravi\nLength: 4",
          practice: [
            "Write a program to find string length.",
            "Explain four string library functions."
          ]
        }
      ]
    },

    {
      title: "4. Linked Lists",
      topics: [
        {
          heading: "Introduction to Linked Lists",
          explanation:
            "A linked list is a dynamic linear data structure made of nodes. Each node stores data and one or more links to other nodes. Unlike arrays, nodes do not need to occupy consecutive memory locations.",
          keyPoints: [
            "Made of nodes.",
            "Each node contains data and links.",
            "Can grow or shrink dynamically.",
            "Insertion and deletion can be efficient when the required node is known."
          ],
          example:
            "HEAD -> [10|next] -> [20|next] -> [30|NULL]",
          practice: [
            "Define linked list.",
            "Differentiate array and linked list."
          ]
        },
        {
          heading: "Node Structure in C",
          explanation:
            "A node in a singly linked list can be represented using a structure containing an integer data field and a pointer to the next node.",
          syntax:
            "struct Node {\n    int data;\n    struct Node *next;\n};",
          example:
            "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node {\n    int data;\n    struct Node *next;\n};\n\nint main() {\n    struct Node *head = malloc(sizeof(struct Node));\n    if (head == NULL) return 1;\n    head->data = 10;\n    head->next = NULL;\n    printf(\"%d\", head->data);\n    free(head);\n    return 0;\n}",
          output:
            "10",
          practice: [
            "Define a linked list node using a C structure."
          ]
        },
        {
          heading: "Singly Linked List",
          explanation:
            "A singly linked list contains nodes where each node points to the next node. Traversal is possible only in the forward direction.",
          keyPoints: [
            "Contains data and next pointer.",
            "First node is accessed through head.",
            "Last node points to NULL.",
            "Uses dynamic memory allocation."
          ],
          example:
            "HEAD -> 10 -> 20 -> 30 -> NULL",
          practice: [
            "Explain singly linked list with a diagram.",
            "Write an algorithm to traverse a singly linked list."
          ]
        },
        {
          heading: "Insertion and Deletion",
          explanation:
            "Insertion adds a node at the beginning, end or a specified position. Deletion removes a node and updates the links so the remaining list stays connected.",
          keyPoints: [
            "Beginning insertion updates head.",
            "End insertion updates the previous last node.",
            "Deletion requires updating links.",
            "Allocated memory should be released when nodes are deleted."
          ],
          practice: [
            "Explain insertion at the beginning.",
            "Explain deletion at the end."
          ]
        },
        {
          heading: "Doubly and Circular Linked Lists",
          explanation:
            "A doubly linked list has both previous and next pointers. A circular linked list connects its last node back to the first node instead of ending with NULL.",
          keyPoints: [
            "Doubly linked list supports forward and backward traversal.",
            "Circular linked list forms a loop.",
            "Circular lists are useful in repeated cyclic processing.",
            "Doubly linked lists require additional memory for previous pointers."
          ],
          example:
            "Doubly: NULL <- 10 <-> 20 <-> 30 -> NULL\n\nCircular: 10 -> 20 -> 30 -> back to 10",
          practice: [
            "Differentiate singly and doubly linked lists.",
            "Explain circular linked lists."
          ]
        }
      ]
    },

    {
      title: "5. Stacks",
      topics: [
        {
          heading: "Introduction to Stack",
          explanation:
            "A stack is a linear data structure that follows the LIFO principle: Last In, First Out. The element inserted last is removed first.",
          keyPoints: [
            "Follows LIFO.",
            "Insertion is called push.",
            "Deletion is called pop.",
            "Top identifies the top element."
          ],
          example:
            "Push: 10, 20, 30\n\nTOP -> 30\n       20\n       10",
          practice: [
            "Define stack.",
            "Explain the LIFO principle."
          ]
        },
        {
          heading: "Stack Operations",
          explanation:
            "The basic stack operations are push, pop, peek and display. Push adds an element, pop removes the top element and peek reads the top element without removing it.",
          keyPoints: [
            "PUSH inserts an element.",
            "POP removes the top element.",
            "PEEK reads the top element.",
            "isEmpty checks whether the stack is empty.",
            "isFull checks whether an array-based stack is full."
          ],
          practice: [
            "Explain push and pop operations.",
            "Define stack overflow and underflow."
          ]
        },
        {
          heading: "Stack Implementation Using Array",
          explanation:
            "An array can implement a stack using a variable called top. Initially top is -1. Push increments top and stores a value. Pop returns the top value and decrements top.",
          example:
            "#include <stdio.h>\n#define SIZE 5\n\nint stack[SIZE];\nint top = -1;\n\nvoid push(int value) {\n    if (top == SIZE - 1) {\n        printf(\"Stack Overflow\\n\");\n        return;\n    }\n    stack[++top] = value;\n}\n\nvoid pop() {\n    if (top == -1) {\n        printf(\"Stack Underflow\\n\");\n        return;\n    }\n    printf(\"Deleted: %d\\n\", stack[top--]);\n}\n\nint main() {\n    push(10);\n    push(20);\n    pop();\n    return 0;\n}",
          output:
            "Deleted: 20",
          practice: [
            "Write a C program to implement stack using an array.",
            "Explain stack overflow and underflow."
          ]
        },
        {
          heading: "Applications of Stack",
          explanation:
            "Stacks are useful when the most recently processed item must be handled first. They are used in function calls, expression evaluation, undo operations and parentheses matching.",
          keyPoints: [
            "Function call management.",
            "Expression conversion and evaluation.",
            "Parentheses matching.",
            "Undo and redo operations.",
            "Backtracking algorithms."
          ],
          practice: [
            "Explain five applications of stack."
          ]
        },
        {
          heading: "Infix, Prefix and Postfix Expressions",
          explanation:
            "Infix places operators between operands, prefix places operators before operands and postfix places operators after operands.",
          example:
            "Infix:   A + B\nPrefix:  + A B\nPostfix: A B +",
          keyPoints: [
            "Infix is commonly used in normal mathematics.",
            "Prefix and postfix do not need the same parentheses rules as infix.",
            "Stacks are useful for expression conversion and evaluation."
          ],
          practice: [
            "Convert A + B * C into postfix form.",
            "Differentiate infix, prefix and postfix."
          ]
        }
      ]
    },

    {
      title: "6. Queues",
      topics: [
        {
          heading: "Introduction to Queue",
          explanation:
            "A queue is a linear data structure that follows FIFO: First In, First Out. The first inserted element is the first one removed.",
          keyPoints: [
            "Follows FIFO.",
            "Insertion takes place at the rear.",
            "Deletion takes place at the front.",
            "Useful in scheduling and waiting-line systems."
          ],
          example:
            "FRONT -> 10 -> 20 -> 30 <- REAR",
          practice: [
            "Define queue.",
            "Explain FIFO with an example."
          ]
        },
        {
          heading: "Queue Operations",
          explanation:
            "The main operations are enqueue, dequeue, peek and display. Enqueue inserts an item at the rear, while dequeue removes an item from the front.",
          keyPoints: [
            "ENQUEUE inserts an element.",
            "DEQUEUE removes an element.",
            "PEEK reads the front element.",
            "Overflow occurs when insertion is not possible.",
            "Underflow occurs when deletion is attempted on an empty queue."
          ],
          practice: [
            "Explain enqueue and dequeue.",
            "Define queue overflow and underflow."
          ]
        },
        {
          heading: "Linear Queue Implementation",
          explanation:
            "An array-based linear queue can use front and rear indexes. It is simple to implement, but deleted positions at the beginning may not be reused without shifting or resetting the queue.",
          example:
            "#include <stdio.h>\n#define SIZE 5\n\nint queue[SIZE];\nint front = 0, rear = -1;\n\nvoid enqueue(int value) {\n    if (rear == SIZE - 1) {\n        printf(\"Queue Full\\n\");\n        return;\n    }\n    queue[++rear] = value;\n}\n\nvoid dequeue() {\n    if (front > rear) {\n        printf(\"Queue Empty\\n\");\n        return;\n    }\n    printf(\"Deleted: %d\\n\", queue[front++]);\n}\n\nint main() {\n    enqueue(10);\n    enqueue(20);\n    dequeue();\n    return 0;\n}",
          output:
            "Deleted: 10",
          practice: [
            "Implement a queue using an array."
          ]
        },
        {
          heading: "Circular Queue",
          explanation:
            "A circular queue connects the final array position back to the first position logically. It reuses freed positions and avoids the wasted-space problem of a simple linear queue.",
          keyPoints: [
            "Uses circular indexing.",
            "Next position can be calculated using modulo.",
            "Reuses empty positions.",
            "Front and rear move around the array."
          ],
          example:
            "next position = (rear + 1) % SIZE",
          practice: [
            "Explain circular queue.",
            "Differentiate linear and circular queues."
          ]
        },
        {
          heading: "Priority Queue and Deque",
          explanation:
            "A priority queue removes elements according to priority rather than only insertion order. A deque, or double-ended queue, allows insertion and deletion at both ends.",
          keyPoints: [
            "Priority queue uses priority values.",
            "Higher-priority elements are processed according to the defined priority rule.",
            "Deque supports operations at front and rear.",
            "Deque may be input-restricted or output-restricted."
          ],
          practice: [
            "Define priority queue.",
            "Explain deque and its types."
          ]
        },
        {
          heading: "Applications of Queue",
          explanation:
            "Queues are used whenever items should be processed in arrival order or according to a scheduling policy.",
          keyPoints: [
            "CPU scheduling.",
            "Printer job scheduling.",
            "Breadth-first graph traversal.",
            "Network packet handling.",
            "Customer service systems."
          ],
          practice: [
            "Explain applications of queues."
          ]
        }
      ]
    },

    {
      title: "7. Searching and Sorting",
      topics: [
        {
          heading: "Linear Search",
          explanation:
            "Linear search checks each element one by one until the target is found or the list ends. It works on both sorted and unsorted arrays.",
          keyPoints: [
            "Checks elements sequentially.",
            "Works on unsorted data.",
            "Best-case time complexity is O(1).",
            "Worst-case time complexity is O(n)."
          ],
          example:
            "#include <stdio.h>\n\nint main() {\n    int a[] = {10, 20, 30, 40, 50};\n    int key = 30, found = -1;\n    for (int i = 0; i < 5; i++) {\n        if (a[i] == key) {\n            found = i;\n            break;\n        }\n    }\n    if (found != -1)\n        printf(\"Found at index %d\", found);\n    else\n        printf(\"Not found\");\n    return 0;\n}",
          output:
            "Found at index 2",
          practice: [
            "Write a C program for linear search.",
            "Explain best and worst cases of linear search."
          ]
        },
        {
          heading: "Binary Search",
          explanation:
            "Binary search repeatedly divides a sorted search range into two halves. It compares the target with the middle element and continues in the appropriate half.",
          keyPoints: [
            "Requires sorted data.",
            "Checks the middle element.",
            "Repeatedly halves the search range.",
            "Time complexity is O(log n)."
          ],
          example:
            "#include <stdio.h>\n\nint main() {\n    int a[] = {10, 20, 30, 40, 50};\n    int low = 0, high = 4, key = 40;\n    int found = -1;\n\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (a[mid] == key) {\n            found = mid;\n            break;\n        } else if (a[mid] < key) {\n            low = mid + 1;\n        } else {\n            high = mid - 1;\n        }\n    }\n\n    if (found != -1)\n        printf(\"Found at index %d\", found);\n    else\n        printf(\"Not found\");\n    return 0;\n}",
          output:
            "Found at index 3",
          practice: [
            "Write a C program for binary search.",
            "Why must data be sorted for binary search?"
          ]
        },
        {
          heading: "Bubble Sort",
          explanation:
            "Bubble sort repeatedly compares adjacent elements and swaps them when they are in the wrong order. After each pass, a largest unsorted element reaches its correct position.",
          keyPoints: [
            "Uses adjacent comparisons.",
            "Simple to understand.",
            "Typical time complexity is O(n²).",
            "An optimized version can stop when no swaps occur."
          ],
          example:
            "#include <stdio.h>\n\nint main() {\n    int a[] = {5, 3, 4, 1, 2};\n    int n = 5;\n\n    for (int i = 0; i < n - 1; i++) {\n        int swapped = 0;\n        for (int j = 0; j < n - i - 1; j++) {\n            if (a[j] > a[j + 1]) {\n                int temp = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = temp;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break;\n    }\n\n    for (int i = 0; i < n; i++)\n        printf(\"%d \", a[i]);\n    return 0;\n}",
          output:
            "1 2 3 4 5",
          practice: [
            "Write a C program for bubble sort.",
            "Explain how bubble sort works."
          ]
        },
        {
          heading: "Selection Sort",
          explanation:
            "Selection sort repeatedly finds the smallest element in the unsorted part and places it at the beginning of that part.",
          keyPoints: [
            "Finds the minimum element.",
            "Swaps it into the correct position.",
            "Time complexity is O(n²) in typical cases.",
            "Uses relatively few swaps."
          ],
          practice: [
            "Write an algorithm for selection sort."
          ]
        },
        {
          heading: "Insertion Sort",
          explanation:
            "Insertion sort builds a sorted section one element at a time. Each new element is inserted into its correct position in the sorted part.",
          keyPoints: [
            "Builds a sorted section gradually.",
            "Works well for small or nearly sorted data.",
            "Worst-case time complexity is O(n²).",
            "Best-case time complexity is O(n)."
          ],
          practice: [
            "Explain insertion sort with an example.",
            "Write a C program for insertion sort."
          ]
        },
        {
          heading: "Merge Sort",
          explanation:
            "Merge sort follows the divide-and-conquer technique. It divides the array into smaller parts, sorts them recursively and merges the sorted parts.",
          keyPoints: [
            "Uses divide and conquer.",
            "Time complexity is O(n log n).",
            "Requires additional memory for merging arrays.",
            "It is a stable sorting algorithm when implemented conventionally."
          ],
          practice: [
            "Explain merge sort with an example.",
            "Write its recurrence relation."
          ]
        },
        {
          heading: "Quick Sort",
          explanation:
            "Quick sort selects a pivot and partitions elements into groups based on their relation to the pivot. It recursively sorts the partitions.",
          keyPoints: [
            "Uses divide and conquer.",
            "Average time complexity is O(n log n).",
            "Worst-case time complexity is O(n²).",
            "Performance depends partly on pivot selection."
          ],
          practice: [
            "Explain quick sort.",
            "Differentiate merge sort and quick sort."
          ]
        },
        {
          heading: "Comparison of Searching and Sorting",
          explanation:
            "Different algorithms have different requirements and performance characteristics. Choosing the correct method depends on data size, ordering and available memory.",
          example:
            "Linear Search: O(n)\nBinary Search: O(log n), sorted input required\nBubble Sort: O(n²)\nSelection Sort: O(n²)\nInsertion Sort: O(n²) worst case\nMerge Sort: O(n log n)\nQuick Sort: O(n log n) average",
          practice: [
            "Compare linear and binary search.",
            "Compare bubble sort and merge sort."
          ]
        }
      ]
    },

    {
      title: "8. Trees and Binary Search Trees",
      topics: [
        {
          heading: "Introduction to Trees",
          explanation:
            "A tree is a non-linear hierarchical data structure made of nodes connected by edges. It has a root node and child relationships.",
          keyPoints: [
            "Root is the topmost node.",
            "Parent has one or more child nodes.",
            "Leaf nodes have no children.",
            "An edge connects two nodes.",
            "A subtree is a tree contained within another tree."
          ],
          example:
            "        A\n       / \\\n      B   C\n     / \\\n    D   E",
          practice: [
            "Define tree.",
            "Explain root, parent, child and leaf nodes."
          ]
        },
        {
          heading: "Binary Tree",
          explanation:
            "A binary tree is a tree in which each node has at most two children, commonly called the left child and right child.",
          keyPoints: [
            "Each node has at most two children.",
            "Left and right child positions are distinct.",
            "Binary trees are used in searching and expression representation.",
            "Different shapes of binary trees have different properties."
          ],
          practice: [
            "Define binary tree.",
            "Explain types of binary trees."
          ]
        },
        {
          heading: "Binary Search Tree",
          explanation:
            "A Binary Search Tree is a binary tree in which values in the left subtree are smaller than the node value and values in the right subtree are larger, assuming unique keys.",
          keyPoints: [
            "Left subtree contains smaller values.",
            "Right subtree contains larger values.",
            "Searching follows the comparison rule.",
            "Performance depends on tree height."
          ],
          example:
            "        50\n       /  \\\n      30   70\n     / \\   / \\\n    20 40 60 80",
          practice: [
            "Define binary search tree.",
            "Construct a BST using 50, 30, 70, 20 and 40."
          ]
        },
        {
          heading: "Tree Traversals",
          explanation:
            "Tree traversal means visiting every node in a defined order. Common depth-first traversals are inorder, preorder and postorder. Level-order traversal visits nodes level by level.",
          keyPoints: [
            "Inorder: Left, Root, Right.",
            "Preorder: Root, Left, Right.",
            "Postorder: Left, Right, Root.",
            "Level order: visit nodes level by level."
          ],
          example:
            "Tree:\n      2\n     / \\\n    1   3\n\nInorder: 1 2 3\nPreorder: 2 1 3\nPostorder: 1 3 2",
          practice: [
            "Find inorder, preorder and postorder for a given tree."
          ]
        },
        {
          heading: "Insertion and Deletion in BST",
          explanation:
            "Insertion places a new key in the correct position according to the BST ordering rule. Deletion handles three cases: a leaf node, a node with one child and a node with two children.",
          keyPoints: [
            "Insertion compares values from the root.",
            "Leaf deletion removes the node directly.",
            "One-child deletion connects the parent to the child.",
            "Two-child deletion commonly uses inorder successor or predecessor."
          ],
          practice: [
            "Explain BST insertion.",
            "Explain the three cases of BST deletion."
          ]
        },
        {
          heading: "AVL Trees",
          explanation:
            "An AVL tree is a self-balancing binary search tree. It maintains a balance factor for each node, usually -1, 0 or +1, and uses rotations when required.",
          keyPoints: [
            "AVL trees are height-balanced.",
            "Balance factor = height(left subtree) - height(right subtree).",
            "Rotations restore balance.",
            "Search, insertion and deletion take O(log n) time."
          ],
          practice: [
            "Define AVL tree.",
            "Explain LL, RR, LR and RL rotations."
          ]
        },
        {
          heading: "Heap and Heap Applications",
          explanation:
            "A heap is a complete binary tree that satisfies a heap-order property. In a max heap, a parent is greater than or equal to its children. In a min heap, a parent is smaller than or equal to its children.",
          keyPoints: [
            "Max heap keeps the largest value at the root.",
            "Min heap keeps the smallest value at the root.",
            "Insertion and removal of the root take O(log n) time.",
            "Heaps are used in priority queues and heap sort."
          ],
          practice: [
            "Differentiate max heap and min heap.",
            "Explain heap sort."
          ]
        }
      ]
    },

    {
      title: "9. Graphs and Graph Traversal",
      topics: [
        {
          heading: "Introduction to Graphs",
          explanation:
            "A graph is a non-linear data structure made of vertices and edges. It represents relationships such as roads between cities, computer networks and social connections.",
          keyPoints: [
            "Vertex represents a node.",
            "Edge represents a connection.",
            "Undirected graph has edges without direction.",
            "Directed graph has edges with direction.",
            "Weighted graph assigns values to edges."
          ],
          example:
            "A ---- B\n|      |\nC ---- D",
          practice: [
            "Define graph.",
            "Differentiate directed and undirected graphs."
          ]
        },
        {
          heading: "Graph Representation",
          explanation:
            "Graphs can be represented using an adjacency matrix or adjacency list. The matrix stores edge information in a two-dimensional array. The list stores the neighbors of each vertex.",
          keyPoints: [
            "Adjacency matrix uses O(V²) space.",
            "Adjacency list uses O(V + E) space.",
            "Matrix can be convenient for dense graphs.",
            "List is often efficient for sparse graphs."
          ],
          example:
            "Edges: A-B, A-C, B-C\n\nAdjacency List:\nA: B, C\nB: A, C\nC: A, B",
          practice: [
            "Explain adjacency matrix.",
            "Differentiate adjacency matrix and adjacency list."
          ]
        },
        {
          heading: "Breadth First Search (BFS)",
          explanation:
            "BFS explores a graph level by level, starting from a selected vertex. It uses a queue to keep track of vertices waiting to be visited.",
          keyPoints: [
            "Uses a queue.",
            "Visits nearby vertices first.",
            "Can find shortest paths in unweighted graphs.",
            "Time complexity with adjacency lists is O(V + E)."
          ],
          example:
            "BFS pseudocode:\n1. Mark start vertex visited.\n2. Insert it into queue.\n3. Remove a vertex from queue.\n4. Visit each unvisited neighbor.\n5. Mark neighbor visited and enqueue it.\n6. Repeat until queue is empty.",
          practice: [
            "Explain BFS with an example.",
            "Why does BFS use a queue?"
          ]
        },
        {
          heading: "Depth First Search (DFS)",
          explanation:
            "DFS explores as far as possible along a path before backtracking. It can be implemented using recursion or an explicit stack.",
          keyPoints: [
            "Uses recursion or a stack.",
            "Explores one path deeply.",
            "Useful for connectivity and cycle-related problems.",
            "Time complexity with adjacency lists is O(V + E)."
          ],
          example:
            "DFS pseudocode:\n1. Mark the current vertex visited.\n2. Process the current vertex.\n3. Visit each unvisited neighbor recursively.\n4. Stop when no unvisited neighbor remains.",
          practice: [
            "Explain DFS with an example.",
            "Differentiate BFS and DFS."
          ]
        },
        {
          heading: "Minimum Spanning Tree",
          explanation:
            "A spanning tree connects all vertices of a connected undirected graph without cycles. A minimum spanning tree is a spanning tree with the minimum total edge weight.",
          keyPoints: [
            "Contains all vertices.",
            "Contains exactly V - 1 edges for V vertices.",
            "Has no cycles.",
            "Kruskal's and Prim's algorithms find minimum spanning trees."
          ],
          practice: [
            "Define minimum spanning tree.",
            "Explain Kruskal's algorithm."
          ]
        },
        {
          heading: "Shortest Path Algorithms",
          explanation:
            "Shortest path algorithms find minimum-cost paths between vertices. Dijkstra's algorithm works with non-negative edge weights. Bellman-Ford can handle negative edges but not reachable negative-weight cycles when seeking finite shortest paths.",
          keyPoints: [
            "Dijkstra handles non-negative edge weights.",
            "Bellman-Ford supports negative edge weights.",
            "Floyd-Warshall finds all-pairs shortest paths.",
            "Shortest path algorithms are used in route planning."
          ],
          practice: [
            "Explain Dijkstra's algorithm.",
            "Differentiate Dijkstra and Bellman-Ford."
          ]
        },
        {
          heading: "Topological Sorting",
          explanation:
            "Topological sorting produces a linear ordering of vertices in a directed acyclic graph (DAG) such that every directed edge goes from an earlier vertex to a later vertex.",
          keyPoints: [
            "Works on directed acyclic graphs.",
            "Represents dependency order.",
            "Can be implemented using DFS or Kahn's algorithm.",
            "Used in task scheduling and course prerequisites."
          ],
          practice: [
            "Define topological sorting.",
            "Explain one application of topological sorting."
          ]
        }
      ]
    },

    {
      title: "10. Hashing",
      topics: [
        {
          heading: "Introduction to Hashing",
          explanation:
            "Hashing is a technique that maps a key to an index in a hash table using a hash function. It supports efficient insertion, searching and deletion on average.",
          keyPoints: [
            "Uses a hash function.",
            "Maps keys to table positions.",
            "Average operations can be O(1) with a good design.",
            "Collisions must be handled."
          ],
          example:
            "Hash Function: h(key) = key % 10\n\nKey = 25\nh(25) = 25 % 10 = 5",
          practice: [
            "Define hashing.",
            "Explain the purpose of a hash function."
          ]
        },
        {
          heading: "Hash Functions",
          explanation:
            "A hash function converts a key into a hash-table index. A good hash function distributes keys uniformly and reduces collisions.",
          keyPoints: [
            "Should be efficient to calculate.",
            "Should distribute keys well.",
            "Should map valid keys to table positions.",
            "Different keys may still produce the same index."
          ],
          example:
            "Division Method:\nh(key) = key % table_size",
          practice: [
            "Explain the division method of hashing.",
            "Calculate hash positions for selected keys."
          ]
        },
        {
          heading: "Collision",
          explanation:
            "A collision occurs when two or more keys map to the same hash-table index. Collision resolution techniques are used to store and retrieve these keys correctly.",
          keyPoints: [
            "Different keys may have the same hash value.",
            "Collision is normal in hashing.",
            "A suitable resolution technique is required.",
            "Load factor affects collision behavior."
          ],
          practice: [
            "Define collision in hashing.",
            "Why do collisions occur?"
          ]
        },
        {
          heading: "Separate Chaining",
          explanation:
            "Separate chaining handles collisions by storing multiple keys at the same table index in a linked list or another collection.",
          example:
            "Index 0: 10 -> 20\nIndex 1: 11\nIndex 2: 12 -> 22\n\nKeys 10 and 20 share index 0.",
          keyPoints: [
            "Uses a collection at each index.",
            "Linked lists are commonly used.",
            "Multiple keys can occupy the same bucket.",
            "Additional memory is needed for links."
          ],
          practice: [
            "Explain separate chaining with an example."
          ]
        },
        {
          heading: "Open Addressing",
          explanation:
            "Open addressing stores all keys directly in the hash table. When a collision occurs, the algorithm searches for another available position.",
          keyPoints: [
            "Linear probing checks the next positions.",
            "Quadratic probing uses quadratic gaps.",
            "Double hashing uses a second hash function.",
            "The table must have available space for insertion."
          ],
          example:
            "Linear Probing:\nh(key, i) = (h(key) + i) % table_size",
          practice: [
            "Explain linear probing.",
            "Differentiate chaining and open addressing."
          ]
        },
        {
          heading: "Load Factor and Hashing Applications",
          explanation:
            "The load factor is the ratio of stored elements to the total number of hash-table positions. It helps measure how full a hash table is. Hashing is used in dictionaries, symbol tables, caches and database indexes.",
          keyPoints: [
            "Load factor = number of stored keys / table size.",
            "A high load factor can increase collisions.",
            "Resizing may be used to manage table occupancy.",
            "Hashing supports fast average lookup."
          ],
          example:
            "Stored keys = 6\nTable size = 10\nLoad factor = 6 / 10 = 0.6",
          output:
            "Load factor = 0.6",
          practice: [
            "Define load factor.",
            "Explain applications of hashing."
          ]
        }
      ]
    }
  ],

  importantQuestions: [
    {
      question: "Define data structure and explain its types.",
      answer:
        "A data structure organizes data for efficient access and modification. Primitive structures include basic types. Non-primitive structures include linear structures such as arrays and stacks and non-linear structures such as trees and graphs."
    },
    {
      question: "Define algorithm and explain its characteristics.",
      answer:
        "An algorithm is a finite sequence of clear steps to solve a problem. It should have input, output, definiteness, finiteness and effectiveness."
    },
    {
      question: "Explain time complexity and space complexity.",
      answer:
        "Time complexity describes how execution work grows with input size. Space complexity describes how memory requirements grow with input size."
    },
    {
      question: "Explain Big O, Omega and Theta notation.",
      answer:
        "Big O represents an asymptotic upper bound, Omega represents a lower bound and Theta represents a tight bound on algorithm growth."
    },
    {
      question: "What is an array? Explain its advantages and disadvantages.",
      answer:
        "An array stores same-type elements in consecutive memory locations. It provides fast index-based access, but a fixed-size array can be difficult to resize and insertion or deletion may require shifting elements."
    },
    {
      question: "Differentiate array and linked list.",
      answer:
        "Arrays store elements in consecutive memory locations and support fast index access. Linked lists store nodes connected using pointers and support flexible size changes, but require sequential traversal."
    },
    {
      question: "Explain stack operations and applications.",
      answer:
        "A stack follows LIFO. Push inserts, pop removes and peek reads the top element. Applications include function calls, expression evaluation, undo operations and parentheses matching."
    },
    {
      question: "Differentiate stack and queue.",
      answer:
        "A stack follows LIFO and inserts and removes at the top. A queue follows FIFO and inserts at the rear and removes from the front."
    },
    {
      question: "Explain linear search and binary search.",
      answer:
        "Linear search checks elements one by one and works on unsorted data. Binary search repeatedly halves a sorted search range and has O(log n) time complexity."
    },
    {
      question: "Explain bubble sort and selection sort.",
      answer:
        "Bubble sort compares adjacent elements and swaps them when required. Selection sort repeatedly finds the minimum element and places it at the next sorted position. Both typically take O(n²) time."
    },
    {
      question: "Explain merge sort and quick sort.",
      answer:
        "Merge sort divides an array, recursively sorts its parts and merges them. It takes O(n log n) time. Quick sort partitions around a pivot and sorts the partitions recursively; its average time is O(n log n), while its worst case is O(n²)."
    },
    {
      question: "Define tree and explain tree traversals.",
      answer:
        "A tree is a hierarchical non-linear data structure. Inorder visits left, root and right. Preorder visits root, left and right. Postorder visits left, right and root. Level order visits nodes level by level."
    },
    {
      question: "What is a Binary Search Tree?",
      answer:
        "A Binary Search Tree is a binary tree where smaller values are placed in the left subtree and larger values in the right subtree, assuming unique keys. Its search performance depends on its height."
    },
    {
      question: "Differentiate BFS and DFS.",
      answer:
        "BFS visits vertices level by level using a queue. DFS explores a path deeply using recursion or a stack before backtracking."
    },
    {
      question: "Define hashing and explain collision resolution techniques.",
      answer:
        "Hashing maps keys to table indexes using a hash function. Collisions can be handled using separate chaining, linear probing, quadratic probing and double hashing."
    }
  ]
};
