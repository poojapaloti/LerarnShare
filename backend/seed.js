
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const {
  User,
  Course,
  Resource,
  Quiz
} = require("./models");

const subjects = [
  {
    title: "C Programming Fundamentals",
    subject: "C Programming",
    description: "Learn C programming from basics to functions, arrays and pointers.",
    url: "https://www.learn-c.org/",
    lessons: [
      {
        title: "Introduction to C",
        description: "Understand the structure of a C program.",
        content: `C is a general-purpose procedural programming language.

Important points:
1. C programs use functions.
2. Execution starts from main().
3. Statements usually end with a semicolon.
4. Header files provide library functions.

Basic program:

#include <stdio.h>

int main() {
    printf("Hello, World!");
    return 0;
}

Explanation:
#include <stdio.h> includes standard input/output functions.
main() is the starting function.
printf() displays output.
return 0 indicates successful execution.`
      },
      {
        title: "Variables, Conditions and Loops",
        description: "Learn variables, data types, if-else and loops.",
        content: `Variables store data.

Common data types:
int     - integer
float   - decimal number
char    - single character
double  - higher precision decimal

Example:

int age = 20;
float marks = 85.5;

If-else example:

if (age >= 18) {
    printf("Adult");
} else {
    printf("Minor");
}

For loop:

for (int i = 1; i <= 5; i++) {
    printf("%d", i);
}

Important: Use loops to repeat statements.`
      }
    ]
  },
  {
    title: "C++ Programming",
    subject: "C++",
    description: "Learn object-oriented programming, classes, objects and inheritance.",
    url: "https://www.learncpp.com/",
    lessons: [
      {
        title: "C++ Basics and Input Output",
        description: "Understand C++ program structure and console input/output.",
        content: `C++ supports procedural and object-oriented programming.

Example:

#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 20;
    cout << "Sum = " << a + b;
    return 0;
}

Important points:
- cout displays output.
- cin accepts input.
- #include <iostream> provides input/output.
- Every C++ program starts execution from main().`
      },
      {
        title: "Classes and Objects",
        description: "Understand the basic concept of OOP.",
        content: `A class is a blueprint for creating objects.
An object is an instance of a class.

Example:

#include <iostream>
using namespace std;

class Student {
public:
    string name;

    void display() {
        cout << name;
    }
};

int main() {
    Student s;
    s.name = "Rahul";
    s.display();
}

OOP concepts:
1. Encapsulation
2. Inheritance
3. Polymorphism
4. Abstraction`
      }
    ]
  },
  {
    title: "Java Programming",
    subject: "Java",
    description: "Learn Java syntax, OOP, classes, objects and exception handling.",
    url: "https://dev.java/learn/",
    lessons: [
      {
        title: "Java Introduction",
        description: "Learn the Java program structure.",
        content: `Java is an object-oriented programming language.

Example:

class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}

Important points:
- Java is platform independent through the JVM.
- javac compiles Java source code.
- java runs the compiled program.
- main() is the program entry point.`
      },
      {
        title: "Inheritance and Polymorphism",
        description: "Learn important OOP features in Java.",
        content: `Inheritance allows one class to reuse another class.

Example:

class Animal {
    void sound() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Barking");
    }
}

Polymorphism means one interface or method can have different forms.

Important concepts:
- extends keyword
- method overriding
- method overloading
- super keyword`
      }
    ]
  },
  {
    title: "Python Programming",
    subject: "Python",
    description: "Learn Python syntax, data structures, functions and file handling.",
    url: "https://docs.python.org/3/tutorial/",
    lessons: [
      {
        title: "Python Basics",
        description: "Variables, data types and output.",
        content: `Python is a high-level programming language.

Example:

name = "Student"
age = 20

print("Welcome", name)
print("Age:", age)

Common data types:
int, float, str, bool, list, tuple, set, dict.

Python uses indentation to define code blocks.`
      },
      {
        title: "Conditions, Loops and Functions",
        description: "Learn decision making and reusable code.",
        content: `Condition:

marks = 80

if marks >= 40:
    print("Pass")
else:
    print("Fail")

Loop:

for i in range(1, 6):
    print(i)

Function:

def add(a, b):
    return a + b

print(add(10, 20))

Functions help organize reusable program logic.`
      }
    ]
  },
  {
    title: "HTML Web Development",
    subject: "HTML",
    description: "Learn webpage structure, forms, links, tables and semantic HTML.",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    lessons: [
      {
        title: "HTML Structure",
        description: "Understand the basic structure of a webpage.",
        content: `HTML stands for HyperText Markup Language.

Basic HTML:

<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Welcome</h1>
    <p>My first webpage.</p>
</body>
</html>

Important tags:
<h1> heading
<p> paragraph
<a> hyperlink
<img> image
<ul> unordered list
<table> table`
      },
      {
        title: "HTML Forms and Tables",
        description: "Create forms and display tabular information.",
        content: `Form example:

<form>
    <label>Name</label>
    <input type="text" name="name">

    <label>Email</label>
    <input type="email" name="email">

    <button type="submit">Submit</button>
</form>

Table example:

<table>
    <tr>
        <th>Name</th>
        <th>Marks</th>
    </tr>
    <tr>
        <td>Rahul</td>
        <td>90</td>
    </tr>
</table>

Use labels to make forms easier to understand.`
      }
    ]
  },
  {
    title: "CSS Styling",
    subject: "CSS",
    description: "Learn selectors, colors, layouts, Flexbox and responsive design.",
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    lessons: [
      {
        title: "CSS Basics",
        description: "Learn how to style HTML elements.",
        content: `CSS stands for Cascading Style Sheets.

Example:

h1 {
    color: blue;
    text-align: center;
}

p {
    font-size: 18px;
    color: #333;
}

Types of CSS:
1. Inline CSS
2. Internal CSS
3. External CSS

CSS controls colors, fonts, spacing and layout.`
      },
      {
        title: "Flexbox and Responsive Design",
        description: "Create flexible layouts for different screen sizes.",
        content: `Flexbox example:

.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}

Responsive design example:

@media (max-width: 600px) {
    .container {
        flex-direction: column;
    }
}

Important properties:
display, flex-direction, justify-content,
align-items, gap, flex-wrap.`
      }
    ]
  },
  {
    title: "JavaScript Programming",
    subject: "JavaScript",
    description: "Learn variables, functions, arrays, DOM and events.",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
    lessons: [
      {
        title: "JavaScript Fundamentals",
        description: "Variables, operators and functions.",
        content: `JavaScript adds interactivity to webpages.

Variables:

let name = "Student";
const age = 20;

Function:

function add(a, b) {
    return a + b;
}

console.log(add(10, 20));

Use let for reassignable variables and const
when the variable binding should not be reassigned.`
      },
      {
        title: "DOM and Events",
        description: "Change webpage content using JavaScript.",
        content: `DOM means Document Object Model.

Example HTML:

<p id="message">Hello</p>
<button onclick="changeText()">Click</button>

JavaScript:

function changeText() {
    document.getElementById("message").textContent =
        "Welcome to LearnShare!";
}

Important DOM methods:
getElementById()
querySelector()
addEventListener()
textContent`
      }
    ]
  },
  {
    title: "DBMS and SQL",
    subject: "DBMS",
    description: "Learn database concepts, keys, normalization and SQL queries.",
    url: "https://www.w3schools.com/sql/",
    lessons: [
      {
        title: "Database Concepts and Keys",
        description: "Understand tables, records and database keys.",
        content: `DBMS stands for Database Management System.

Important terms:
- Table: collection of rows and columns.
- Record: one row in a table.
- Attribute: a column.
- Primary key: uniquely identifies a row.
- Foreign key: references another table.

Example:

STUDENT(
    student_id PRIMARY KEY,
    name,
    department
)

Normalization helps reduce data redundancy.`
      },
      {
        title: "SQL Commands",
        description: "Learn basic SQL queries.",
        content: `Create table:

CREATE TABLE Student (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    marks INT
);

Insert:

INSERT INTO Student
VALUES (1, 'Rahul', 85);

Read:

SELECT * FROM Student;

Update:

UPDATE Student
SET marks = 90
WHERE id = 1;

Delete:

DELETE FROM Student
WHERE id = 1;

SQL command groups include DDL, DML, DCL and TCL.`
      }
    ]
  },
  {
    title: "Data Structures and Algorithms",
    subject: "DSA",
    description: "Learn arrays, linked lists, stacks, queues, trees and sorting.",
    url: "https://www.geeksforgeeks.org/data-structures/",
    lessons: [
      {
        title: "Arrays, Stacks and Queues",
        description: "Understand linear data structures.",
        content: `Array:
Stores elements in indexed positions.

Stack:
Follows LIFO - Last In, First Out.
Operations: push, pop, peek.

Queue:
Follows FIFO - First In, First Out.
Operations: enqueue, dequeue.

Applications:
- Stack: function calls and undo operations.
- Queue: scheduling and task processing.

Always consider time and space complexity.`
      },
      {
        title: "Searching and Sorting",
        description: "Learn common searching and sorting algorithms.",
        content: `Linear Search:
Checks elements one by one.
Time complexity: O(n).

Binary Search:
Works on sorted data.
Time complexity: O(log n).

Bubble Sort:
Repeatedly swaps adjacent elements.
Time complexity: O(n^2).

Example binary search idea:

low = 0
high = n - 1

while low <= high:
    mid = (low + high) // 2

    if a[mid] == key:
        print("Found")
        break
    elif a[mid] < key:
        low = mid + 1
    else:
        high = mid - 1`
      }
    ]
  },
  {
    title: "Operating Systems",
    subject: "Operating Systems",
    description: "Learn processes, CPU scheduling, memory and deadlocks.",
    url: "https://www.geeksforgeeks.org/operating-systems/",
    lessons: [
      {
        title: "Process Management",
        description: "Understand processes and process states.",
        content: `An operating system manages hardware and software resources.

A process is a program in execution.

Process states:
1. New
2. Ready
3. Running
4. Waiting
5. Terminated

PCB means Process Control Block.

It stores process information such as process ID,
state, program counter and scheduling information.`
      },
      {
        title: "CPU Scheduling Algorithms",
        description: "Understand common CPU scheduling methods.",
        content: `CPU scheduling selects a process for CPU execution.

FCFS:
First Come First Served.
Uses arrival order.

SJF:
Shortest Job First.
Selects the shortest available burst time.

Priority Scheduling:
Selects based on priority.

Round Robin:
Each process receives a fixed time quantum.

SRTF:
Shortest Remaining Time First.
Preemptive version of SJF.

Important metrics:
Turnaround Time = Completion Time - Arrival Time

Waiting Time = Turnaround Time - Burst Time

Response Time = First Start Time - Arrival Time`
      }
    ]
  }
];

