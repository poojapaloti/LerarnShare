
module.exports = {
  subject: "Java Programming",
  description: "Complete Java study material with chapter-wise explanations, syntax, practical programs, outputs, exam questions and exercises.",

  syllabus: [
    "Introduction to Java",
    "Variables and Data Types",
    "Operators and Control Statements",
    "Arrays and Strings",
    "Methods and Constructors",
    "Classes, Objects and Encapsulation",
    "Inheritance and Polymorphism",
    "Exception Handling",
    "Collections Framework",
    "Multithreading and File Handling"
  ],

  chapters: [
    {
      title: "Introduction to Java",
      topics: [
        {
          title: "What is Java?",
          explanation: "Java is a high-level, class-based, object-oriented programming language developed by James Gosling and his team at Sun Microsystems. Java programs are compiled into bytecode, which runs on the Java Virtual Machine (JVM). This makes Java applications portable across platforms with a compatible JVM.",
          keyPoints: [
            "Java is object-oriented.",
            "Java is platform-independent through bytecode and JVM.",
            "Java supports automatic memory management.",
            "Java provides exception handling.",
            "Java supports multithreading."
          ],
          example: `class Main {
    public static void main(String[] args) {
        System.out.println("Welcome to Java Programming");
    }
}`,
          output: "Welcome to Java Programming"
        },
        {
          title: "JDK, JRE and JVM",
          explanation: "JDK stands for Java Development Kit. It provides tools for developing Java applications, including the compiler. JRE stands for Java Runtime Environment and provides the components needed to run Java applications. JVM stands for Java Virtual Machine and executes Java bytecode.",
          keyPoints: [
            "JDK is used to develop Java programs.",
            "JRE provides the runtime environment.",
            "JVM executes Java bytecode.",
            "The Java compiler javac converts source code into bytecode."
          ]
        }
      ],
      practice: [
        "Write a Java program to print your name.",
        "Write a program to display college details.",
        "Explain JDK, JRE and JVM."
      ]
    },

    {
      title: "Variables and Data Types",
      topics: [
        {
          title: "Variables",
          explanation: "A variable is a named storage location used to hold a value during program execution. In Java, every variable has a declared type. Variables must be declared before they are used.",
          syntax: "dataType variableName = value;",
          example: `class Main {
    public static void main(String[] args) {
        int age = 20;
        double marks = 88.5;
        char grade = 'A';

        System.out.println("Age = " + age);
        System.out.println("Marks = " + marks);
        System.out.println("Grade = " + grade);
    }
}`,
          output: "Age = 20\nMarks = 88.5\nGrade = A"
        },
        {
          title: "Primitive Data Types",
          explanation: "Java has eight primitive data types: byte, short, int, long, float, double, char and boolean. They represent integer values, floating-point values, characters and logical values.",
          keyPoints: [
            "byte, short, int and long store integer values.",
            "float and double store decimal values.",
            "char stores a single UTF-16 code unit.",
            "boolean stores true or false.",
            "String is a reference type, not a primitive type."
          ],
          example: `class Main {
    public static void main(String[] args) {
        int number = 100;
        long population = 500000L;
        float price = 25.5f;
        double percentage = 92.75;
        char grade = 'A';
        boolean passed = true;

        System.out.println(number);
        System.out.println(population);
        System.out.println(price);
        System.out.println(percentage);
        System.out.println(grade);
        System.out.println(passed);
    }
}`,
          output: "100\n500000\n25.5\n92.75\nA\ntrue"
        }
      ],
      practice: [
        "Declare variables for student details.",
        "Calculate the average of three marks.",
        "Convert Celsius into Fahrenheit."
      ]
    },

    {
      title: "Operators and Control Statements",
      topics: [
        {
          title: "Operators",
          explanation: "Operators are symbols that perform operations on values and variables. Java provides arithmetic, relational, logical, assignment, unary and conditional operators.",
          keyPoints: [
            "+ performs addition.",
            "- performs subtraction.",
            "* performs multiplication.",
            "/ performs division.",
            "% returns the remainder.",
            "== checks equality for primitive values.",
            "&& represents logical AND.",
            "|| represents logical OR."
          ],
          example: `class Main {
    public static void main(String[] args) {
        int a = 10, b = 3;

        System.out.println("Addition = " + (a + b));
        System.out.println("Subtraction = " + (a - b));
        System.out.println("Multiplication = " + (a * b));
        System.out.println("Division = " + (a / b));
        System.out.println("Remainder = " + (a % b));
    }
}`,
          output: "Addition = 13\nSubtraction = 7\nMultiplication = 30\nDivision = 3\nRemainder = 1"
        },
        {
          title: "if-else and switch",
          explanation: "Conditional statements control program execution based on conditions. The if-else statement selects between alternatives. The switch statement selects a matching case based on an expression.",
          example: `class Main {
    public static void main(String[] args) {
        int marks = 75;

        if (marks >= 40) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }

        int choice = 2;

        switch (choice) {
            case 1:
                System.out.println("Java");
                break;
            case 2:
                System.out.println("Python");
                break;
            default:
                System.out.println("Invalid choice");
        }
    }
}`,
          output: "Pass\nPython"
        },
        {
          title: "Loops",
          explanation: "Loops execute statements repeatedly. Java supports for, while and do-while loops. The for loop is commonly used when the number of iterations is known. The while loop checks its condition before execution, whereas do-while executes at least once.",
          example: `class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.print(i + " ");
        }
    }
}`,
          output: "1 2 3 4 5"
        }
      ],
      practice: [
        "Find the largest of three numbers.",
        "Check whether a number is even or odd.",
        "Print a multiplication table.",
        "Find factorial using a loop."
      ]
    },

    {
      title: "Arrays and Strings",
      topics: [
        {
          title: "Arrays",
          explanation: "An array stores a fixed number of values of the same data type. Array indexes begin at zero. Java arrays have a length property and are accessed using square brackets.",
          syntax: "dataType[] arrayName = new dataType[size];",
          example: `class Main {
    public static void main(String[] args) {
        int[] marks = {80, 75, 90, 85, 95};
        int sum = 0;

        for (int mark : marks) {
            sum += mark;
        }

        System.out.println("Total = " + sum);
        System.out.println("Average = " + (sum / marks.length));
    }
}`,
          output: "Total = 425\nAverage = 85"
        },
        {
          title: "Strings",
          explanation: "A String represents a sequence of characters. Java String objects are immutable, meaning their contents cannot be changed after creation. Common methods include length(), charAt(), substring(), equals() and toUpperCase().",
          example: `class Main {
    public static void main(String[] args) {
        String name = "LearnShare";

        System.out.println("Name = " + name);
        System.out.println("Length = " + name.length());
        System.out.println("Uppercase = " + name.toUpperCase());
        System.out.println("First character = " + name.charAt(0));
    }
}`,
          output: "Name = LearnShare\nLength = 10\nUppercase = LEARNSHARE\nFirst character = L"
        }
      ],
      practice: [
        "Find the largest element in an array.",
        "Calculate the sum of array elements.",
        "Reverse a string.",
        "Check whether a string is a palindrome."
      ]
    },

    {
      title: "Methods and Constructors",
      topics: [
        {
          title: "Methods",
          explanation: "A method is a block of code that performs a particular operation. Methods improve code reuse and organization. A method can receive parameters and return a value.",
          syntax: `returnType methodName(parameters) {
    // statements
}`,
          example: `class Main {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println("Sum = " + add(10, 20));
    }
}`,
          output: "Sum = 30"
        },
        {
          title: "Method Overloading",
          explanation: "Method overloading allows a class to have multiple methods with the same name but different parameter lists. The compiler determines which method to call using the arguments.",
          example: `class Calculator {
    int add(int a, int b) {
        return a + b;
    }

    double add(double a, double b) {
        return a + b;
    }

    public static void main(String[] args) {
        Calculator c = new Calculator();

        System.out.println(c.add(5, 10));
        System.out.println(c.add(2.5, 3.5));
    }
}`,
          output: "15\n6.0"
        },
        {
          title: "Constructors",
          explanation: "A constructor initializes an object when it is created. A constructor has the same name as the class and has no return type. Constructors can have parameters and can be overloaded.",
          example: `class Student {
    String name;
    int age;

    Student(String n, int a) {
        name = n;
        age = a;
    }

    void display() {
        System.out.println(name + " " + age);
    }

    public static void main(String[] args) {
        Student s = new Student("Arun", 20);
        s.display();
    }
}`,
          output: "Arun 20"
        }
      ],
      practice: [
        "Create a method to calculate the square of a number.",
        "Create overloaded methods to calculate areas.",
        "Create a Student class using a parameterized constructor."
      ]
    },

    {
      title: "Classes, Objects and Encapsulation",
      topics: [
        {
          title: "Classes and Objects",
          explanation: "A class is a blueprint that defines data members and methods. An object is an instance of a class. Objects allow programs to represent real-world entities such as students, employees and bank accounts.",
          keyPoints: [
            "A class defines the structure and behaviour.",
            "An object is created from a class.",
            "new is commonly used to create objects.",
            "Members are accessed using the dot operator."
          ],
          example: `class Student {
    int rollNo = 101;
    String name = "Arun";

    void display() {
        System.out.println("Roll No = " + rollNo);
        System.out.println("Name = " + name);
    }

    public static void main(String[] args) {
        Student s = new Student();
        s.display();
    }
}`,
          output: "Roll No = 101\nName = Arun"
        },
        {
          title: "Encapsulation",
          explanation: "Encapsulation combines data and related methods inside a class. Private fields prevent direct access from unrelated classes. Public methods such as getters and setters provide controlled access.",
          example: `class BankAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public double getBalance() {
        return balance;
    }

    public static void main(String[] args) {
        BankAccount account = new BankAccount();
        account.deposit(500);

        System.out.println(account.getBalance());
    }
}`,
          output: "500.0"
        },
        {
          title: "Access Modifiers",
          explanation: "Access modifiers control the visibility of classes, fields, constructors and methods. Java provides public, protected, private and package-private access.",
          keyPoints: [
            "public members can be accessed wherever permitted.",
            "private members are accessible within their declaring class.",
            "protected members are accessible within the package and in subclasses subject to Java access rules.",
            "Package-private members have no explicit access modifier."
          ]
        }
      ],
      practice: [
        "Create a Student class with private marks.",
        "Create an Employee class with display methods.",
        "Implement encapsulation using getters and setters."
      ]
    },

    {
      title: "Inheritance and Polymorphism",
      topics: [
        {
          title: "Inheritance",
          explanation: "Inheritance allows one class to acquire accessible members of another class. The existing class is called the superclass or parent class, and the new class is called the subclass or child class. Java uses the extends keyword for class inheritance.",
          syntax: `class Child extends Parent {
    // additional members
}`,
          example: `class Animal {
    void eat() {
        System.out.println("Animal is eating");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Dog is barking");
    }

    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.bark();
    }
}`,
          output: "Animal is eating\nDog is barking"
        },
        {
          title: "Types of Inheritance",
          explanation: "Java classes support single, multilevel and hierarchical inheritance. Java does not support multiple inheritance of classes, but similar behaviour can be achieved through interfaces.",
          keyPoints: [
            "Single: one subclass extends one superclass.",
            "Multilevel: a class extends another derived class.",
            "Hierarchical: multiple subclasses extend one superclass.",
            "Interfaces allow a class to implement multiple contracts."
          ]
        },
        {
          title: "Method Overriding",
          explanation: "Method overriding occurs when a subclass provides its own implementation of an inherited instance method with a compatible signature. It is used to achieve runtime polymorphism.",
          example: `class Animal {
    void sound() {
        System.out.println("Animal makes a sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Dog barks");
    }

    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
    }
}`,
          output: "Dog barks"
        }
      ],
      practice: [
        "Implement single inheritance using Person and Student.",
        "Demonstrate multilevel inheritance.",
        "Demonstrate method overriding.",
        "Create a Shape superclass with different subclasses."
      ]
    },

    {
      title: "Exception Handling",
      topics: [
        {
          title: "What is Exception Handling?",
          explanation: "An exception is an event that interrupts the normal flow of program execution. Java exception handling uses try, catch, finally, throw and throws to detect and manage exceptional situations.",
          keyPoints: [
            "try contains code that may produce an exception.",
            "catch handles a matching exception.",
            "finally is used for cleanup code.",
            "throw explicitly throws an exception.",
            "throws declares possible exceptions in a method signature."
          ],
          example: `class Main {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
            System.out.println(result);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        } finally {
            System.out.println("Program completed");
        }
    }
}`,
          output: "Cannot divide by zero\nProgram completed"
        },
        {
          title: "Checked and Unchecked Exceptions",
          explanation: "Checked exceptions are checked by the compiler and must be caught or declared. Unchecked exceptions are generally subclasses of RuntimeException and do not have this compile-time requirement.",
          keyPoints: [
            "IOException is a checked exception.",
            "SQLException is a checked exception.",
            "ArithmeticException is unchecked.",
            "NullPointerException is unchecked.",
            "Exception classes provide information about error conditions."
          ]
        },
        {
          title: "Custom Exceptions",
          explanation: "Programmers can create custom exception classes by extending Exception or RuntimeException. Custom exceptions represent application-specific error conditions.",
          example: `class AgeException extends Exception {
    AgeException(String message) {
        super(message);
    }
}

class Main {
    static void checkAge(int age) throws AgeException {
        if (age < 18) {
            throw new AgeException("Age must be 18 or above");
        }

        System.out.println("Eligible");
    }

    public static void main(String[] args) {
        try {
            checkAge(16);
        } catch (AgeException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
          output: "Age must be 18 or above"
        }
      ],
      practice: [
        "Handle division by zero using try-catch.",
        "Demonstrate multiple catch blocks.",
        "Create a custom exception for invalid marks."
      ]
    },

    {
      title: "Collections Framework",
      topics: [
        {
          title: "Introduction to Collections",
          explanation: "The Java Collections Framework provides interfaces and classes for storing and manipulating groups of objects. Common interfaces include List, Set, Queue and Map. Collections can grow or shrink dynamically, unlike fixed-size arrays.",
          keyPoints: [
            "List maintains an ordered sequence and allows duplicates.",
            "Set stores unique elements.",
            "Queue supports processing elements in a defined order.",
            "Map stores key-value pairs.",
            "ArrayList and LinkedList implement List."
          ]
        },
        {
          title: "ArrayList",
          explanation: "ArrayList is a resizable array implementation of the List interface. It allows duplicate elements and provides indexed access.",
          example: `import java.util.ArrayList;

class Main {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();

        names.add("Arun");
        names.add("Priya");
        names.add("Rahul");

        for (String name : names) {
            System.out.println(name);
        }
    }
}`,
          output: "Arun\nPriya\nRahul"
        },
        {
          title: "HashSet and HashMap",
          explanation: "HashSet stores unique elements and does not guarantee iteration order. HashMap stores key-value pairs and provides efficient average-case lookup by key. Neither should be assumed to preserve insertion order.",
          example: `import java.util.HashMap;

class Main {
    public static void main(String[] args) {
        HashMap<Integer, String> students = new HashMap<>();

        students.put(101, "Arun");
        students.put(102, "Priya");

        System.out.println(students.get(101));
        System.out.println(students.containsKey(102));
    }
}`,
          output: "Arun\ntrue"
        }
      ],
      practice: [
        "Create an ArrayList of five student names.",
        "Remove an element from an ArrayList.",
        "Use HashSet to store unique numbers.",
        "Create a HashMap to store student roll numbers and names."
      ]
    },

    {
      title: "Multithreading and File Handling",
      topics: [
        {
          title: "Multithreading",
          explanation: "Multithreading allows a Java program to execute multiple threads of work concurrently. A thread is a lightweight unit of execution. Threads can be created by extending the Thread class or implementing Runnable.",
          keyPoints: [
            "A thread is an independent path of execution.",
            "start() requests a new thread to begin execution.",
            "The run() method contains the thread's task.",
            "sleep() pauses a thread temporarily.",
            "Thread scheduling and execution order are not guaranteed."
          ],
          example: `class MyThread extends Thread {
    public void run() {
        System.out.println("Thread is running");
    }
}

class Main {
    public static void main(String[] args) {
        MyThread t = new MyThread();
        t.start();
    }
}`,
          output: "Thread is running"
        },
        {
          title: "File Handling",
          explanation: "Java provides file handling classes in the java.io and java.nio.file packages. Files can be created, read and written using classes such as File, FileWriter, FileReader and Files.",
          keyPoints: [
            "File represents file and directory paths.",
            "FileWriter writes character data.",
            "FileReader reads character data.",
            "BufferedReader reads text efficiently.",
            "Try-with-resources automatically closes supported resources."
          ],
          example: `import java.io.FileWriter;
import java.io.IOException;

class Main {
    public static void main(String[] args) {
        try (FileWriter writer = new FileWriter("student.txt")) {
            writer.write("Welcome to LearnShare");
            System.out.println("File written successfully");
        } catch (IOException e) {
            System.out.println("File error: " + e.getMessage());
        }
    }
}`,
          output: "File written successfully"
        }
      ],
      practice: [
        "Create a thread by extending Thread.",
        "Create a thread by implementing Runnable.",
        "Write student details into a text file.",
        "Read and display the contents of a text file."
      ]
    }
  ],

  importantQuestions: [
    {
      question: "What is Java?",
      answer: "Java is a high-level, class-based, object-oriented programming language that runs on the Java Virtual Machine."
    },
    {
      question: "What is JVM?",
      answer: "JVM is the Java Virtual Machine that executes Java bytecode."
    },
    {
      question: "What is the difference between JDK and JRE?",
      answer: "JDK provides development tools and runtime components. JRE provides the components required to run Java applications."
    },
    {
      question: "What is a class?",
      answer: "A class is a blueprint that defines data members and methods."
    },
    {
      question: "What is an object?",
      answer: "An object is an instance of a class."
    },
    {
      question: "What is inheritance?",
      answer: "Inheritance allows a subclass to acquire accessible members from a superclass."
    },
    {
      question: "What is polymorphism?",
      answer: "Polymorphism allows one interface or method name to represent different behaviours."
    },
    {
      question: "What is encapsulation?",
      answer: "Encapsulation combines data and methods inside a class and controls access to internal data."
    },
    {
      question: "What is a constructor?",
      answer: "A constructor initializes an object and has the same name as its class."
    },
    {
      question: "What is exception handling?",
      answer: "Exception handling manages exceptional conditions using try, catch, finally, throw and throws."
    },
    {
      question: "What is a collection?",
      answer: "A collection is an object used to store and manage a group of elements."
    },
    {
      question: "What is multithreading?",
      answer: "Multithreading allows multiple threads to execute concurrently within a program."
    }
  ]
};
