
module.exports = {
  subject: "JavaScript",
  description:
    "Detailed JavaScript study material covering programming fundamentals, functions, arrays, objects, DOM, events, ES6, asynchronous programming and error handling.",

  syllabus: [
    "Introduction to JavaScript",
    "Variables and Data Types",
    "Operators and Expressions",
    "Conditional Statements",
    "Loops",
    "Functions",
    "Arrays and Objects",
    "DOM Manipulation and Events",
    "ES6 Features",
    "Asynchronous JavaScript and Error Handling"
  ],

  chapters: [
    {
      title: "1. Introduction to JavaScript",
      topics: [
        {
          heading: "What is JavaScript?",
          explanation:
            "JavaScript is a high-level programming language mainly used to make web pages interactive and dynamic. It runs in web browsers and can also run outside browsers using environments such as Node.js.",
          keyPoints: [
            "JavaScript adds interactivity to websites.",
            "It works with HTML and CSS.",
            "It supports event-driven programming.",
            "It can run in browsers and on servers.",
            "JavaScript is dynamically typed."
          ],
          example:
            "console.log('Welcome to JavaScript!');",
          output: "Welcome to JavaScript!",
          practice: [
            "Define JavaScript.",
            "Explain the uses of JavaScript.",
            "Differentiate HTML, CSS and JavaScript."
          ]
        },
        {
          heading: "Features of JavaScript",
          explanation:
            "JavaScript provides features such as dynamic typing, functions, objects, event handling, asynchronous programming and support for modern web applications.",
          keyPoints: [
            "Lightweight and flexible language.",
            "Supports object-based programming.",
            "Supports functions as values.",
            "Provides browser event handling.",
            "Supports asynchronous operations."
          ],
          practice: [
            "List the important features of JavaScript.",
            "Explain why JavaScript is used in web development."
          ]
        },
        {
          heading: "Adding JavaScript to HTML",
          explanation:
            "JavaScript can be added to an HTML page using an internal script element or an external JavaScript file. External files are useful for separating code from HTML.",
          example:
            "<!DOCTYPE html>\n<html>\n<head>\n  <title>JavaScript Example</title>\n</head>\n<body>\n  <h1>Hello</h1>\n  <script>\n    console.log('JavaScript is working');\n  </script>\n  <script src='script.js' defer></script>\n</body>\n</html>",
          keyPoints: [
            "Internal JavaScript uses the script element.",
            "External JavaScript uses the src attribute.",
            "The defer attribute delays execution until HTML parsing is complete.",
            "JavaScript can also be loaded as a module."
          ],
          practice: [
            "Write HTML code with internal JavaScript.",
            "Connect an external JavaScript file to HTML."
          ]
        },
        {
          heading: "Output Methods",
          explanation:
            "JavaScript provides different methods to display information. console.log is commonly used for debugging, while textContent can display text inside an HTML element.",
          example:
            "console.log('Hello');\nalert('Welcome');\ndocument.getElementById('result').textContent = 'Hello Student';",
          keyPoints: [
            "console.log() displays information in the console.",
            "alert() displays a browser message dialog.",
            "textContent changes the text inside an element.",
            "document.write() writes directly into the document and is generally avoided in modern applications."
          ],
          practice: [
            "Display a message using console.log().",
            "Display text inside an HTML element."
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
            "Variables are named storage locations used to hold values. JavaScript provides let, const and var for declaring variables.",
          syntax:
            "let variableName = value;\nconst constantName = value;\nvar oldVariable = value;",
          example:
            "let name = 'Rahul';\nlet age = 20;\nconst college = 'Engineering College';\nconsole.log(name);\nconsole.log(age);\nconsole.log(college);",
          output:
            "Rahul\n20\nEngineering College",
          keyPoints: [
            "let declares a block-scoped variable.",
            "const declares a block-scoped binding that cannot be reassigned.",
            "var is function-scoped or globally scoped.",
            "Use meaningful variable names."
          ],
          practice: [
            "Declare variables for name, age and marks.",
            "Demonstrate let and const."
          ]
        },
        {
          heading: "Data Types",
          explanation:
            "JavaScript data types describe the kind of value stored in a variable. Primitive types include string, number, bigint, boolean, undefined, null and symbol. Objects and arrays are non-primitive values.",
          keyPoints: [
            "String stores text.",
            "Number stores integer and decimal numbers.",
            "Boolean stores true or false.",
            "Undefined means a value has not been assigned.",
            "Null represents an intentional absence of value.",
            "Objects store collections of properties."
          ],
          example:
            "let name = 'Asha';\nlet age = 21;\nlet price = 99.5;\nlet passed = true;\nlet result;\nlet selected = null;\n\nconsole.log(typeof name);\nconsole.log(typeof age);\nconsole.log(typeof passed);\nconsole.log(result);",
          output:
            "string\nnumber\nboolean\nundefined",
          practice: [
            "Explain JavaScript primitive data types.",
            "Write a program demonstrating five data types."
          ]
        },
        {
          heading: "Type Conversion and Type Coercion",
          explanation:
            "Type conversion means changing a value from one type to another explicitly. Type coercion means JavaScript automatically converts values during certain operations.",
          example:
            "let value = '25';\nlet number = Number(value);\nconsole.log(number + 5);\n\nconsole.log('5' + 2);\nconsole.log('5' - 2);",
          output:
            "30\n52\n3",
          keyPoints: [
            "Number() converts a suitable value to a number.",
            "String() converts a value to text.",
            "Boolean() converts a value to a boolean.",
            "The plus operator may concatenate strings.",
            "Other arithmetic operators may perform numeric conversion."
          ],
          practice: [
            "Convert a string into a number.",
            "Explain type conversion and coercion."
          ]
        },
        {
          heading: "Scope of Variables",
          explanation:
            "Scope determines where a variable can be accessed. JavaScript supports global scope, function scope and block scope.",
          example:
            "let globalValue = 10;\n\nfunction showValue() {\n  let localValue = 20;\n  console.log(globalValue);\n  console.log(localValue);\n}\n\nshowValue();",
          output: "10\n20",
          keyPoints: [
            "Global variables can be accessed from their available global scope.",
            "Function variables are limited to their function.",
            "let and const have block scope.",
            "var does not have block scope."
          ],
          practice: [
            "Explain global and local scope.",
            "Demonstrate block scope using let."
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
            "Arithmetic operators perform mathematical operations such as addition, subtraction, multiplication, division and remainder.",
          keyPoints: [
            "+ addition",
            "- subtraction",
            "* multiplication",
            "/ division",
            "% remainder",
            "** exponentiation",
            "++ increment",
            "-- decrement"
          ],
          example:
            "let a = 10;\nlet b = 3;\nconsole.log(a + b);\nconsole.log(a - b);\nconsole.log(a * b);\nconsole.log(a / b);\nconsole.log(a % b);",
          output: "13\n7\n30\n3.3333333333333335\n1",
          practice: [
            "Write a program to perform arithmetic operations.",
            "Calculate the area of a rectangle."
          ]
        },
        {
          heading: "Comparison Operators",
          explanation:
            "Comparison operators compare two values and return a boolean result. Strict equality checks both value and type, while loose equality may perform type conversion.",
          example:
            "let a = 10;\nlet b = '10';\nconsole.log(a == b);\nconsole.log(a === b);\nconsole.log(a != b);\nconsole.log(a > 5);",
          output: "true\nfalse\nfalse\ntrue",
          keyPoints: [
            "== compares values after possible conversion.",
            "=== compares value and type.",
            "!= checks loose inequality.",
            "!== checks strict inequality.",
            ">, <, >= and <= compare values."
          ],
          practice: [
            "Demonstrate equality and strict equality.",
            "Compare two numbers using JavaScript."
          ]
        },
        {
          heading: "Logical Operators",
          explanation:
            "Logical operators combine or reverse boolean conditions. They are commonly used in decision-making statements.",
          example:
            "let age = 20;\nlet hasId = true;\nconsole.log(age >= 18 && hasId);\nconsole.log(age < 18 || hasId);\nconsole.log(!hasId);",
          output: "true\ntrue\nfalse",
          keyPoints: [
            "&& means logical AND.",
            "|| means logical OR.",
            "! means logical NOT.",
            "Logical operators use short-circuit evaluation."
          ],
          practice: [
            "Check whether a person satisfies two conditions.",
            "Demonstrate AND, OR and NOT."
          ]
        },
        {
          heading: "Assignment and Ternary Operators",
          explanation:
            "Assignment operators assign or update variable values. The ternary operator provides a short conditional expression.",
          example:
            "let marks = 75;\nlet result = marks >= 35 ? 'Pass' : 'Fail';\nconsole.log(result);\n\nlet total = 10;\ntotal += 5;\nconsole.log(total);",
          output: "Pass\n15",
          keyPoints: [
            "= assigns a value.",
            "+= adds and assigns.",
            "-= subtracts and assigns.",
            "The ternary operator uses condition ? value1 : value2."
          ],
          practice: [
            "Use the ternary operator to check pass or fail.",
            "Demonstrate compound assignment operators."
          ]
        }
      ]
    },

    {
      title: "4. Conditional Statements",
      topics: [
        {
          heading: "if Statement",
          explanation:
            "The if statement executes a block of code only when its condition evaluates to true.",
          syntax:
            "if (condition) {\n  // statements\n}",
          example:
            "let age = 20;\nif (age >= 18) {\n  console.log('Eligible');\n}",
          output: "Eligible",
          practice: [
            "Check whether a number is positive.",
            "Check whether a student passed an exam."
          ]
        },
        {
          heading: "if-else Statement",
          explanation:
            "The if-else statement selects one of two blocks. The if block runs when the condition is true; otherwise, the else block runs.",
          example:
            "let number = 7;\nif (number % 2 === 0) {\n  console.log('Even');\n} else {\n  console.log('Odd');\n}",
          output: "Odd",
          practice: [
            "Write a program to check even or odd.",
            "Find the greater of two numbers."
          ]
        },
        {
          heading: "else-if Ladder",
          explanation:
            "An else-if ladder checks multiple conditions in sequence. The first condition that evaluates to true has its block executed.",
          example:
            "let marks = 82;\nif (marks >= 90) {\n  console.log('A Grade');\n} else if (marks >= 75) {\n  console.log('B Grade');\n} else if (marks >= 35) {\n  console.log('Pass');\n} else {\n  console.log('Fail');\n}",
          output: "B Grade",
          practice: [
            "Write a program to assign grades based on marks.",
            "Find the largest among three numbers."
          ]
        },
        {
          heading: "switch Statement",
          explanation:
            "The switch statement selects a code block based on the value of an expression. The break statement prevents execution from continuing into the next case.",
          syntax:
            "switch (expression) {\n  case value1:\n    // statements\n    break;\n  default:\n    // default statements\n}",
          example:
            "let day = 2;\nswitch (day) {\n  case 1:\n    console.log('Monday');\n    break;\n  case 2:\n    console.log('Tuesday');\n    break;\n  default:\n    console.log('Invalid day');\n}",
          output: "Tuesday",
          practice: [
            "Create a simple calculator using switch.",
            "Display a day name using switch."
          ]
        }
      ]
    },

    {
      title: "5. Loops",
      topics: [
        {
          heading: "for Loop",
          explanation:
            "A for loop repeats a block of statements. It contains initialization, a condition and an update expression.",
          syntax:
            "for (initialization; condition; update) {\n  // statements\n}",
          example:
            "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
          output: "1\n2\n3\n4\n5",
          practice: [
            "Print numbers from 1 to 10.",
            "Print the multiplication table of 5."
          ]
        },
        {
          heading: "while Loop",
          explanation:
            "A while loop repeats its block as long as the given condition is true. The condition is checked before each iteration.",
          example:
            "let i = 1;\nwhile (i <= 5) {\n  console.log(i);\n  i++;\n}",
          output: "1\n2\n3\n4\n5",
          practice: [
            "Print numbers from 1 to 10 using while.",
            "Find the sum of the first five natural numbers."
          ]
        },
        {
          heading: "do-while Loop",
          explanation:
            "A do-while loop executes its block at least once because its condition is checked after the block.",
          example:
            "let i = 1;\ndo {\n  console.log(i);\n  i++;\n} while (i <= 3);",
          output: "1\n2\n3",
          practice: [
            "Demonstrate a do-while loop.",
            "Differentiate while and do-while."
          ]
        },
        {
          heading: "break and continue",
          explanation:
            "The break statement terminates a loop. The continue statement skips the current iteration and moves to the next iteration.",
          example:
            "for (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  if (i === 5) break;\n  console.log(i);\n}",
          output: "1\n2\n4",
          practice: [
            "Skip even numbers using continue.",
            "Stop a loop using break."
          ]
        },
        {
          heading: "Nested Loops",
          explanation:
            "A nested loop is a loop placed inside another loop. It is useful for patterns, tables and operations involving rows and columns.",
          example:
            "for (let i = 1; i <= 3; i++) {\n  let row = '';\n  for (let j = 1; j <= i; j++) {\n    row += '* ';\n  }\n  console.log(row);\n}",
          output: "*\n* *\n* * *",
          practice: [
            "Print a right triangle star pattern.",
            "Print a multiplication table using nested loops."
          ]
        }
      ]
    },

    {
      title: "6. Functions",
      topics: [
        {
          heading: "Function Declaration",
          explanation:
            "A function is a reusable block of code designed to perform a particular task. It can accept parameters and return a result.",
          syntax:
            "function functionName(parameters) {\n  // statements\n  return value;\n}",
          example:
            "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(10, 20));",
          output: "30",
          keyPoints: [
            "Functions reduce repeated code.",
            "Parameters receive input values.",
            "Arguments are values passed during a function call.",
            "return sends a result back to the caller."
          ],
          practice: [
            "Create a function to add two numbers.",
            "Create a function to find the square of a number."
          ]
        },
        {
          heading: "Function Expression",
          explanation:
            "A function expression stores a function inside a variable. Function expressions can be anonymous or named.",
          example:
            "const multiply = function(a, b) {\n  return a * b;\n};\nconsole.log(multiply(4, 5));",
          output: "20",
          practice: [
            "Create a function expression to subtract two numbers."
          ]
        },
        {
          heading: "Arrow Functions",
          explanation:
            "Arrow functions provide shorter syntax for writing function expressions. They also have different rules for this compared with regular functions.",
          syntax:
            "const functionName = (parameters) => {\n  // statements\n};",
          example:
            "const square = number => number * number;\nconsole.log(square(5));",
          output: "25",
          practice: [
            "Create an arrow function to calculate a rectangle's area.",
            "Convert a normal function into an arrow function."
          ]
        },
        {
          heading: "Default and Rest Parameters",
          explanation:
            "Default parameters provide a value when an argument is omitted or undefined. Rest parameters collect remaining arguments into an array.",
          example:
            "function greet(name = 'Student') {\n  console.log('Hello ' + name);\n}\ngreet();\n\nfunction sum(...numbers) {\n  return numbers.reduce((total, n) => total + n, 0);\n}\nconsole.log(sum(1, 2, 3, 4));",
          output: "Hello Student\n10",
          practice: [
            "Create a function with a default parameter.",
            "Calculate a total using rest parameters."
          ]
        },
        {
          heading: "Callback Functions",
          explanation:
            "A callback is a function passed to another function as an argument. The receiving function can call it when required.",
          example:
            "function calculate(a, b, callback) {\n  return callback(a, b);\n}\n\nconst result = calculate(5, 3, (x, y) => x + y);\nconsole.log(result);",
          output: "8",
          practice: [
            "Create a callback function for addition.",
            "Explain callback functions with an example."
          ]
        }
      ]
    },

    {
      title: "7. Arrays and Objects",
      topics: [
        {
          heading: "Arrays",
          explanation:
            "An array stores multiple values in a single variable. JavaScript arrays are zero-indexed, meaning the first element is at index 0.",
          syntax:
            "let arrayName = [value1, value2, value3];",
          example:
            "let numbers = [10, 20, 30, 40];\nconsole.log(numbers[0]);\nconsole.log(numbers.length);",
          output: "10\n4",
          keyPoints: [
            "Array indexes start from zero.",
            "length returns the number of elements.",
            "Arrays can store different types of values.",
            "Arrays are mutable."
          ],
          practice: [
            "Create an array of five numbers.",
            "Display the first and last array elements."
          ]
        },
        {
          heading: "Array Methods",
          explanation:
            "JavaScript provides built-in methods to add, remove, search and process array elements.",
          keyPoints: [
            "push() adds an item at the end.",
            "pop() removes the last item.",
            "unshift() adds an item at the beginning.",
            "shift() removes the first item.",
            "includes() checks whether an item exists.",
            "indexOf() returns an item's index or -1.",
            "slice() returns a selected portion without changing the original array.",
            "splice() can add or remove elements from an array."
          ],
          example:
            "let fruits = ['Apple', 'Banana'];\nfruits.push('Mango');\nconsole.log(fruits);\nfruits.pop();\nconsole.log(fruits);",
          output:
            "['Apple', 'Banana', 'Mango']\n['Apple', 'Banana']",
          practice: [
            "Add and remove array elements.",
            "Find an element using includes()."
          ]
        },
        {
          heading: "Array Iteration Methods",
          explanation:
            "Methods such as forEach, map, filter and reduce help process arrays. map creates a new array, filter selects matching items and reduce combines items into a single result.",
          example:
            "let numbers = [1, 2, 3, 4];\n\nlet doubled = numbers.map(n => n * 2);\nlet even = numbers.filter(n => n % 2 === 0);\nlet total = numbers.reduce((sum, n) => sum + n, 0);\n\nconsole.log(doubled);\nconsole.log(even);\nconsole.log(total);",
          output: "[2, 4, 6, 8]\n[2, 4]\n10",
          practice: [
            "Use map() to square array elements.",
            "Use filter() to select even numbers.",
            "Use reduce() to calculate a sum."
          ]
        },
        {
          heading: "Objects",
          explanation:
            "An object stores related data using key-value pairs. Properties describe the object, and methods are functions stored as object properties.",
          syntax:
            "const objectName = {\n  property: value,\n  method() {\n    // statements\n  }\n};",
          example:
            "const student = {\n  name: 'Ravi',\n  age: 20,\n  course: 'CSE',\n  display() {\n    return this.name;\n  }\n};\nconsole.log(student.name);\nconsole.log(student.display());",
          output: "Ravi\nRavi",
          keyPoints: [
            "Objects store key-value pairs.",
            "Properties can be accessed using dot notation or bracket notation.",
            "Methods are functions stored in objects.",
            "this refers to a context-dependent object."
          ],
          practice: [
            "Create a student object.",
            "Access object properties using both notations."
          ]
        },
        {
          heading: "Destructuring and Spread",
          explanation:
            "Destructuring extracts values from arrays or properties from objects into variables. The spread syntax expands iterable values or object properties.",
          example:
            "const colors = ['Red', 'Green', 'Blue'];\nconst [first, second] = colors;\nconsole.log(first, second);\n\nconst student = { name: 'Asha', age: 20 };\nconst { name, age } = student;\nconsole.log(name, age);\n\nconst moreColors = [...colors, 'Yellow'];\nconsole.log(moreColors);",
          output:
            "Red Green\nAsha 20\n['Red', 'Green', 'Blue', 'Yellow']",
          practice: [
            "Demonstrate array destructuring.",
            "Demonstrate object destructuring.",
            "Combine two arrays using spread syntax."
          ]
        }
      ]
    },

    {
      title: "8. DOM Manipulation and Events",
      topics: [
        {
          heading: "Introduction to DOM",
          explanation:
            "DOM stands for Document Object Model. It represents an HTML document as a tree of objects. JavaScript uses the DOM to read and modify page content, attributes and styles.",
          keyPoints: [
            "DOM represents the HTML document.",
            "JavaScript can select HTML elements.",
            "JavaScript can change content and attributes.",
            "JavaScript can create and remove elements."
          ],
          practice: [
            "Define DOM.",
            "Explain the uses of DOM in web development."
          ]
        },
        {
          heading: "Selecting HTML Elements",
          explanation:
            "JavaScript provides methods to select elements from the DOM. Common methods include getElementById, getElementsByClassName, querySelector and querySelectorAll.",
          example:
            "const heading = document.getElementById('title');\nconst firstItem = document.querySelector('.item');\nconst allItems = document.querySelectorAll('.item');\nconsole.log(heading);\nconsole.log(firstItem);\nconsole.log(allItems.length);",
          keyPoints: [
            "getElementById selects by ID.",
            "getElementsByClassName selects by class.",
            "querySelector returns the first matching element.",
            "querySelectorAll returns a static NodeList of matching elements."
          ],
          practice: [
            "Select a heading using its ID.",
            "Select all paragraphs using querySelectorAll()."
          ]
        },
        {
          heading: "Changing Content and Styles",
          explanation:
            "JavaScript can update an element's text, HTML and CSS classes. textContent is suitable for inserting plain text, while innerHTML parses HTML markup and should not be used with untrusted input.",
          example:
            "const heading = document.getElementById('title');\nheading.textContent = 'Welcome Student';\nheading.style.color = 'blue';\nheading.classList.add('active');",
          keyPoints: [
            "textContent changes text.",
            "innerHTML changes HTML markup.",
            "style changes inline CSS properties.",
            "classList.add() adds a class.",
            "classList.remove() removes a class.",
            "classList.toggle() switches a class."
          ],
          practice: [
            "Change a heading using textContent.",
            "Change an element's background color.",
            "Toggle a CSS class using JavaScript."
          ]
        },
        {
          heading: "Event Handling",
          explanation:
            "An event is an action or occurrence detected by the browser. Examples include clicks, key presses, form submissions and mouse movement. addEventListener() attaches an event handler to an element.",
          example:
            "<button id='btn'>Click Me</button>\n<p id='result'></p>\n\n<script>\nconst button = document.getElementById('btn');\nbutton.addEventListener('click', function() {\n  document.getElementById('result').textContent = 'Button clicked';\n});\n</script>",
          output: "After clicking the button: Button clicked",
          keyPoints: [
            "click occurs when an element is clicked.",
            "input occurs when an input value changes.",
            "change occurs when a control's value is committed.",
            "submit occurs when a form is submitted.",
            "addEventListener() registers an event handler."
          ],
          practice: [
            "Create a button click event.",
            "Display entered text when a user types.",
            "Handle a form submission."
          ]
        },
        {
          heading: "Form Validation",
          explanation:
            "Form validation checks whether user input satisfies required rules before processing. JavaScript can check empty fields, email formats and numeric ranges. HTML validation attributes should also be used where suitable.",
          example:
            "function validateForm() {\n  const name = document.getElementById('name').value.trim();\n  if (name === '') {\n    alert('Name is required');\n    return false;\n  }\n  return true;\n}",
          keyPoints: [
            "Check required fields.",
            "Validate data formats.",
            "Give clear error messages.",
            "Use trim() to remove surrounding whitespace.",
            "Server-side validation is also necessary for security."
          ],
          practice: [
            "Validate a required name field.",
            "Check whether a number is within a valid range."
          ]
        }
      ]
    },

    {
      title: "9. ES6 Features and Modern JavaScript",
      topics: [
        {
          heading: "let and const",
          explanation:
            "ES6 introduced let and const as block-scoped variable declarations. let allows reassignment, while const prevents reassignment of the binding.",
          example:
            "let score = 80;\nscore = 90;\nconst college = 'BVB';\nconsole.log(score);\nconsole.log(college);",
          output: "90\nBVB",
          practice: [
            "Differentiate let, const and var."
          ]
        },
        {
          heading: "Template Literals",
          explanation:
            "Template literals use backticks and allow variables and expressions to be inserted using ${}. They also support multiline strings.",
          example:
            "const name = 'Ravi';\nconst marks = 85;\nconsole.log(`Student: ${name}`);\nconsole.log(`Marks: ${marks}`);",
          output: "Student: Ravi\nMarks: 85",
          practice: [
            "Create a message using template literals.",
            "Explain string interpolation."
          ]
        },
        {
          heading: "Classes and Inheritance",
          explanation:
            "JavaScript classes provide syntax for creating objects and working with inheritance. A class can define a constructor and methods. The extends keyword creates a subclass.",
          example:
            "class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n  speak() {\n    return this.name + ' makes a sound';\n  }\n}\n\nclass Dog extends Animal {\n  speak() {\n    return this.name + ' barks';\n  }\n}\n\nconst dog = new Dog('Tommy');\nconsole.log(dog.speak());",
          output: "Tommy barks",
          keyPoints: [
            "class defines a class.",
            "constructor initializes new objects.",
            "extends creates inheritance.",
            "super() calls the parent constructor.",
            "Methods can be overridden."
          ],
          practice: [
            "Create a Student class.",
            "Demonstrate inheritance using two classes."
          ]
        },
        {
          heading: "Modules",
          explanation:
            "JavaScript modules divide programs into separate files. The export keyword makes code available to other modules, while import brings exported code into a module.",
          example:
            "// math.js\nexport function add(a, b) {\n  return a + b;\n}\n\n// app.js\nimport { add } from './math.js';\nconsole.log(add(5, 3));",
          output: "8",
          keyPoints: [
            "export makes functions or values available.",
            "import uses exported values.",
            "Modules help organize large projects.",
            "Browser module scripts use type='module'."
          ],
          practice: [
            "Create a module that exports an addition function.",
            "Import a function into another module."
          ]
        },
        {
          heading: "Map, Set and Optional Chaining",
          explanation:
            "Map stores key-value pairs and allows different key types. Set stores unique values. Optional chaining safely accesses nested properties when an intermediate value may be null or undefined.",
          example:
            "const student = new Map();\nstudent.set('name', 'Asha');\nconsole.log(student.get('name'));\n\nconst numbers = new Set([1, 2, 2, 3]);\nconsole.log(numbers.size);\n\nconst user = { profile: { city: 'Hubballi' } };\nconsole.log(user.profile?.city);",
          output: "Asha\n3\nHubballi",
          practice: [
            "Demonstrate Map operations.",
            "Remove duplicate values using Set.",
            "Explain optional chaining."
          ]
        }
      ]
    },

    {
      title: "10. Asynchronous JavaScript and Error Handling",
      topics: [
        {
          heading: "Synchronous and Asynchronous JavaScript",
          explanation:
            "Synchronous code runs one operation at a time in sequence. Asynchronous programming allows certain operations, such as timers and network requests, to complete without blocking the main JavaScript execution flow.",
          example:
            "console.log('Start');\nsetTimeout(() => {\n  console.log('Timer finished');\n}, 1000);\nconsole.log('End');",
          output:
            "Start\nEnd\nTimer finished",
          keyPoints: [
            "Synchronous statements execute in sequence.",
            "Asynchronous operations may complete later.",
            "Callbacks can handle later results.",
            "Promises and async/await help manage asynchronous work."
          ],
          practice: [
            "Differentiate synchronous and asynchronous programming.",
            "Demonstrate setTimeout()."
          ]
        },
        {
          heading: "Promises",
          explanation:
            "A Promise represents the eventual result of an asynchronous operation. It can be pending, fulfilled or rejected. then() handles fulfillment, catch() handles rejection and finally() runs after settlement.",
          example:
            "const promise = new Promise((resolve, reject) => {\n  resolve('Task completed');\n});\n\npromise\n  .then(result => console.log(result))\n  .catch(error => console.log(error))\n  .finally(() => console.log('Finished'));",
          output:
            "Task completed\nFinished",
          practice: [
            "Create a Promise that resolves successfully.",
            "Handle a rejected Promise using catch()."
          ]
        },
        {
          heading: "Async and Await",
          explanation:
            "The async keyword declares a function that returns a Promise. The await keyword pauses that async function until a Promise settles, making asynchronous code easier to read.",
          example:
            "function getData() {\n  return Promise.resolve('Data received');\n}\n\nasync function displayData() {\n  const result = await getData();\n  console.log(result);\n}\n\ndisplayData();",
          output: "Data received",
          keyPoints: [
            "async functions return Promises.",
            "await is normally used inside async functions.",
            "try and catch can handle errors.",
            "await does not block the entire JavaScript environment."
          ],
          practice: [
            "Write an async function.",
            "Use await to read a Promise result."
          ]
        },
        {
          heading: "Fetch API",
          explanation:
            "The Fetch API is used to make network requests and receive responses. It returns a Promise. Response.json() parses a JSON response asynchronously. Applications should check response.ok because HTTP error responses do not automatically reject the fetch Promise.",
          example:
            "async function loadData() {\n  try {\n    const response = await fetch('/api/students');\n    if (!response.ok) {\n      throw new Error('Request failed');\n    }\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.log(error.message);\n  }\n}",
          keyPoints: [
            "fetch() sends a network request.",
            "It returns a Promise.",
            "response.json() reads JSON data.",
            "response.ok checks HTTP success status.",
            "try/catch handles request errors."
          ],
          practice: [
            "Fetch data from a JSON API.",
            "Handle a network error using try/catch."
          ]
        },
        {
          heading: "Error Handling",
          explanation:
            "Error handling prevents unexpected problems from stopping an application without a useful response. JavaScript provides try, catch and finally for handling exceptions. The throw statement creates an error.",
          example:
            "try {\n  let age = -5;\n  if (age < 0) {\n    throw new Error('Age cannot be negative');\n  }\n  console.log(age);\n} catch (error) {\n  console.log(error.message);\n} finally {\n  console.log('Validation completed');\n}",
          output:
            "Age cannot be negative\nValidation completed",
          keyPoints: [
            "try contains code that may produce an error.",
            "catch handles an error.",
            "finally executes after try/catch.",
            "throw creates or raises an exception.",
            "Error objects contain useful error information."
          ],
          practice: [
            "Demonstrate try and catch.",
            "Create a custom error using throw.",
            "Explain the purpose of finally."
          ]
        }
      ]
    }
  ],

  importantQuestions: [
    {
      question: "What is JavaScript? Explain its features.",
      answer:
        "JavaScript is a programming language used to create interactive and dynamic web pages. Its features include dynamic typing, functions, objects, event handling, asynchronous programming and browser support."
    },
    {
      question: "How can JavaScript be included in HTML?",
      answer:
        "JavaScript can be included using an internal script element or an external JavaScript file connected with the script src attribute. The defer attribute can delay execution until HTML parsing is complete."
    },
    {
      question: "Differentiate var, let and const.",
      answer:
        "var is function-scoped or globally scoped. let is block-scoped and allows reassignment. const is block-scoped and does not allow reassignment of its binding."
    },
    {
      question: "Explain JavaScript data types.",
      answer:
        "Primitive types are string, number, bigint, boolean, undefined, null and symbol. Objects, arrays and functions are examples of non-primitive values."
    },
    {
      question: "Explain JavaScript operators.",
      answer:
        "JavaScript operators include arithmetic, comparison, logical, assignment, conditional and other operators. They are used to calculate values and evaluate conditions."
    },
    {
      question: "Differentiate == and ===.",
      answer:
        "The == operator compares values after possible type conversion. The === operator compares both value and type without type conversion."
    },
    {
      question: "Explain conditional statements.",
      answer:
        "Conditional statements control program execution based on conditions. JavaScript provides if, if-else, else-if and switch statements."
    },
    {
      question: "Explain different types of loops.",
      answer:
        "JavaScript supports for, while and do-while loops. for...of iterates over iterable values, while for...in iterates over enumerable property keys."
    },
    {
      question: "What is a function?",
      answer:
        "A function is a reusable block of code that performs a specific task. It can receive parameters, execute statements and return a result."
    },
    {
      question: "What is an arrow function?",
      answer:
        "An arrow function is a shorter way to write a function expression using the => symbol. Arrow functions do not have their own this value."
    },
    {
      question: "Explain arrays and array methods.",
      answer:
        "An array stores multiple values in one variable. Common methods include push, pop, shift, unshift, slice, splice, map, filter and reduce."
    },
    {
      question: "What is an object in JavaScript?",
      answer:
        "An object is a collection of properties stored as key-value pairs. Properties can hold values or functions called methods."
    },
    {
      question: "What is DOM?",
      answer:
        "DOM stands for Document Object Model. It represents an HTML document as a tree of objects that JavaScript can access and modify."
    },
    {
      question: "Explain event handling in JavaScript.",
      answer:
        "Event handling allows JavaScript to respond to actions such as clicks, keyboard input and form submissions. addEventListener() attaches event handlers to elements."
    },
    {
      question: "What are Promises and async/await?",
      answer:
        "A Promise represents the eventual success or failure of an asynchronous operation. async/await provides a readable way to work with Promises and handle results."
    }
  ]
};
