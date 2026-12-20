
module.exports = {
  subject: "C++ Programming",
  description: "Complete C++ programming study material covering procedural programming, object-oriented programming, examples, outputs and practical exercises.",

  syllabus: [
    "Introduction to C++",
    "Variables, Data Types and Operators",
    "Decision Making and Loops",
    "Functions and Function Overloading",
    "Classes and Objects",
    "Constructors and Destructors",
    "Inheritance",
    "Polymorphism and Virtual Functions",
    "Operator Overloading and Exception Handling",
    "Templates and STL"
  ],

  chapters: [
    {
      title: "Introduction to C++",
      topics: [
        {
          title: "What is C++?",
          explanation: "C++ is a general-purpose programming language developed by Bjarne Stroustrup. It supports procedural programming and object-oriented programming. C++ is commonly used in software development, games, system software and competitive programming.",
          keyPoints: [
            "C++ is an extension of the C programming language.",
            "It supports classes and objects.",
            "It supports inheritance and polymorphism.",
            "It is a compiled programming language.",
            "C++ supports both procedural and object-oriented programming."
          ],
          example: `#include <iostream>
using namespace std;

int main() {
    cout << "Welcome to C++ Programming";
    return 0;
}`,
          output: "Welcome to C++ Programming"
        },
        {
          title: "Structure of a C++ Program",
          explanation: "A basic C++ program contains header files, an optional namespace declaration, the main function, executable statements and a return statement. Program execution normally begins from main().",
          keyPoints: [
            "#include <iostream> provides input and output facilities.",
            "cout displays output.",
            "cin accepts input.",
            "main() is the entry point.",
            "return 0 indicates successful execution."
          ],
          example: `#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 20;

    cout << "Sum = " << a + b;

    return 0;
}`,
          output: "Sum = 30"
        }
      ],
      practice: [
        "Write a C++ program to display your name.",
        "Write a program to add two integers.",
        "Write a program to calculate the area of a circle."
      ]
    },

    {
      title: "Variables, Data Types and Operators",
      topics: [
        {
          title: "Variables and Data Types",
          explanation: "A variable is a named memory location used to store data. A data type determines what kind of value a variable can hold. C++ provides int, char, float, double and bool as common built-in data types.",
          syntax: "data_type variable_name = value;",
          keyPoints: [
            "int stores integer values.",
            "float stores decimal values.",
            "double provides greater floating-point precision.",
            "char stores a character.",
            "bool stores true or false."
          ],
          example: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int age = 20;
    float marks = 85.5f;
    char grade = 'A';
    string name = "Arun";
    bool passed = true;

    cout << name << endl;
    cout << age << endl;
    cout << marks << endl;
    cout << grade << endl;
    cout << boolalpha << passed;

    return 0;
}`,
          output: "Arun\n20\n85.5\nA\ntrue"
        },
        {
          title: "Operators in C++",
          explanation: "Operators are symbols used to perform operations on variables and values. C++ supports arithmetic, relational, logical, assignment and increment/decrement operators.",
          keyPoints: [
            "+ performs addition.",
            "- performs subtraction.",
            "* performs multiplication.",
            "/ performs division.",
            "% returns the remainder for integer operands.",
            "== compares two values.",
            "&& represents logical AND.",
            "|| represents logical OR."
          ],
          example: `#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 3;

    cout << "Addition = " << a + b << endl;
    cout << "Subtraction = " << a - b << endl;
    cout << "Multiplication = " << a * b << endl;
    cout << "Division = " << a / b << endl;
    cout << "Remainder = " << a % b;

    return 0;
}`,
          output: "Addition = 13\nSubtraction = 7\nMultiplication = 30\nDivision = 3\nRemainder = 1"
        }
      ],
      practice: [
        "Write a program to calculate simple interest.",
        "Write a program to swap two numbers.",
        "Write a program to calculate the average of three numbers."
      ]
    },

    {
      title: "Decision Making and Loops",
      topics: [
        {
          title: "if-else Statement",
          explanation: "The if-else statement executes different statements depending on whether a condition evaluates to true or false.",
          syntax: `if (condition) {
    // statements
} else {
    // alternative statements
}`,
          example: `#include <iostream>
using namespace std;

int main() {
    int number = 12;

    if (number % 2 == 0) {
        cout << "Even Number";
    } else {
        cout << "Odd Number";
    }

    return 0;
}`,
          output: "Even Number"
        },
        {
          title: "Loops in C++",
          explanation: "Loops execute a block of code repeatedly. C++ supports for, while and do-while loops. A for loop is useful when the number of repetitions is known. A while loop checks its condition before each iteration. A do-while loop executes at least once.",
          example: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << i << " ";
    }

    return 0;
}`,
          output: "1 2 3 4 5"
        }
      ],
      practice: [
        "Find the largest of three numbers.",
        "Print the multiplication table of a number.",
        "Calculate factorial using a loop.",
        "Check whether a number is prime."
      ]
    },

    {
      title: "Functions and Function Overloading",
      topics: [
        {
          title: "Functions",
          explanation: "A function is a reusable block of code that performs a particular task. Functions improve readability, modularity and code reuse. A function may accept parameters and return a value.",
          syntax: `return_type function_name(parameters) {
    // statements
}`,
          example: `#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

int main() {
    cout << "Sum = " << add(10, 20);
    return 0;
}`,
          output: "Sum = 30"
        },
        {
          title: "Function Overloading",
          explanation: "Function overloading allows multiple functions to have the same name but different parameter lists. The compiler selects the appropriate function based on the arguments. Changing only the return type is not sufficient for overloading.",
          example: `#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

double add(double a, double b) {
    return a + b;
}

int main() {
    cout << add(5, 10) << endl;
    cout << add(2.5, 3.5);

    return 0;
}`,
          output: "15\n6"
        }
      ],
      practice: [
        "Create a function to find the square of a number.",
        "Create overloaded functions to calculate areas.",
        "Write a recursive factorial function."
      ]
    },

    {
      title: "Classes and Objects",
      topics: [
        {
          title: "Class",
          explanation: "A class is a user-defined data type that combines data members and member functions into a single unit. It acts as a blueprint for creating objects.",
          syntax: `class ClassName {
private:
    // data members

public:
    // member functions
};`,
          keyPoints: [
            "A class is a blueprint.",
            "An object is an instance of a class.",
            "private members are accessible through permitted class operations.",
            "public members can be accessed through an object.",
            "A class can contain variables and functions."
          ],
          example: `#include <iostream>
using namespace std;

class Student {
public:
    int rollNo;
    string name;

    void display() {
        cout << "Roll No: " << rollNo << endl;
        cout << "Name: " << name;
    }
};

int main() {
    Student s;

    s.rollNo = 101;
    s.name = "Arun";

    s.display();

    return 0;
}`,
          output: "Roll No: 101\nName: Arun"
        },
        {
          title: "Encapsulation",
          explanation: "Encapsulation means combining data and the functions that operate on it inside a class. Access specifiers help control access to internal data and protect an object's valid state.",
          example: `#include <iostream>
using namespace std;

class BankAccount {
private:
    double balance;

public:
    BankAccount() {
        balance = 1000;
    }

    void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    void display() {
        cout << "Balance = " << balance;
    }
};

int main() {
    BankAccount account;
    account.deposit(500);
    account.display();

    return 0;
}`,
          output: "Balance = 1500"
        }
      ],
      practice: [
        "Create a Student class with name, USN and marks.",
        "Create an Employee class with salary and department.",
        "Create a BankAccount class with deposit and balance functions."
      ]
    },

    {
      title: "Constructors and Destructors",
      topics: [
        {
          title: "Constructor",
          explanation: "A constructor is a special member function that is automatically called when an object is created. It has the same name as the class and does not have a return type.",
          keyPoints: [
            "A constructor initializes an object.",
            "It has the same name as its class.",
            "It has no return type.",
            "Constructors can be overloaded.",
            "A default constructor takes no arguments."
          ],
          example: `#include <iostream>
using namespace std;

class Student {
public:
    string name;

    Student() {
        name = "Arun";
    }

    void display() {
        cout << name;
    }
};

int main() {
    Student s;
    s.display();

    return 0;
}`,
          output: "Arun"
        },
        {
          title: "Parameterized Constructor",
          explanation: "A parameterized constructor accepts arguments to initialize an object with specific values.",
          example: `#include <iostream>
using namespace std;

class Student {
public:
    string name;
    int age;

    Student(string n, int a) {
        name = n;
        age = a;
    }

    void display() {
        cout << name << " " << age;
    }
};

int main() {
    Student s("Arun", 20);
    s.display();

    return 0;
}`,
          output: "Arun 20"
        },
        {
          title: "Destructor",
          explanation: "A destructor is a special member function called when an object is destroyed. It has the class name preceded by a tilde (~). It is commonly used for cleanup of resources managed by an object.",
          example: `#include <iostream>
using namespace std;

class Demo {
public:
    Demo() {
        cout << "Constructor called" << endl;
    }

    ~Demo() {
        cout << "Destructor called";
    }
};

int main() {
    Demo obj;
    return 0;
}`,
          output: "Constructor called\nDestructor called"
        }
      ],
      practice: [
        "Create a class with a default constructor.",
        "Create a class with a parameterized constructor.",
        "Demonstrate constructor and destructor execution."
      ]
    },

    {
      title: "Inheritance",
      topics: [
        {
          title: "Introduction to Inheritance",
          explanation: "Inheritance is an object-oriented programming feature that allows a derived class to acquire accessible properties and functions from a base class. It promotes code reuse and helps create relationships between classes.",
          syntax: `class Derived : public Base {
    // members
};`,
          keyPoints: [
            "Base class is the parent class.",
            "Derived class is the child class.",
            "Inheritance supports code reuse.",
            "C++ supports single, multiple, multilevel, hierarchical and hybrid inheritance."
          ],
          example: `#include <iostream>
using namespace std;

class Animal {
public:
    void eat() {
        cout << "Animal is eating" << endl;
    }
};

class Dog : public Animal {
public:
    void bark() {
        cout << "Dog is barking";
    }
};

int main() {
    Dog d;
    d.eat();
    d.bark();

    return 0;
}`,
          output: "Animal is eating\nDog is barking"
        },
        {
          title: "Types of Inheritance",
          explanation: "Single inheritance has one base and one derived class. Multiple inheritance uses more than one base class. Multilevel inheritance forms a chain of classes. Hierarchical inheritance derives multiple classes from one base class. Hybrid inheritance combines inheritance patterns.",
          keyPoints: [
            "Single inheritance: A to B.",
            "Multiple inheritance: A and B to C.",
            "Multilevel inheritance: A to B to C.",
            "Hierarchical inheritance: A to B and A to C.",
            "Hybrid inheritance combines two or more forms."
          ]
        }
      ],
      practice: [
        "Implement single inheritance using Person and Student.",
        "Implement multilevel inheritance.",
        "Demonstrate multiple inheritance using two base classes."
      ]
    },

    {
      title: "Polymorphism and Virtual Functions",
      topics: [
        {
          title: "Polymorphism",
          explanation: "Polymorphism means one interface can represent different forms of behaviour. Compile-time polymorphism includes function and operator overloading. Runtime polymorphism is commonly achieved through virtual functions.",
          keyPoints: [
            "Polymorphism means many forms.",
            "Function overloading is compile-time polymorphism.",
            "Operator overloading is compile-time polymorphism.",
            "Virtual functions support runtime polymorphism."
          ],
          example: `#include <iostream>
using namespace std;

class Shape {
public:
    virtual void draw() {
        cout << "Drawing shape";
    }
};

class Circle : public Shape {
public:
    void draw() override {
        cout << "Drawing circle";
    }
};

int main() {
    Circle c;
    Shape *ptr = &c;
    ptr->draw();

    return 0;
}`,
          output: "Drawing circle"
        },
        {
          title: "Virtual Functions",
          explanation: "A virtual function is a member function declared with the virtual keyword in a base class. When called through a base-class pointer or reference, the overridden function belonging to the actual object type is selected at runtime.",
          keyPoints: [
            "Virtual functions support dynamic dispatch.",
            "They are declared in a base class.",
            "Derived classes can override them.",
            "The override keyword helps detect incorrect overrides."
          ]
        }
      ],
      practice: [
        "Demonstrate function overloading.",
        "Create a Shape class with Circle and Rectangle derived classes.",
        "Write a program to demonstrate runtime polymorphism."
      ]
    },

    {
      title: "Operator Overloading and Exception Handling",
      topics: [
        {
          title: "Operator Overloading",
          explanation: "Operator overloading allows existing C++ operators to work with user-defined types. It makes operations on objects more natural. At least one operand must be a user-defined type, and operators cannot have their precedence or number of operands changed.",
          example: `#include <iostream>
using namespace std;

class Number {
public:
    int value;

    Number(int v) {
        value = v;
    }

    Number operator+(const Number& other) {
        return Number(value + other.value);
    }
};

int main() {
    Number a(10), b(20);
    Number c = a + b;

    cout << c.value;
    return 0;
}`,
          output: "30"
        },
        {
          title: "Exception Handling",
          explanation: "Exception handling manages runtime error conditions using try, throw and catch. Code that may generate an exception is placed inside a try block. A matching catch block handles the thrown exception.",
          example: `#include <iostream>
using namespace std;

int main() {
    int a = 10;
    int b = 0;

    try {
        if (b == 0) {
            throw "Division by zero is not allowed";
        }

        cout << a / b;
    }
    catch (const char* message) {
        cout << message;
    }

    return 0;
}`,
          output: "Division by zero is not allowed"
        }
      ],
      practice: [
        "Overload the + operator for a complex number class.",
        "Write a program to handle division by zero.",
        "Demonstrate multiple catch blocks."
      ]
    },

    {
      title: "Templates and Standard Template Library",
      topics: [
        {
          title: "Function Templates",
          explanation: "Templates allow programmers to write generic functions and classes that work with multiple data types. A function template is useful when the same logic is required for different types.",
          syntax: `template <typename T>
T functionName(T a, T b) {
    // statements
}`,
          example: `#include <iostream>
using namespace std;

template <typename T>
T maximum(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    cout << maximum(10, 20) << endl;
    cout << maximum(2.5, 1.5);

    return 0;
}`,
          output: "20\n2.5"
        },
        {
          title: "Standard Template Library",
          explanation: "The Standard Template Library (STL) provides reusable generic data structures and algorithms. Common containers include vector, list, stack, queue and map. Algorithms include sort, find and reverse.",
          example: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> numbers = {5, 2, 4, 1, 3};

    sort(numbers.begin(), numbers.end());

    for (int n : numbers) {
        cout << n << " ";
    }

    return 0;
}`,
          output: "1 2 3 4 5"
        }
      ],
      practice: [
        "Create a function template to swap two values.",
        "Store and display elements using vector.",
        "Sort an array using the STL sort function.",
        "Demonstrate stack and queue operations."
      ]
    }
  ],

  importantQuestions: [
    {
      question: "What is C++?",
      answer: "C++ is a general-purpose programming language supporting procedural and object-oriented programming."
    },
    {
      question: "What is a class?",
      answer: "A class is a user-defined blueprint containing data members and member functions."
    },
    {
      question: "What is an object?",
      answer: "An object is an instance of a class."
    },
    {
      question: "What is encapsulation?",
      answer: "Encapsulation combines data and related functions inside a class and controls access to its internal state."
    },
    {
      question: "What is inheritance?",
      answer: "Inheritance allows a derived class to acquire accessible members from a base class."
    },
    {
      question: "What is polymorphism?",
      answer: "Polymorphism allows one interface to represent different behaviours."
    },
    {
      question: "What is a constructor?",
      answer: "A constructor is a special class member function called automatically when an object is created."
    },
    {
      question: "What is a destructor?",
      answer: "A destructor is a special member function called when an object is destroyed."
    },
    {
      question: "What is function overloading?",
      answer: "Function overloading allows functions with the same name to have different parameter lists."
    },
    {
      question: "What is a virtual function?",
      answer: "A virtual function enables runtime polymorphism when called through a base-class pointer or reference."
    },
    {
      question: "What is operator overloading?",
      answer: "Operator overloading defines how supported operators behave when used with user-defined types."
    },
    {
      question: "What is STL?",
      answer: "STL is the Standard Template Library, which provides generic containers, algorithms and iterators."
    }
  ]
};