const quizQuestions = [
  {
    question: "Which function is the entry point of a C program?",
    option_a: "start()",
    option_b: "main()",
    option_c: "run()",
    option_d: "begin()",
    correct_answer: "B",
    explanation: "Execution of a standard C program begins from main()."
  },
  {
    question: "Which data structure follows LIFO?",
    option_a: "Queue",
    option_b: "Array",
    option_c: "Stack",
    option_d: "Linked List",
    correct_answer: "C",
    explanation: "Stack follows Last In, First Out."
  },
  {
    question: "Which SQL command retrieves records?",
    option_a: "SELECT",
    option_b: "UPDATE",
    option_c: "DELETE",
    option_d: "INSERT",
    correct_answer: "A",
    explanation: "SELECT retrieves data from database tables."
  },
  {
    question: "Which HTML tag creates a hyperlink?",
    option_a: "<p>",
    option_b: "<a>",
    option_c: "<h1>",
    option_d: "<div>",
    correct_answer: "B",
    explanation: "The anchor tag creates hyperlinks."
  },
  {
    question: "Which CPU scheduling algorithm uses a time quantum?",
    option_a: "FCFS",
    option_b: "SJF",
    option_c: "Round Robin",
    option_d: "Priority",
    correct_answer: "C",
    explanation: "Round Robin assigns each process a fixed time slice."
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to LearnShare database.");

    const teacherEmail = "teacher@learnshare.demo";

    let teacher = await User.findOne({ email: teacherEmail });

    if (!teacher) {
      teacher = await User.create({
        name: "LearnShare Demo Teacher",
        email: teacherEmail,
        password: await bcrypt.hash("Teacher@12345", 12),
        role: "teacher",
        department: "Computer Science"
      });
      console.log("Demo teacher created.");
    } else {
      console.log("Demo teacher already exists.");
    }

    let courseCount = 0;
    let resourceCount = 0;

    for (const item of subjects) {
      let course = await Course.findOne({
        title: item.title,
        teacher_id: teacher._id
      });

      if (!course) {
        course = await Course.create({
          title: item.title,
          subject: item.subject,
          description: item.description,
          teacher_id: teacher._id,
          status: "active",
          language: "English",
          level: "Beginner",
          is_free: true,
          lessons: item.lessons.map((lesson, index) => ({
            ...lesson,
            lesson_order: index + 1
          }))
        });

        courseCount++;
      }

      const existingResource = await Resource.findOne({
        title: item.title + " - Study Guide",
        uploaded_by: teacher._id
      });

      if (!existingResource) {
        await Resource.create({
          title: item.title + " - Study Guide",
          description: item.description +
            " Read the official learning reference.",
          subject: item.subject,
          resource_type: "LINK",
          external_url: item.url,
          uploaded_by: teacher._id,
          approval_status: "approved"
        });

        resourceCount++;
      }
    }

    let quizCount = 0;

    const quizTitle = "LearnShare Programming and CS Basics";

    const existingQuiz = await Quiz.findOne({
      title: quizTitle,
      created_by: teacher._id
    });

    if (!existingQuiz) {
      await Quiz.create({
        title: quizTitle,
        description: "A beginner quiz covering programming, DBMS, DSA, HTML and operating systems.",
        created_by: teacher._id,
        duration_minutes: 10,
        questions: quizQuestions.map(q => ({
          ...q,
          marks: 1
        }))
      });

      quizCount++;
    }

    console.log("--------------------------------");
    console.log("LearnShare starter content added.");
    console.log("New courses:", courseCount);
    console.log("New resources:", resourceCount);
    console.log("New quizzes:", quizCount);
    console.log("--------------------------------");
    console.log("Demo teacher login:");
    console.log("Email: teacher@learnshare.demo");
    console.log("Password: Teacher@12345");
    console.log("--------------------------------");
  } catch (error) {
    console.error("Seed error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
