
module.exports = {
  subject: "Python Programming",

  description:
    "Complete Python programming study material covering fundamentals, control statements, data structures, functions, object-oriented programming, file handling and important exam questions.",

  syllabus: [
    "Introduction to Python",
    "Variables and Data Types",
    "Operators and Expressions",
    "Conditional Statements and Loops",
    "Strings and Collections",
    "Functions and Modules",
    "Object-Oriented Programming",
    "Exception Handling",
    "File Handling",
    "Modules and Libraries"
  ],

  chapters: [
    {
      title: "1. Introduction to Python",
      topics: [
        {
          heading: "What is Python?",
          explanation:
            "Python is a high-level, interpreted, general-purpose programming language. It is popular because its syntax is simple and easy to understand. Python is used in web development, automation, data science, artificial intelligence and software development.",
          keyPoints: [
            "Python was created by Guido van Rossum.",
            "Python was first released in 1991.",
            "Python is an interpreted language.",
            "Python supports object-oriented programming.",
            "Python is portable and open source."
          ],
          syntax: "print('Hello, World!')",
          example:
            "print('Welcome to Python Programming')\nprint('Learn Python step by step')",
          output:
            "Welcome to Python Programming\nLearn Python step by step",
          practice: [
            "Write a program to print your name.",
            "Display your college name and branch.",
            "Print five different messages."
          ]
        },
        {
          heading: "Features of Python",
          explanation:
            "Python provides simple syntax, dynamic typing, automatic memory management and a large standard library. These features make it suitable for beginners and professional developers.",
          keyPoints: [
            "Easy to learn and read.",
            "Interpreted execution.",
            "Dynamically typed.",
            "Supports multiple programming styles.",
            "Large collection of libraries."
          ],
          practice: [
            "Explain any five features of Python.",
            "Differentiate compiled and interpreted languages."
          ]
        },
        {
          heading: "Installing and Running Python",
          explanation:
            "Python programs can be written in an editor or IDE and executed using the Python interpreter. A Python source file normally uses the .py extension.",
          syntax: "python filename.py",
          example:
            "print('Python is working')",
          output: "Python is working",
          keyPoints: [
            "Python source files use the .py extension.",
            "The print() function displays output.",
            "Python statements are normally written on separate lines."
          ],
          practice: [
            "Create and run a Python file.",
            "Write a program that displays a welcome message."
          ]
        }
      ]
    },

    {
      title: "2. Variables and Data Types",
      topics: [
        {
          heading: "Variables",
          explanation:
            "A variable is a named reference used to store a value in a program. Python creates a variable when a value is assigned to it. We do not need to declare its data type separately.",
          syntax: "variable_name = value",
          example:
            "name = 'Pradeep'\nage = 20\nmarks = 85.5\nprint(name)\nprint(age)\nprint(marks)",
          output: "Pradeep\n20\n85.5",
          keyPoints: [
            "Variable names can contain letters, digits and underscores.",
            "A variable name cannot start with a digit.",
            "Variable names are case-sensitive.",
            "Python uses dynamic typing."
          ],
          practice: [
            "Create variables for name, age and marks.",
            "Swap the values of two variables.",
            "Calculate the sum of two numbers."
          ]
        },
        {
          heading: "Data Types",
          explanation:
            "A data type identifies the kind of value stored in a variable. Python provides numeric, string, boolean and collection data types.",
          keyPoints: [
            "int: whole numbers",
            "float: decimal numbers",
            "complex: complex numbers",
            "str: text",
            "bool: True or False",
            "list: ordered and changeable collection",
            "tuple: ordered and unchangeable collection",
            "set: collection of unique values",
            "dict: key-value pairs"
          ],
          syntax: "type(variable)",
          example:
            "a = 10\nb = 10.5\nc = 'Python'\nd = True\nprint(type(a))\nprint(type(b))\nprint(type(c))\nprint(type(d))",
          output:
            "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>",
          practice: [
            "Create examples of five Python data types.",
            "Use type() to identify variable types."
          ]
        },
        {
          heading: "Type Conversion",
          explanation:
            "Type conversion means changing a value from one data type to another. Python provides functions such as int(), float(), str() and bool().",
          syntax: "int(value)\nfloat(value)\nstr(value)",
          example:
            "a = '25'\nb = int(a)\nc = float(b)\nprint(b)\nprint(c)",
          output: "25\n25.0",
          keyPoints: [
            "int() converts a compatible value to an integer.",
            "float() converts a compatible value to a decimal number.",
            "str() converts a value to text."
          ],
          practice: [
            "Convert a string into an integer.",
            "Convert an integer into a float."
          ]
        }
      ]
    },

    {
      title: "3. Operators and Expressions",
      topics: [
        {
          heading: "Arithmetic Operators",
          explanation:
            "Arithmetic operators perform mathematical calculations such as addition, subtraction, multiplication and division.",
          keyPoints: [
            "+ addition",
            "- subtraction",
            "* multiplication",
            "/ division",
            "// floor division",
            "% modulus",
            "** exponentiation"
          ],
          example:
            "a = 10\nb = 3\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(a ** b)",
          output: "13\n7\n30\n3.3333333333333335\n3\n1\n1000",
          practice: [
            "Write a program to calculate the area of a rectangle.",
            "Write a program to find the remainder of two numbers."
          ]
        },
        {
          heading: "Comparison and Logical Operators",
          explanation:
            "Comparison operators compare two values and return True or False. Logical operators combine conditions.",
          keyPoints: [
            "Comparison: ==, !=, >, <, >=, <=",
            "Logical: and, or, not",
            "The result of a comparison is a Boolean value."
          ],
          example:
            "a = 10\nb = 5\nprint(a > b)\nprint(a == b)\nprint(a > 5 and b < 10)",
          output: "True\nFalse\nTrue",
          practice: [
            "Compare two numbers.",
            "Check whether a number lies between 10 and 50."
          ]
        },
        {
          heading: "Assignment and Membership Operators",
          explanation:
            "Assignment operators assign or update variable values. Membership operators check whether an element exists in a sequence or collection.",
          keyPoints: [
            "Assignment operators include =, +=, -=, *= and /=",
            "Membership operators are in and not in."
          ],
          example:
            "x = 10\nx += 5\nprint(x)\n\nnumbers = [10, 20, 30]\nprint(20 in numbers)\nprint(50 not in numbers)",
          output: "15\nTrue\nTrue",
          practice: [
            "Demonstrate += and -= operators.",
            "Check whether a value exists in a list."
          ]
        }
      ]
    },

    {
      title: "4. Conditional Statements and Loops",
      topics: [
        {
          heading: "if, elif and else",
          explanation:
            "Conditional statements execute different blocks of code depending on whether a condition is True or False. Python uses indentation to define blocks.",
          syntax:
            "if condition:\n    statements\nelif condition:\n    statements\nelse:\n    statements",
          example:
            "marks = 75\nif marks >= 85:\n    print('Distinction')\nelif marks >= 60:\n    print('First Class')\nelse:\n    print('Needs Improvement')",
          output: "First Class",
          keyPoints: [
            "if checks the first condition.",
            "elif checks another condition.",
            "else executes when previous conditions are false.",
            "Indentation is compulsory."
          ],
          practice: [
            "Check whether a number is positive or negative.",
            "Find the largest of three numbers.",
            "Check whether a year is a leap year."
          ]
        },
        {
          heading: "for Loop",
          explanation:
            "A for loop repeats a block of statements for each item in a sequence. The range() function is commonly used to generate a sequence of numbers.",
          syntax: "for variable in sequence:\n    statements",
          example:
            "for i in range(1, 6):\n    print(i)",
          output: "1\n2\n3\n4\n5",
          practice: [
            "Print numbers from 1 to 10.",
            "Print the multiplication table of a number.",
            "Find the sum of the first 10 natural numbers."
          ]
        },
        {
          heading: "while Loop",
          explanation:
            "A while loop repeatedly executes statements as long as its condition remains True. The loop variable should be updated to avoid an unintended infinite loop.",
          syntax: "while condition:\n    statements",
          example:
            "i = 1\nwhile i <= 5:\n    print(i)\n    i += 1",
          output: "1\n2\n3\n4\n5",
          practice: [
            "Print numbers from 10 to 1.",
            "Calculate the factorial of a number using while."
          ]
        },
        {
          heading: "break, continue and pass",
          explanation:
            "These statements control loop execution. break terminates a loop, continue skips the current iteration and pass acts as a placeholder.",
          example:
            "for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)",
          output: "1\n2\n4\n5",
          keyPoints: [
            "break exits the nearest loop.",
            "continue skips to the next iteration.",
            "pass performs no operation."
          ],
          practice: [
            "Demonstrate break in a loop.",
            "Skip even numbers using continue."
          ]
        }
      ]
    },

    {
      title: "5. Strings and Collections",
      topics: [
        {
          heading: "Strings",
          explanation:
            "A string is a sequence of characters enclosed in single, double or triple quotation marks. Strings are immutable, which means their individual characters cannot be changed directly.",
          syntax: "name = 'Python'",
          example:
            "text = 'Python Programming'\nprint(text[0])\nprint(text[0:6])\nprint(len(text))\nprint(text.upper())",
          output: "P\nPython\n18\nPYTHON PROGRAMMING",
          keyPoints: [
            "Strings support indexing and slicing.",
            "Strings are immutable.",
            "Common methods include upper(), lower(), strip() and replace()."
          ],
          practice: [
            "Reverse a string.",
            "Count the number of characters in a string.",
            "Check whether a string is a palindrome."
          ]
        },
        {
          heading: "Lists",
          explanation:
            "A list stores multiple items in a single variable. Lists are ordered, mutable and allow duplicate values. Items can be accessed using indexes.",
          syntax: "list_name = [item1, item2, item3]",
          example:
            "numbers = [10, 20, 30]\nnumbers.append(40)\nnumbers.remove(20)\nprint(numbers)\nprint(numbers[0])",
          output: "[10, 30, 40]\n10",
          keyPoints: [
            "Lists are created using square brackets.",
            "append() adds an item.",
            "remove() removes a matching item.",
            "sort() sorts list elements."
          ],
          practice: [
            "Find the largest element in a list.",
            "Calculate the sum of list elements.",
            "Sort a list of numbers."
          ]
        },
        {
          heading: "Tuples",
          explanation:
            "A tuple is an ordered collection that cannot be changed after creation. Tuples allow duplicate values and are written using parentheses.",
          syntax: "values = (10, 20, 30)",
          example:
            "values = (10, 20, 30, 20)\nprint(values)\nprint(values[1])\nprint(values.count(20))",
          output: "(10, 20, 30, 20)\n20\n2",
          keyPoints: [
            "Tuples are immutable.",
            "Tuples support indexing and slicing.",
            "A single-item tuple requires a trailing comma."
          ],
          practice: [
            "Create a tuple of five numbers.",
            "Find the number of occurrences of an element."
          ]
        },
        {
          heading: "Sets",
          explanation:
            "A set is an unordered collection of unique elements. Duplicate values are automatically removed. Sets support union, intersection and difference operations.",
          syntax: "values = {10, 20, 30}",
          example:
            "a = {1, 2, 3}\nb = {3, 4, 5}\nprint(a.union(b))\nprint(a.intersection(b))",
          output: "{1, 2, 3, 4, 5}\n{3}",
          keyPoints: [
            "Sets do not store duplicate elements.",
            "Sets are written using curly braces.",
            "Set elements must be hashable."
          ],
          practice: [
            "Find the union of two sets.",
            "Find common elements in two sets."
          ]
        },
        {
          heading: "Dictionaries",
          explanation:
            "A dictionary stores data in key-value pairs. Each key is unique and is used to access its associated value. Dictionaries are mutable.",
          syntax: "student = {'name': 'Ravi', 'marks': 85}",
          example:
            "student = {'name': 'Ravi', 'marks': 85}\nprint(student['name'])\nstudent['marks'] = 90\nprint(student['marks'])",
          output: "Ravi\n90",
          keyPoints: [
            "Dictionaries store key-value pairs.",
            "Keys must be unique.",
            "get() safely retrieves a value.",
            "items() returns key-value pairs."
          ],
          practice: [
            "Create a student dictionary.",
            "Add, update and delete dictionary entries."
          ]
        }
      ]
    },

    {
      title: "6. Functions and Modules",
      topics: [
        {
          heading: "Functions",
          explanation:
            "A function is a reusable block of code that performs a specific task. Functions reduce repetition and make programs easier to understand and maintain.",
          syntax:
            "def function_name(parameters):\n    statements\n    return value",
          example:
            "def add(a, b):\n    return a + b\n\nresult = add(10, 20)\nprint(result)",
          output: "30",
          keyPoints: [
            "def is used to define a function.",
            "Parameters receive input values.",
            "return sends a result back to the caller.",
            "A function is executed when it is called."
          ],
          practice: [
            "Write a function to find the square of a number.",
            "Write a function to check whether a number is even.",
            "Write a function to find the largest of two numbers."
          ]
        },
        {
          heading: "Function Arguments",
          explanation:
            "Python supports positional, keyword, default and variable-length arguments. These argument types make functions flexible.",
          example:
            "def greet(name, message='Welcome'):\n    print(message, name)\n\ngreet('Ravi')\ngreet('Anu', 'Hello')",
          output: "Welcome Ravi\nHello Anu",
          keyPoints: [
            "Positional arguments depend on their order.",
            "Keyword arguments use parameter names.",
            "Default arguments provide predefined values.",
            "*args collects extra positional arguments."
          ],
          practice: [
            "Create a function with a default argument.",
            "Write a function that accepts any number of values."
          ]
        },
        {
          heading: "Lambda Functions",
          explanation:
            "A lambda function is a small anonymous function written using the lambda keyword. It is useful for short expressions.",
          syntax: "lambda arguments: expression",
          example:
            "square = lambda x: x * x\nprint(square(5))",
          output: "25",
          practice: [
            "Create a lambda function to add two numbers.",
            "Create a lambda function to find the cube of a number."
          ]
        },
        {
          heading: "Modules",
          explanation:
            "A module is a Python file containing reusable code such as functions and variables. Modules can be imported into other programs using import.",
          syntax: "import module_name",
          example:
            "import math\nprint(math.sqrt(25))\nprint(math.factorial(5))",
          output: "5.0\n120",
          keyPoints: [
            "import loads a module.",
            "from module import name imports a specific item.",
            "The math module provides mathematical functions."
          ],
          practice: [
            "Use the math module to calculate a square root.",
            "Import and use the random module."
          ]
        }
      ]
    },

    {
      title: "7. Object-Oriented Programming",
      topics: [
        {
          heading: "Classes and Objects",
          explanation:
            "Object-oriented programming organizes programs using classes and objects. A class is a blueprint, while an object is an instance of a class.",
          syntax:
            "class ClassName:\n    def method(self):\n        statements",
          example:
            "class Student:\n    def display(self):\n        print('Hello Student')\n\ns = Student()\ns.display()",
          output: "Hello Student",
          keyPoints: [
            "class defines a class.",
            "An object is created by calling the class.",
            "self refers to the current object.",
            "Methods are functions defined inside a class."
          ],
          practice: [
            "Create a Student class with name and age.",
            "Create an object and display student details."
          ]
        },
        {
          heading: "Constructors",
          explanation:
            "A constructor initializes an object when it is created. In Python, the __init__() method is commonly used as an initializer.",
          syntax:
            "def __init__(self, parameters):\n    self.variable = value",
          example:
            "class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def display(self):\n        print(self.name)\n\ns = Student('Ravi')\ns.display()",
          output: "Ravi",
          practice: [
            "Create a class with a constructor to store employee details.",
            "Initialize two object attributes using __init__()."
          ]
        },
        {
          heading: "Inheritance",
          explanation:
            "Inheritance allows one class to use attributes and methods of another class. The existing class is called the parent class and the new class is called the child class.",
          syntax: "class Child(Parent):\n    statements",
          example:
            "class Animal:\n    def sound(self):\n        print('Animal sound')\n\nclass Dog(Animal):\n    def bark(self):\n        print('Dog barks')\n\nd = Dog()\nd.sound()\nd.bark()",
          output: "Animal sound\nDog barks",
          keyPoints: [
            "Inheritance supports code reuse.",
            "A child class can add its own methods.",
            "Python supports single and multiple inheritance."
          ],
          practice: [
            "Create a parent and child class.",
            "Demonstrate multilevel inheritance."
          ]
        },
        {
          heading: "Polymorphism and Encapsulation",
          explanation:
            "Polymorphism allows different objects to provide their own behavior through a common interface. Encapsulation groups data and methods together and uses naming conventions to indicate intended access.",
          example:
            "class Bird:\n    def sound(self):\n        print('Bird makes a sound')\n\nclass Dog:\n    def sound(self):\n        print('Dog barks')\n\nfor obj in (Bird(), Dog()):\n    obj.sound()",
          output: "Bird makes a sound\nDog barks",
          keyPoints: [
            "Polymorphism supports different implementations of a common method.",
            "Encapsulation combines data and methods.",
            "A leading underscore indicates non-public use by convention."
          ],
          practice: [
            "Demonstrate polymorphism using two classes.",
            "Create a class that stores and displays private-by-convention data."
          ]
        }
      ]
    },

    {
      title: "8. Exception Handling",
      topics: [
        {
          heading: "What is an Exception?",
          explanation:
            "An exception is an error detected during program execution. Exception handling allows a program to respond to errors instead of stopping unexpectedly.",
          keyPoints: [
            "Syntax errors occur when code rules are broken.",
            "Runtime exceptions occur during execution.",
            "Common exceptions include ValueError, TypeError and ZeroDivisionError."
          ],
          practice: [
            "Give examples of common Python exceptions.",
            "Differentiate syntax errors and runtime exceptions."
          ]
        },
        {
          heading: "try, except, else and finally",
          explanation:
            "The try block contains code that may cause an exception. The except block handles the exception. The else block runs when no exception occurs, and finally runs whether an exception occurs or not.",
          syntax:
            "try:\n    statements\nexcept ExceptionType:\n    statements\nelse:\n    statements\nfinally:\n    statements",
          example:
            "try:\n    a = 10\n    b = 0\n    print(a / b)\nexcept ZeroDivisionError:\n    print('Cannot divide by zero')\nfinally:\n    print('Program completed')",
          output:
            "Cannot divide by zero\nProgram completed",
          practice: [
            "Handle division by zero.",
            "Handle invalid integer input using ValueError.",
            "Demonstrate finally."
          ]
        },
        {
          heading: "Raising Exceptions",
          explanation:
            "The raise keyword is used to generate an exception explicitly when a program detects an invalid condition.",
          syntax: "raise ExceptionType('message')",
          example:
            "age = -5\nif age < 0:\n    raise ValueError('Age cannot be negative')",
          output:
            "ValueError: Age cannot be negative",
          practice: [
            "Raise an exception for a negative number.",
            "Validate marks and raise an error for invalid values."
          ]
        }
      ]
    },

    {
      title: "9. File Handling",
      topics: [
        {
          heading: "Introduction to File Handling",
          explanation:
            "File handling allows a Python program to create, read, write and update files. The open() function is used to access a file.",
          syntax: "file = open('filename.txt', 'mode')",
          keyPoints: [
            "r: read mode",
            "w: write mode; creates or replaces file content",
            "a: append mode",
            "x: create a new file",
            "b: binary mode",
            "Use close() or a with statement to manage files."
          ],
          practice: [
            "Create a text file.",
            "Read the contents of a file.",
            "Append a new line to a file."
          ]
        },
        {
          heading: "Writing and Reading Files",
          explanation:
            "write() writes text to a file. read() reads file content. readline() reads one line, while readlines() returns the lines as a list.",
          example:
            "with open('sample.txt', 'w') as file:\n    file.write('Welcome to Python')\n\nwith open('sample.txt', 'r') as file:\n    content = file.read()\n\nprint(content)",
          output: "Welcome to Python",
          keyPoints: [
            "The with statement manages file closing automatically.",
            "write() writes data.",
            "read() reads data."
          ],
          practice: [
            "Write student details into a file.",
            "Read and display a text file.",
            "Count the number of lines in a file."
          ]
        }
      ]
    },

    {
      title: "10. Modules and Useful Libraries",
      topics: [
        {
          heading: "Built-in Modules",
          explanation:
            "Python includes built-in modules that provide ready-to-use functions. These modules reduce development time and make programs easier to build.",
          keyPoints: [
            "math: mathematical operations",
            "random: random values",
            "datetime: date and time operations",
            "os: operating system interaction",
            "statistics: basic statistical calculations"
          ],
          example:
            "import random\nnumber = random.randint(1, 10)\nprint(1 <= number <= 10)",
          output: "True",
          practice: [
            "Generate a random number.",
            "Display the current date using datetime.",
            "Calculate an average using statistics."
          ]
        },
        {
          heading: "Introduction to Popular Python Libraries",
          explanation:
            "External libraries provide additional functionality. They can be installed using pip. NumPy is used for numerical computing, Pandas for data analysis, Matplotlib for visualization and Flask or Django for web development.",
          syntax: "pip install package_name",
          keyPoints: [
            "pip is Python's package installer.",
            "NumPy supports numerical arrays.",
            "Pandas supports tabular data analysis.",
            "Matplotlib creates charts.",
            "Flask and Django are web frameworks."
          ],
          practice: [
            "Explain the purpose of NumPy.",
            "Differentiate Pandas and Matplotlib.",
            "Write the command to install a Python package."
          ]
        }
      ]
    }
  ],

  importantQuestions: [
    {
      question: "What is Python? Explain its features.",
      answer:
        "Python is a high-level, interpreted, general-purpose programming language created by Guido van Rossum. Its features include simple syntax, portability, dynamic typing, object-oriented support, open-source availability and a large library collection."
    },
    {
      question: "Explain Python data types.",
      answer:
        "Python data types include int for integers, float for decimal values, complex for complex numbers, str for text, bool for Boolean values, list for mutable ordered collections, tuple for immutable ordered collections, set for unique elements and dict for key-value pairs."
    },
    {
      question: "Explain type conversion with an example.",
      answer:
        "Type conversion changes a value from one data type to another. Example: a = '25'; b = int(a). Here the string '25' is converted into the integer 25."
    },
    {
      question: "Explain different types of operators in Python.",
      answer:
        "Python provides arithmetic, comparison, logical, assignment, bitwise, membership and identity operators. They are used for calculations, comparisons, conditions and checking object relationships."
    },
    {
      question: "Differentiate for loop and while loop.",
      answer:
        "A for loop is commonly used to iterate over a sequence or range. A while loop executes repeatedly as long as its condition is True. Both are used to repeat statements."
    },
    {
      question: "Explain break, continue and pass.",
      answer:
        "break terminates a loop. continue skips the current iteration and proceeds to the next one. pass is a placeholder statement that performs no operation."
    },
    {
      question: "Differentiate list and tuple.",
      answer:
        "A list is mutable and uses square brackets. A tuple is immutable and uses parentheses. Both are ordered collections and allow duplicate values."
    },
    {
      question: "What is a dictionary in Python?",
      answer:
        "A dictionary is a mutable collection that stores data as key-value pairs. Keys are unique and values are accessed using their keys."
    },
    {
      question: "What is a function? Explain its advantages.",
      answer:
        "A function is a reusable block of code designed to perform a specific task. Functions improve code reuse, readability, organization, testing and maintenance."
    },
    {
      question: "Explain lambda functions.",
      answer:
        "A lambda function is a small anonymous function created using the lambda keyword. It can contain a single expression. Example: square = lambda x: x * x."
    },
    {
      question: "Explain class and object.",
      answer:
        "A class is a blueprint that defines attributes and methods. An object is an instance of that class. Objects allow programs to represent real-world entities."
    },
    {
      question: "What is inheritance?",
      answer:
        "Inheritance is an object-oriented programming feature in which a child class obtains attributes and methods from a parent class. It supports code reuse and class relationships."
    },
    {
      question: "Explain exception handling in Python.",
      answer:
        "Exception handling manages runtime errors using try, except, else and finally. It helps a program respond to errors in a controlled way."
    },
    {
      question: "Explain file handling modes.",
      answer:
        "The common file modes are r for reading, w for writing, a for appending and x for creating a new file. The b mode is used for binary files."
    },
    {
      question: "What are Python modules and libraries?",
      answer:
        "A module is a Python file containing reusable code. A library is a collection of modules or packages. Examples include math, random, NumPy, Pandas and Matplotlib."
    }
  ]
};
