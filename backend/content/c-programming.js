
module.exports = {
  subject: "C Programming",
  description:
    "Complete beginner-friendly C programming study material with explanations, syntax, programs, outputs and practice questions.",

  syllabus: [
    "Introduction to C Programming",
    "Variables, Constants and Data Types",
    "Operators and Expressions",
    "Conditional Statements",
    "Loops",
    "Arrays and Strings",
    "Functions and Recursion",
    "Pointers",
    "Structures and Unions",
    "File Handling"
  ],

  chapters: [
    {
      title: "Introduction to C Programming",
      topics: [
        {
          title: "What is C Programming?",
          explanation:
            "C is a general-purpose, procedural programming language developed by Dennis Ritchie at Bell Laboratories in the early 1970s. It is widely used for system programming, embedded systems and application development. C provides direct memory access through pointers and supports structured programming.",
          keyPoints: [
            "C is a procedural programming language.",
            "C is a compiled language.",
            "C supports functions and structured programming.",
            "C is widely used in operating systems and embedded systems."
          ],
          example: `#include <stdio.h>

int main() {
    printf("Hello, World!");
    return 0;
}`,
          output: "Hello, World!"
        },
        {
          title: "Structure of a C Program",
          explanation:
            "A C program normally contains header files, the main function, variable declarations, executable statements and a return statement. Execution starts from the main function.",
          keyPoints: [
            "#include is used to include header files.",
            "main() is the starting point of program execution.",
            "printf() displays output.",
            "return 0 indicates successful program termination."
          ],
          example: `#include <stdio.h>

int main() {
    int a = 10;
    int b = 20;
    int sum = a + b;

    printf("Sum = %d", sum);
    return 0;
}`,
          output: "Sum = 30"
        }
      ],
      practice: [
        "Write a C program to display your name.",
        "Write a program to add two integers.",
        "Write a program to calculate the area of a rectangle."
      ]
    },

    {
      title: "Variables, Constants and Data Types",
      topics: [
        {
          title: "Variables",
          explanation:
            "A variable is a named memory location used to store a value. The value stored in a variable can change during program execution. Every variable must be declared with a data type before it is used.",
          keyPoints: [
            "Variable names should be meaningful.",
            "A variable must be declared before use.",
            "C is case-sensitive.",
            "Variable names cannot contain spaces."
          ],
          syntax: "data_type variable_name = value;",
          example: `#include <stdio.h>

int main() {
    int age = 20;
    float marks = 85.5;

    printf("Age = %d\\n", age);
    printf("Marks = %.1f", marks);

    return 0;
}`,
          output: "Age = 20\nMarks = 85.5"
        },
        {
          title: "Data Types",
          explanation:
            "Data types specify the kind of value a variable can store. Common C data types include int for integers, char for characters, float for decimal values and double for higher-precision decimal values.",
          keyPoints: [
            "int stores integer values.",
            "char stores a character.",
            "float stores decimal values.",
            "double stores double-precision decimal values.",
            "Actual type sizes depend on the compiler and platform."
          ],
          example: `#include <stdio.h>

int main() {
    int number = 100;
    char grade = 'A';
    float percentage = 92.5;
    double price = 1250.75;

    printf("%d\\n", number);
    printf("%c\\n", grade);
    printf("%.1f\\n", percentage);
    printf("%.2lf", price);

    return 0;
}`,
          output: "100\nA\n92.5\n1250.75"
        }
      ],
      practice: [
        "Declare variables for student name, USN, age and marks.",
        "Write a program to calculate the average of three numbers.",
        "Write a program to convert Celsius into Fahrenheit."
      ]
    },

    {
      title: "Operators and Expressions",
      topics: [
        {
          title: "Arithmetic Operators",
          explanation:
            "Arithmetic operators perform mathematical operations. The main operators are addition (+), subtraction (-), multiplication (*), division (/) and modulus (%). The modulus operator returns the remainder of integer division.",
          keyPoints: [
            "+ performs addition.",
            "- performs subtraction.",
            "* performs multiplication.",
            "/ performs division.",
            "% returns the remainder."
          ],
          example: `#include <stdio.h>

int main() {
    int a = 10, b = 3;

    printf("Addition = %d\\n", a + b);
    printf("Subtraction = %d\\n", a - b);
    printf("Multiplication = %d\\n", a * b);
    printf("Division = %d\\n", a / b);
    printf("Remainder = %d", a % b);

    return 0;
}`,
          output:
            "Addition = 13\nSubtraction = 7\nMultiplication = 30\nDivision = 3\nRemainder = 1"
        },
        {
          title: "Relational and Logical Operators",
          explanation:
            "Relational operators compare two values and produce either true (1) or false (0). Logical operators combine or reverse conditions. These operators are commonly used in decision-making statements.",
          keyPoints: [
            "== checks equality.",
            "!= checks inequality.",
            "> and < compare values.",
            "&& represents logical AND.",
            "|| represents logical OR.",
            "! represents logical NOT."
          ],
          example: `#include <stdio.h>

int main() {
    int age = 20;

    printf("%d\\n", age >= 18);
    printf("%d", age < 18 || age == 20);

    return 0;
}`,
          output: "1\n1"
        }
      ],
      practice: [
        "Write a program to find the remainder of two numbers.",
        "Write a program to check whether a number is greater than 100.",
        "Write a program to check whether a student passed using logical operators."
      ]
    },

    {
      title: "Conditional Statements",
      topics: [
        {
          title: "if-else Statement",
          explanation:
            "The if-else statement is used to execute different blocks of code depending on whether a condition is true or false.",
          syntax: `if (condition) {
    // statements
} else {
    // statements
}`,
          example: `#include <stdio.h>

int main() {
    int number = 7;

    if (number % 2 == 0) {
        printf("Even number");
    } else {
        printf("Odd number");
    }

    return 0;
}`,
          output: "Odd number"
        },
        {
          title: "Switch Statement",
          explanation:
            "The switch statement selects one block from several alternatives based on the value of an expression. The break statement prevents execution from continuing into the next case.",
          example: `#include <stdio.h>

int main() {
    int choice = 2;

    switch (choice) {
        case 1:
            printf("Monday");
            break;
        case 2:
            printf("Tuesday");
            break;
        default:
            printf("Invalid choice");
    }

    return 0;
}`,
          output: "Tuesday"
        }
      ],
      practice: [
        "Write a program to find the largest of three numbers.",
        "Write a program to check positive, negative or zero.",
        "Create a simple calculator using switch."
      ]
    },

    {
      title: "Loops",
      topics: [
        {
          title: "for Loop",
          explanation:
            "A for loop repeatedly executes a block of statements. It is useful when the number of repetitions is known.",
          syntax: "for (initialization; condition; update) { statements; }",
          example: `#include <stdio.h>

int main() {
    int i;

    for (i = 1; i <= 5; i++) {
        printf("%d ", i);
    }

    return 0;
}`,
          output: "1 2 3 4 5"
        },
        {
          title: "while and do-while Loops",
          explanation:
            "A while loop checks its condition before executing the loop body. A do-while loop executes the body at least once before checking its condition.",
          example: `#include <stdio.h>

int main() {
    int i = 1;

    while (i <= 3) {
        printf("%d ", i);
        i++;
    }

    return 0;
}`,
          output: "1 2 3"
        }
      ],
      practice: [
        "Print numbers from 1 to 100.",
        "Find the sum of the first N natural numbers.",
        "Find the factorial of a number.",
        "Print a multiplication table."
      ]
    },

    {
      title: "Arrays and Strings",
      topics: [
        {
          title: "One-Dimensional Arrays",
          explanation:
            "An array stores multiple values of the same data type under one name. Each element is accessed using an index starting from zero.",
          syntax: "data_type array_name[size];",
          example: `#include <stdio.h>

int main() {
    int marks[5] = {80, 75, 90, 85, 95};
    int i;

    for (i = 0; i < 5; i++) {
        printf("%d ", marks[i]);
    }

    return 0;
}`,
          output: "80 75 90 85 95"
        },
        {
          title: "Strings",
          explanation:
            "A string in C is an array of characters terminated by the null character '\\0'. Standard string functions are available through string.h.",
          example: `#include <stdio.h>
#include <string.h>

int main() {
    char name[] = "LearnShare";

    printf("Name = %s\\n", name);
    printf("Length = %lu",
           (unsigned long)strlen(name));

    return 0;
}`,
          output: "Name = LearnShare\nLength = 10"
        }
      ],
      practice: [
        "Find the largest element in an array.",
        "Calculate the sum of array elements.",
        "Reverse a string.",
        "Find the length of a string."
      ]
    },

    {
      title: "Functions and Recursion",
      topics: [
        {
          title: "Functions",
          explanation:
            "A function is a reusable block of code that performs a specific task. Functions improve modularity, readability and code reuse.",
          syntax: `return_type function_name(parameters) {
    // statements
}`,
          example: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    printf("Sum = %d", add(10, 20));
    return 0;
}`,
          output: "Sum = 30"
        },
        {
          title: "Recursion",
          explanation:
            "Recursion is a technique in which a function calls itself. Every recursive function should have a base condition to stop further calls.",
          example: `#include <stdio.h>

int factorial(int n) {
    if (n <= 1)
        return 1;

    return n * factorial(n - 1);
}

int main() {
    printf("%d", factorial(5));
    return 0;
}`,
          output: "120"
        }
      ],
      practice: [
        "Create a function to find the square of a number.",
        "Find factorial using recursion.",
        "Write a recursive program to calculate the sum of natural numbers."
      ]
    },

    {
      title: "Pointers",
      topics: [
        {
          title: "Introduction to Pointers",
          explanation:
            "A pointer is a variable that stores the memory address of another variable. The address-of operator (&) obtains an address, and the dereference operator (*) accesses the value stored at that address.",
          syntax: "data_type *pointer_name;",
          example: `#include <stdio.h>

int main() {
    int number = 25;
    int *ptr = &number;

    printf("Value = %d\\n", number);
    printf("Through pointer = %d", *ptr);

    return 0;
}`,
          output: "Value = 25\nThrough pointer = 25"
        }
      ],
      practice: [
        "Print the address of a variable.",
        "Access a variable using a pointer.",
        "Swap two numbers using pointers."
      ]
    },

    {
      title: "Structures and Unions",
      topics: [
        {
          title: "Structures",
          explanation:
            "A structure is a user-defined data type that groups related variables of different data types under one name.",
          syntax: `struct Student {
    int id;
    char name[30];
    float marks;
};`,
          example: `#include <stdio.h>

struct Student {
    int id;
    char name[30];
    float marks;
};

int main() {
    struct Student s = {1, "Arun", 88.5};

    printf("ID = %d\\n", s.id);
    printf("Name = %s\\n", s.name);
    printf("Marks = %.1f", s.marks);

    return 0;
}`,
          output: "ID = 1\nName = Arun\nMarks = 88.5"
        },
        {
          title: "Unions",
          explanation:
            "A union is a user-defined data type in which all members share the same memory location. Normally, only one member's stored value should be used at a time.",
          keyPoints: [
            "Structure members have separate storage.",
            "Union members share storage.",
            "The size of a union is sufficient for its largest member, subject to alignment."
          ]
        }
      ],
      practice: [
        "Create a structure to store student details.",
        "Store and display employee information using a structure.",
        "Write a program demonstrating a union."
      ]
    },

    {
      title: "File Handling",
      topics: [
        {
          title: "File Operations",
          explanation:
            "File handling allows a C program to store and retrieve information from files. The FILE pointer and functions such as fopen, fprintf, fscanf and fclose are used for file operations.",
          keyPoints: [
            "fopen() opens a file.",
            "fprintf() writes formatted data.",
            "fscanf() reads formatted data.",
            "fclose() closes a file.",
            "Always check whether fopen() successfully opened the file."
          ],
          example: `#include <stdio.h>

int main() {
    FILE *fp = fopen("student.txt", "w");

    if (fp == NULL) {
        printf("File could not be opened");
        return 1;
    }

    fprintf(fp, "Welcome to LearnShare");
    fclose(fp);

    printf("Data written successfully");

    return 0;
}`,
          output: "Data written successfully"
        }
      ],
      practice: [
        "Write data into a text file.",
        "Read and display file contents.",
        "Append new information to an existing file."
      ]
    }
  ],

  importantQuestions: [
    {
      question: "What is C programming?",
      answer:
        "C is a general-purpose procedural programming language used for system programming and application development."
    },
    {
      question: "What is the difference between while and do-while?",
      answer:
        "while checks the condition before executing the loop body. do-while executes the body once before checking the condition."
    },
    {
      question: "What is an array?",
      answer:
        "An array is a collection of elements of the same data type stored under one name and accessed using indexes."
    },
    {
      question: "What is a pointer?",
      answer:
        "A pointer is a variable that stores the memory address of another variable."
    },
    {
      question: "What is recursion?",
      answer:
        "Recursion is a programming technique in which a function calls itself until a base condition is reached."
    },
    {
      question: "What is a structure?",
      answer:
        "A structure is a user-defined data type that groups variables of different data types."
    }
  ]
};
