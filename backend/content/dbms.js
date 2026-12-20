
module.exports = {
  subject: "DBMS",
  description:
    "Complete Database Management System study material covering database concepts, ER models, relational algebra, SQL, normalization, transactions, indexing and recovery.",

  syllabus: [
    "Introduction to DBMS",
    "Database Architecture and Data Models",
    "ER Model and ER Diagrams",
    "Relational Model and Keys",
    "Relational Algebra",
    "SQL Commands",
    "Joins, Subqueries and Views",
    "Functional Dependencies and Normalization",
    "Transactions and Concurrency Control",
    "Indexing, Backup and Recovery"
  ],

  chapters: [
    {
      title: "1. Introduction to DBMS",
      topics: [
        {
          heading: "What is a Database?",
          explanation:
            "A database is an organized collection of related data. It stores information in a structured way so that users and applications can easily access, manage and update it. Examples include student records, banking information and library records.",
          keyPoints: [
            "A database stores related information.",
            "It supports searching and updating data.",
            "It can store large amounts of information.",
            "Examples include college and banking databases."
          ],
          practice: [
            "Define database.",
            "Give three real-world examples of databases."
          ]
        },
        {
          heading: "What is DBMS?",
          explanation:
            "DBMS stands for Database Management System. It is software used to create, store, retrieve, update and manage databases. It acts as an interface between users and the database.",
          keyPoints: [
            "DBMS manages database operations.",
            "It provides data security.",
            "It supports data sharing.",
            "It provides backup and recovery facilities.",
            "Examples include MySQL, Oracle, PostgreSQL and SQL Server."
          ],
          example:
            "College Management System:\n\nStudent Table\n+----+--------+------+\n| ID | Name   | Age  |\n+----+--------+------+\n| 1  | Ravi   | 20   |\n| 2  | Asha   | 21   |\n+----+--------+------+",
          output:
            "The college database stores student details and allows authorized users to retrieve and update them.",
          practice: [
            "Define DBMS.",
            "Explain the functions of DBMS.",
            "Give examples of DBMS software."
          ]
        },
        {
          heading: "Advantages of DBMS",
          explanation:
            "DBMS provides a systematic method of managing data. It reduces unnecessary duplication and allows authorized users to access shared information.",
          keyPoints: [
            "Reduces data redundancy.",
            "Improves data consistency.",
            "Provides security and access control.",
            "Supports data sharing.",
            "Provides backup and recovery.",
            "Supports concurrent access."
          ],
          practice: [
            "Explain five advantages of DBMS."
          ]
        },
        {
          heading: "File System vs DBMS",
          explanation:
            "A traditional file system stores information in separate files. A DBMS provides structured data management, relationships, query processing and access control.",
          keyPoints: [
            "File systems may cause repeated data storage.",
            "DBMS provides better centralized management.",
            "DBMS supports database queries.",
            "DBMS offers transaction and recovery facilities.",
            "DBMS may require more resources and administration."
          ],
          practice: [
            "Differentiate file system and DBMS."
          ]
        },
        {
          heading: "Database Users and DBA",
          explanation:
            "Database users interact with databases in different ways. A Database Administrator (DBA) manages database security, permissions, performance, backup and recovery.",
          keyPoints: [
            "DBA manages the database environment.",
            "Database designers define database structures.",
            "Application programmers develop database applications.",
            "End users access data through applications or queries."
          ],
          practice: [
            "Explain the responsibilities of a DBA.",
            "List different types of database users."
          ]
        }
      ]
    },

    {
      title: "2. Database Architecture and Data Models",
      topics: [
        {
          heading: "Three-Schema Architecture",
          explanation:
            "The three-schema architecture separates a database into external, conceptual and internal levels. It helps provide data abstraction and data independence.",
          keyPoints: [
            "External level describes individual user views.",
            "Conceptual level describes the overall logical database.",
            "Internal level describes physical storage.",
            "The architecture separates user views from physical details."
          ],
          example:
            "External Level\n       |\nConceptual Level\n       |\nInternal Level\n       |\nPhysical Storage",
          practice: [
            "Explain the three-schema architecture.",
            "Draw the three levels of DBMS architecture."
          ]
        },
        {
          heading: "Data Abstraction",
          explanation:
            "Data abstraction hides unnecessary implementation details from users. It allows users to work with the information they need without understanding how it is physically stored.",
          keyPoints: [
            "Physical abstraction hides storage details.",
            "Logical abstraction hides database structure details from certain users.",
            "View abstraction displays only required information."
          ],
          practice: [
            "Define data abstraction.",
            "Explain the three levels of data abstraction."
          ]
        },
        {
          heading: "Data Independence",
          explanation:
            "Data independence means changes at one schema level do not necessarily require changes at higher levels.",
          keyPoints: [
            "Physical data independence separates storage changes from logical structure.",
            "Logical data independence separates logical changes from user views.",
            "It improves database maintenance."
          ],
          practice: [
            "Differentiate logical and physical data independence."
          ]
        },
        {
          heading: "Database Models",
          explanation:
            "A data model describes how data is organized, related and stored. Common models include hierarchical, network, relational and object-oriented models.",
          keyPoints: [
            "Hierarchical model organizes data like a tree.",
            "Network model supports multiple relationships.",
            "Relational model stores data in tables.",
            "Object-oriented model represents data as objects."
          ],
          practice: [
            "Explain different database models.",
            "Why is the relational model widely used?"
          ]
        },
        {
          heading: "Database Languages",
          explanation:
            "Database languages provide commands to define database structures, manipulate data, control access and manage transactions.",
          keyPoints: [
            "DDL defines database structures.",
            "DML retrieves and modifies data.",
            "DCL controls access permissions.",
            "TCL manages transactions.",
            "DQL is commonly used to refer to data retrieval commands such as SELECT."
          ],
          practice: [
            "Explain DDL, DML, DCL and TCL with examples."
          ]
        }
      ]
    },

    {
      title: "3. ER Model and ER Diagrams",
      topics: [
        {
          heading: "Introduction to ER Model",
          explanation:
            "The Entity Relationship model is a conceptual database design model. It represents real-world objects, their properties and relationships using entities, attributes and relationships.",
          keyPoints: [
            "ER stands for Entity Relationship.",
            "It is used during database design.",
            "Entities represent objects.",
            "Attributes describe entities.",
            "Relationships connect entities."
          ],
          example:
            "STUDENT ---- ENROLLS ---- COURSE\n\nSTUDENT attributes: Student_ID, Name\nCOURSE attributes: Course_ID, Title",
          practice: [
            "Define the ER model.",
            "Explain the purpose of an ER diagram."
          ]
        },
        {
          heading: "Entities and Entity Sets",
          explanation:
            "An entity is a distinguishable real-world object, such as a student or employee. An entity set is a collection of similar entities.",
          keyPoints: [
            "A student is an entity.",
            "A collection of students is an entity set.",
            "Strong entities have their own identifying key.",
            "Weak entities depend on another entity for identification."
          ],
          practice: [
            "Define entity and entity set.",
            "Differentiate strong and weak entities."
          ]
        },
        {
          heading: "Attributes and Their Types",
          explanation:
            "Attributes describe the properties of entities. They may be simple, composite, single-valued, multivalued, derived or key attributes.",
          keyPoints: [
            "Simple attribute cannot be divided further.",
            "Composite attribute can be divided into parts.",
            "Single-valued attribute has one value per entity.",
            "Multivalued attribute can have multiple values.",
            "Derived attribute is calculated from other data.",
            "Key attribute identifies an entity."
          ],
          example:
            "STUDENT\n- Student_ID: Key\n- Name: Composite\n- Phone: Multivalued\n- Age: Derived from Date_of_Birth",
          practice: [
            "Explain different types of attributes.",
            "Give examples of composite and derived attributes."
          ]
        },
        {
          heading: "Relationships and Cardinality",
          explanation:
            "A relationship describes an association between entities. Cardinality specifies how many entities can participate in a relationship.",
          keyPoints: [
            "One-to-one: one entity relates to one entity.",
            "One-to-many: one entity relates to many entities.",
            "Many-to-one: many entities relate to one entity.",
            "Many-to-many: many entities relate to many entities."
          ],
          example:
            "ONE-TO-ONE: Person ---- Passport\nONE-TO-MANY: Department ---- Employees\nMANY-TO-MANY: Students ---- Courses",
          practice: [
            "Explain different types of cardinality.",
            "Give a real-world example of many-to-many relationships."
          ]
        },
        {
          heading: "ER Diagram Symbols",
          explanation:
            "ER diagrams use standard symbols to represent database components. Rectangles represent entities, ovals represent attributes, diamonds represent relationships and underlined attributes represent keys.",
          keyPoints: [
            "Rectangle: Entity.",
            "Double rectangle: Weak entity.",
            "Oval: Attribute.",
            "Double oval: Multivalued attribute.",
            "Diamond: Relationship.",
            "Underlined attribute: Key attribute."
          ],
          practice: [
            "Draw an ER diagram for a college database.",
            "Explain the symbols used in ER diagrams."
          ]
        },
        {
          heading: "Converting ER Model into Tables",
          explanation:
            "An ER model can be converted into relational tables. Entities usually become tables, attributes become columns, and relationships are represented using foreign keys or separate tables depending on their cardinality.",
          keyPoints: [
            "Strong entities become tables.",
            "Key attributes become primary keys.",
            "One-to-many relationships commonly use a foreign key on the many side.",
            "Many-to-many relationships require a separate junction table.",
            "Multivalued attributes are generally represented in separate tables."
          ],
          practice: [
            "Convert a Student-Course ER model into relational tables."
          ]
        }
      ]
    },

    {
      title: "4. Relational Model and Keys",
      topics: [
        {
          heading: "Relational Model",
          explanation:
            "The relational model organizes data into tables called relations. Each table contains rows and columns. A row is called a tuple and a column is called an attribute.",
          keyPoints: [
            "Relation means table.",
            "Tuple means row.",
            "Attribute means column.",
            "Domain describes permitted values.",
            "A relation contains records of the same structure."
          ],
          example:
            "STUDENT\n+------------+-------+------+\n| Student_ID | Name  | Age  |\n+------------+-------+------+\n| 101        | Ravi  | 20   |\n| 102        | Asha  | 21   |\n+------------+-------+------+",
          practice: [
            "Define relation, tuple and attribute.",
            "Explain the relational model."
          ]
        },
        {
          heading: "Primary Key",
          explanation:
            "A primary key is an attribute or combination of attributes that uniquely identifies every row in a table. It cannot contain NULL values.",
          keyPoints: [
            "Uniquely identifies records.",
            "Cannot contain NULL values.",
            "A table has one primary key constraint.",
            "A primary key can contain multiple columns."
          ],
          example:
            "CREATE TABLE Student (\n  student_id INT PRIMARY KEY,\n  name VARCHAR(50)\n);",
          practice: [
            "Define primary key.",
            "Create a table with a primary key."
          ]
        },
        {
          heading: "Candidate, Super and Alternate Keys",
          explanation:
            "A super key is any set of attributes that uniquely identifies a row. A candidate key is a minimal super key. A candidate key not selected as the primary key is called an alternate key.",
          keyPoints: [
            "Super key guarantees uniqueness.",
            "Candidate key is minimal.",
            "Primary key is the selected candidate key.",
            "Alternate keys are remaining candidate keys."
          ],
          practice: [
            "Differentiate super key and candidate key.",
            "Define alternate key."
          ]
        },
        {
          heading: "Foreign Key",
          explanation:
            "A foreign key is an attribute or group of attributes that refers to a candidate key, commonly the primary key, of another table. It helps maintain referential integrity.",
          example:
            "CREATE TABLE Department (\n  dept_id INT PRIMARY KEY,\n  dept_name VARCHAR(50)\n);\n\nCREATE TABLE Student (\n  student_id INT PRIMARY KEY,\n  name VARCHAR(50),\n  dept_id INT,\n  FOREIGN KEY (dept_id) REFERENCES Department(dept_id)\n);",
          keyPoints: [
            "Foreign keys create relationships between tables.",
            "They help maintain referential integrity.",
            "A foreign key may contain NULL when permitted.",
            "A foreign key can reference a candidate key."
          ],
          practice: [
            "Define foreign key.",
            "Create two related tables using a foreign key."
          ]
        },
        {
          heading: "Integrity Constraints",
          explanation:
            "Integrity constraints are rules that maintain correct and consistent data in a database.",
          keyPoints: [
            "Domain constraint restricts permitted values.",
            "Entity integrity requires a valid primary key.",
            "Referential integrity maintains valid references.",
            "UNIQUE prevents duplicate values.",
            "NOT NULL prevents missing values.",
            "CHECK validates a condition."
          ],
          example:
            "CREATE TABLE Student (\n  id INT PRIMARY KEY,\n  name VARCHAR(50) NOT NULL,\n  age INT CHECK (age >= 16),\n  email VARCHAR(100) UNIQUE\n);",
          practice: [
            "Explain different integrity constraints.",
            "Demonstrate CHECK and UNIQUE."
          ]
        }
      ]
    },

    {
      title: "5. Relational Algebra",
      topics: [
        {
          heading: "Introduction to Relational Algebra",
          explanation:
            "Relational algebra is a procedural query language used to perform operations on relations. Its operations take relations as input and produce relations as output.",
          keyPoints: [
            "It is based on mathematical set operations.",
            "It works with relations.",
            "It provides a foundation for relational query processing.",
            "Its output is also a relation."
          ],
          practice: [
            "Define relational algebra.",
            "Explain its importance in DBMS."
          ]
        },
        {
          heading: "Selection Operation",
          explanation:
            "Selection chooses rows from a relation that satisfy a specified condition. It is represented by the Greek letter sigma.",
          syntax:
            "σ condition (Relation)",
          example:
            "STUDENT\nID | Name | Age\n1  | Ravi | 20\n2  | Asha | 17\n3  | Kiran| 21\n\nσ Age > 18 (STUDENT)",
          output:
            "ID | Name  | Age\n1  | Ravi  | 20\n3  | Kiran | 21",
          practice: [
            "Select students whose age is greater than 18."
          ]
        },
        {
          heading: "Projection Operation",
          explanation:
            "Projection selects specified columns from a relation. It is represented by the Greek letter pi. Duplicate rows are removed under classical relational algebra.",
          syntax:
            "π attribute1, attribute2 (Relation)",
          example:
            "π Name (STUDENT)",
          output:
            "Name\nRavi\nAsha\nKiran",
          practice: [
            "Display only student names using projection."
          ]
        },
        {
          heading: "Union and Set Difference",
          explanation:
            "Union combines tuples from two union-compatible relations. Set difference returns tuples present in the first relation but not in the second.",
          keyPoints: [
            "Union is represented by ∪.",
            "Difference is represented by −.",
            "Relations must be union-compatible.",
            "Union removes duplicate tuples in classical relational algebra."
          ],
          example:
            "A = {1, 2, 3}\nB = {2, 3, 4}\n\nA UNION B = {1, 2, 3, 4}\nA - B = {1}",
          practice: [
            "Explain union and set difference.",
            "Give an example of union-compatible relations."
          ]
        },
        {
          heading: "Cartesian Product and Rename",
          explanation:
            "Cartesian product combines each tuple of one relation with every tuple of another relation. Rename changes the name of a relation or its attributes.",
          keyPoints: [
            "Cartesian product is represented by ×.",
            "If one relation has m tuples and another has n, the result has m × n tuples.",
            "Rename is represented by rho."
          ],
          example:
            "A = {1, 2}\nB = {X, Y}\n\nA × B =\n(1, X)\n(1, Y)\n(2, X)\n(2, Y)",
          practice: [
            "Calculate the result of a Cartesian product.",
            "Explain the rename operation."
          ]
        },
        {
          heading: "Join Operation",
          explanation:
            "A join combines related tuples from two relations based on a condition. Common forms include theta join, equi-join and natural join.",
          keyPoints: [
            "Join combines related tables.",
            "Theta join uses a comparison condition.",
            "Equi-join uses equality.",
            "Natural join matches common attributes with compatible names."
          ],
          practice: [
            "Explain different types of joins in relational algebra."
          ]
        }
      ]
    },

    {
      title: "6. SQL Commands",
      topics: [
        {
          heading: "Introduction to SQL",
          explanation:
            "SQL stands for Structured Query Language. It is used to create database structures, insert records, retrieve information, update data and control database access.",
          keyPoints: [
            "SQL is used with relational databases.",
            "It supports data definition and manipulation.",
            "It provides query commands.",
            "SQL is widely used in MySQL and other database systems."
          ],
          practice: [
            "Define SQL.",
            "List the uses of SQL."
          ]
        },
        {
          heading: "DDL Commands",
          explanation:
            "DDL stands for Data Definition Language. It defines or changes database structures.",
          keyPoints: [
            "CREATE creates database objects.",
            "ALTER changes an existing structure.",
            "DROP removes a database object.",
            "TRUNCATE removes all rows from a table while retaining its structure."
          ],
          example:
            "CREATE TABLE Student (\n  id INT PRIMARY KEY,\n  name VARCHAR(50),\n  age INT\n);\n\nALTER TABLE Student ADD email VARCHAR(100);\n\nTRUNCATE TABLE Student;\n\nDROP TABLE Student;",
          practice: [
            "Create a Student table.",
            "Add a column using ALTER.",
            "Differentiate DROP and TRUNCATE."
          ]
        },
        {
          heading: "DML Commands",
          explanation:
            "DML stands for Data Manipulation Language. It is used to insert, modify and delete table records.",
          example:
            "INSERT INTO Student (id, name, age)\nVALUES (1, 'Ravi', 20);\n\nUPDATE Student\nSET age = 21\nWHERE id = 1;\n\nDELETE FROM Student\nWHERE id = 1;",
          keyPoints: [
            "INSERT adds records.",
            "UPDATE modifies records.",
            "DELETE removes selected records.",
            "WHERE identifies records to modify or delete."
          ],
          practice: [
            "Insert three student records.",
            "Update a student's age.",
            "Delete a record using its ID."
          ]
        },
        {
          heading: "DQL and SELECT",
          explanation:
            "SELECT is used to retrieve data from database tables. It can select specific columns or all columns and can filter, sort and group results.",
          example:
            "SELECT * FROM Student;\n\nSELECT name, age\nFROM Student\nWHERE age >= 18\nORDER BY name ASC;",
          output:
            "The first query displays all student records. The second displays the names and ages of students aged 18 or above, sorted by name.",
          keyPoints: [
            "SELECT chooses columns.",
            "FROM specifies the table.",
            "WHERE filters rows.",
            "ORDER BY sorts results.",
            "DISTINCT removes duplicate result rows."
          ],
          practice: [
            "Display all students.",
            "Display only student names.",
            "Sort student records by age."
          ]
        },
        {
          heading: "Aggregate Functions",
          explanation:
            "Aggregate functions calculate a single result from a group of rows. They are commonly used for totals, averages and record counts.",
          keyPoints: [
            "COUNT() counts rows or non-NULL values.",
            "SUM() calculates a total.",
            "AVG() calculates an average.",
            "MIN() returns the smallest value.",
            "MAX() returns the largest value."
          ],
          example:
            "SELECT COUNT(*) FROM Student;\nSELECT AVG(age) FROM Student;\nSELECT MIN(age), MAX(age) FROM Student;",
          practice: [
            "Find the total number of students.",
            "Calculate the average age.",
            "Find the minimum and maximum marks."
          ]
        },
        {
          heading: "GROUP BY and HAVING",
          explanation:
            "GROUP BY groups rows with the same values. HAVING filters groups after aggregation, whereas WHERE filters rows before grouping.",
          example:
            "SELECT department, COUNT(*) AS total\nFROM Student\nGROUP BY department\nHAVING COUNT(*) > 2;",
          keyPoints: [
            "GROUP BY creates groups.",
            "HAVING filters grouped results.",
            "WHERE filters individual rows.",
            "Aggregate functions are commonly used with GROUP BY."
          ],
          practice: [
            "Count students in each department.",
            "Display departments having more than two students."
          ]
        },
        {
          heading: "DCL and TCL Commands",
          explanation:
            "DCL commands control database permissions. TCL commands manage transactions and their completion.",
          keyPoints: [
            "GRANT gives permissions.",
            "REVOKE removes permissions.",
            "COMMIT saves a transaction.",
            "ROLLBACK undoes uncommitted changes.",
            "SAVEPOINT creates a point to which a transaction can roll back."
          ],
          example:
            "START TRANSACTION;\n\nUPDATE Student\nSET age = 22\nWHERE id = 1;\n\nSAVEPOINT update_done;\n\nCOMMIT;",
          practice: [
            "Explain GRANT and REVOKE.",
            "Explain COMMIT and ROLLBACK.",
            "Demonstrate a transaction using SAVEPOINT."
          ]
        },
        {
          heading: "Constraints in SQL",
          explanation:
            "Constraints are rules applied to table columns to maintain data accuracy and consistency.",
          example:
            "CREATE TABLE Student (\n  id INT PRIMARY KEY,\n  name VARCHAR(50) NOT NULL,\n  email VARCHAR(100) UNIQUE,\n  age INT CHECK (age >= 16),\n  dept_id INT,\n  FOREIGN KEY (dept_id) REFERENCES Department(dept_id)\n);",
          keyPoints: [
            "PRIMARY KEY identifies rows.",
            "FOREIGN KEY creates references.",
            "NOT NULL requires a value.",
            "UNIQUE prevents duplicates.",
            "CHECK validates a condition.",
            "DEFAULT provides a default value."
          ],
          practice: [
            "Create a table using five constraints."
          ]
        }
      ]
    },

    {
      title: "7. Joins, Subqueries and Views",
      topics: [
        {
          heading: "Introduction to Joins",
          explanation:
            "A join combines records from two or more tables using related columns. Joins are useful when database information is divided across multiple related tables.",
          example:
            "SELECT Student.name, Department.dept_name\nFROM Student\nINNER JOIN Department\nON Student.dept_id = Department.dept_id;",
          keyPoints: [
            "Joins combine related data.",
            "Join conditions commonly use primary and foreign keys.",
            "Different joins return different sets of rows."
          ],
          practice: [
            "Explain why joins are needed."
          ]
        },
        {
          heading: "INNER JOIN",
          explanation:
            "INNER JOIN returns rows that have matching values in both tables according to the join condition.",
          example:
            "SELECT s.name, d.dept_name\nFROM Student s\nINNER JOIN Department d\nON s.dept_id = d.dept_id;",
          output:
            "Only students having a matching department are displayed.",
          practice: [
            "Write an INNER JOIN between Student and Department."
          ]
        },
        {
          heading: "LEFT and RIGHT JOIN",
          explanation:
            "LEFT JOIN returns all rows from the left table and matching rows from the right table. RIGHT JOIN returns all rows from the right table and matching rows from the left table. Unmatched columns from the other side contain NULL.",
          example:
            "SELECT s.name, d.dept_name\nFROM Student s\nLEFT JOIN Department d\nON s.dept_id = d.dept_id;\n\nSELECT s.name, d.dept_name\nFROM Student s\nRIGHT JOIN Department d\nON s.dept_id = d.dept_id;",
          practice: [
            "Differentiate LEFT JOIN and RIGHT JOIN."
          ]
        },
        {
          heading: "FULL OUTER JOIN and CROSS JOIN",
          explanation:
            "FULL OUTER JOIN returns matched rows and unmatched rows from both sides. CROSS JOIN returns every possible combination of rows. MySQL versions commonly require a LEFT JOIN and RIGHT JOIN combined with UNION to simulate a full outer join.",
          example:
            "SELECT s.name, d.dept_name\nFROM Student s\nCROSS JOIN Department d;",
          keyPoints: [
            "FULL OUTER JOIN preserves unmatched rows from both tables.",
            "CROSS JOIN produces a Cartesian product.",
            "MySQL does not provide a direct FULL OUTER JOIN keyword."
          ],
          practice: [
            "Explain FULL OUTER JOIN.",
            "Write a CROSS JOIN query."
          ]
        },
        {
          heading: "Subqueries",
          explanation:
            "A subquery is a query placed inside another SQL query. It can be used in SELECT, FROM, WHERE and other permitted SQL clauses.",
          example:
            "SELECT name, marks\nFROM Student\nWHERE marks > (\n  SELECT AVG(marks)\n  FROM Student\n);",
          output:
            "Displays students whose marks are above the average marks.",
          keyPoints: [
            "A subquery is an inner query.",
            "The outer query uses its result.",
            "IN checks membership in a list of values.",
            "EXISTS checks whether a subquery returns rows."
          ],
          practice: [
            "Find students scoring above average.",
            "Use IN with a subquery."
          ]
        },
        {
          heading: "Views",
          explanation:
            "A view is a named query that presents data from one or more tables. It can simplify queries and limit which columns or rows users see.",
          example:
            "CREATE VIEW Student_View AS\nSELECT id, name\nFROM Student;\n\nSELECT * FROM Student_View;",
          keyPoints: [
            "A view is based on a query.",
            "It provides a customized data presentation.",
            "Views can simplify complex queries.",
            "Permissions can be granted on views."
          ],
          practice: [
            "Create a view for student names.",
            "Explain advantages of views."
          ]
        },
        {
          heading: "Self Join",
          explanation:
            "A self join joins a table with itself. It is useful for relationships where one record refers to another record in the same table, such as employees and their managers.",
          example:
            "SELECT e.name AS Employee,\n       m.name AS Manager\nFROM Employee e\nLEFT JOIN Employee m\nON e.manager_id = m.id;",
          practice: [
            "Explain self join.",
            "Write a self join query for employees and managers."
          ]
        }
      ]
    },

    {
      title: "8. Functional Dependencies and Normalization",
      topics: [
        {
          heading: "Functional Dependency",
          explanation:
            "A functional dependency describes a relationship between attributes. If attribute X uniquely determines attribute Y, it is written as X → Y.",
          keyPoints: [
            "X is called the determinant.",
            "Y is functionally dependent on X.",
            "Functional dependencies help identify keys.",
            "They are used during normalization."
          ],
          example:
            "Student_ID → Student_Name\nStudent_ID → Department",
          practice: [
            "Define functional dependency.",
            "Give an example of X determining Y."
          ]
        },
        {
          heading: "Database Normalization",
          explanation:
            "Normalization is the process of organizing database tables to reduce unnecessary data duplication and prevent insertion, update and deletion anomalies.",
          keyPoints: [
            "Reduces redundancy.",
            "Improves data consistency.",
            "Organizes related information.",
            "Uses normal forms such as 1NF, 2NF, 3NF and BCNF."
          ],
          practice: [
            "Define normalization.",
            "Explain the advantages of normalization."
          ]
        },
        {
          heading: "First Normal Form (1NF)",
          explanation:
            "A relation is in First Normal Form when each attribute contains a single atomic value and there are no repeating groups or multivalued cells.",
          example:
            "Not in 1NF:\nStudent_ID | Phone\n1          | 123, 456\n\nIn 1NF:\nStudent_ID | Phone\n1          | 123\n1          | 456",
          keyPoints: [
            "Each cell contains one atomic value.",
            "No repeating groups.",
            "Rows should be identifiable."
          ],
          practice: [
            "Convert a table with multiple phone numbers into 1NF."
          ]
        },
        {
          heading: "Second Normal Form (2NF)",
          explanation:
            "A relation is in 2NF if it is in 1NF and every non-prime attribute is fully functionally dependent on every candidate key. It removes partial dependencies on parts of a composite candidate key.",
          example:
            "ENROLLMENT(Student_ID, Course_ID, Student_Name, Course_Name)\n\nIf the key is (Student_ID, Course_ID):\nStudent_ID -> Student_Name\nCourse_ID -> Course_Name\n\nSeparate Student, Course and Enrollment tables to remove partial dependencies.",
          keyPoints: [
            "Must first satisfy 1NF.",
            "Removes partial dependency.",
            "Relevant when candidate keys are composite."
          ],
          practice: [
            "Define 2NF.",
            "Explain partial dependency with an example."
          ]
        },
        {
          heading: "Third Normal Form (3NF)",
          explanation:
            "A relation is in 3NF if it is in 2NF and has no problematic transitive dependency of non-prime attributes on candidate keys. More formally, for every non-trivial functional dependency X → A, X must be a super key or A must be a prime attribute.",
          example:
            "STUDENT(Student_ID, Dept_ID, Dept_Name)\n\nStudent_ID -> Dept_ID\nDept_ID -> Dept_Name\n\nSeparate department information into a DEPARTMENT table to remove the transitive dependency.",
          keyPoints: [
            "Must satisfy 2NF.",
            "Removes certain transitive dependencies.",
            "Improves data organization."
          ],
          practice: [
            "Define 3NF.",
            "Explain transitive dependency."
          ]
        },
        {
          heading: "BCNF",
          explanation:
            "Boyce-Codd Normal Form is a stronger form of 3NF. A relation is in BCNF when every determinant of a non-trivial functional dependency is a super key.",
          keyPoints: [
            "BCNF is stronger than 3NF.",
            "Every determinant must be a super key.",
            "It handles certain anomalies that may remain in 3NF."
          ],
          practice: [
            "Define BCNF.",
            "Differentiate 3NF and BCNF."
          ]
        },
        {
          heading: "Insertion, Update and Deletion Anomalies",
          explanation:
            "Anomalies are problems caused by poorly organized database tables. Insertion anomalies make adding information difficult, update anomalies cause inconsistent repeated values and deletion anomalies may remove useful information unintentionally.",
          keyPoints: [
            "Insertion anomaly: difficulty inserting information.",
            "Update anomaly: repeated data must be updated consistently.",
            "Deletion anomaly: removing one record may remove other useful information."
          ],
          practice: [
            "Explain three database anomalies with examples."
          ]
        }
      ]
    },

    {
      title: "9. Transactions and Concurrency Control",
      topics: [
        {
          heading: "Database Transaction",
          explanation:
            "A transaction is a logical unit of database work. It may contain one or more SQL operations and should be completed according to transaction rules.",
          example:
            "START TRANSACTION;\nUPDATE Account SET balance = balance - 500 WHERE id = 1;\nUPDATE Account SET balance = balance + 500 WHERE id = 2;\nCOMMIT;",
          keyPoints: [
            "A transaction groups related operations.",
            "COMMIT makes changes permanent.",
            "ROLLBACK cancels uncommitted changes.",
            "Transactions are important in banking and other critical systems."
          ],
          practice: [
            "Define transaction.",
            "Explain a bank transfer as a transaction."
          ]
        },
        {
          heading: "ACID Properties",
          explanation:
            "ACID describes four important transaction properties: Atomicity, Consistency, Isolation and Durability. These properties help maintain reliable database operations.",
          keyPoints: [
            "Atomicity: all operations succeed or the transaction is rolled back.",
            "Consistency: a transaction preserves database rules.",
            "Isolation: concurrent transactions are controlled to avoid unwanted interference.",
            "Durability: committed changes survive failures according to the database's durability guarantees."
          ],
          practice: [
            "Explain all four ACID properties.",
            "Give a real-world example of atomicity."
          ]
        },
        {
          heading: "Transaction States",
          explanation:
            "A transaction passes through different states during execution. Common states include active, partially committed, committed, failed and aborted.",
          keyPoints: [
            "Active: transaction is executing.",
            "Partially committed: final statement has executed but commit is not yet fully confirmed.",
            "Committed: transaction completed successfully.",
            "Failed: transaction cannot continue.",
            "Aborted: transaction effects have been rolled back."
          ],
          practice: [
            "Draw and explain transaction states."
          ]
        },
        {
          heading: "Concurrency Control",
          explanation:
            "Concurrency control manages simultaneous transactions so that database consistency is maintained. It prevents unwanted interference between operations.",
          keyPoints: [
            "Multiple users may access the database simultaneously.",
            "Concurrency control coordinates transactions.",
            "Locks are one common control technique.",
            "Isolation levels influence concurrent behavior."
          ],
          practice: [
            "Define concurrency control.",
            "Explain the need for concurrency control."
          ]
        },
        {
          heading: "Locks and Locking",
          explanation:
            "Locks control access to database items during transactions. Shared locks commonly permit reading, while exclusive locks provide write access and restrict conflicting operations.",
          keyPoints: [
            "Shared lock supports compatible reads.",
            "Exclusive lock controls writes.",
            "Locks help prevent conflicting updates.",
            "Poor lock management can lead to deadlocks."
          ],
          practice: [
            "Differentiate shared and exclusive locks.",
            "Explain locking in DBMS."
          ]
        },
        {
          heading: "Deadlock",
          explanation:
            "A deadlock occurs when transactions wait for resources held by one another and none can proceed. DBMS techniques can detect, prevent or resolve deadlocks.",
          keyPoints: [
            "Transactions may wait for one another.",
            "A circular wait can cause deadlock.",
            "Detection and recovery are common approaches.",
            "Timeouts can also be used."
          ],
          practice: [
            "Define deadlock.",
            "Explain deadlock handling methods."
          ]
        },
        {
          heading: "Serializability",
          explanation:
            "Serializability is a correctness concept for concurrent transaction schedules. A schedule is serializable if its result is equivalent to some serial execution of the same transactions.",
          keyPoints: [
            "Serial execution runs one transaction after another.",
            "Concurrent schedules interleave operations.",
            "Conflict serializability can be checked using precedence graphs.",
            "A schedule with an acyclic precedence graph is conflict-serializable."
          ],
          practice: [
            "Define serializability.",
            "Explain conflict serializability."
          ]
        }
      ]
    },

    {
      title: "10. Indexing, Backup and Recovery",
      topics: [
        {
          heading: "Database Indexing",
          explanation:
            "An index is a data structure that helps the DBMS find records faster. It can reduce the amount of data that needs to be scanned, although indexes require additional storage and maintenance.",
          keyPoints: [
            "Indexes improve certain search operations.",
            "Indexes use additional storage.",
            "Indexes may slow down some insert and update operations.",
            "Indexes should be designed based on query requirements."
          ],
          example:
            "CREATE INDEX idx_student_name\nON Student(name);\n\nSELECT * FROM Student\nWHERE name = 'Ravi';",
          practice: [
            "Define indexing.",
            "Explain advantages and disadvantages of indexes."
          ]
        },
        {
          heading: "Types of Indexes",
          explanation:
            "Database systems support different index structures and classifications. Common concepts include primary, secondary, clustered, non-clustered and composite indexes, though exact behavior differs between database products.",
          keyPoints: [
            "Primary index is associated with a primary search key in relevant index designs.",
            "Secondary index supports additional search attributes.",
            "Clustered organization determines how records are physically or logically organized.",
            "Composite index contains multiple columns.",
            "B-tree and B+ tree structures are widely used."
          ],
          practice: [
            "Explain different types of indexes.",
            "Differentiate single-column and composite indexes."
          ]
        },
        {
          heading: "B-Tree and B+ Tree",
          explanation:
            "B-tree and B+ tree are balanced tree data structures used for efficient searching. B+ trees store data entries or record references at leaf level and link leaf nodes for efficient range searches.",
          keyPoints: [
            "Both are balanced tree structures.",
            "They support efficient search and insertion.",
            "B+ tree leaf nodes support ordered range access.",
            "They are useful for database indexing."
          ],
          practice: [
            "Explain B-tree and B+ tree.",
            "Differentiate B-tree and B+ tree."
          ]
        },
        {
          heading: "Database Backup",
          explanation:
            "Backup means creating a copy of database information so it can be restored if data is lost or damaged. Backup planning should consider recovery requirements and regular testing.",
          keyPoints: [
            "Full backup copies the complete selected database.",
            "Incremental backup copies changes since a previous backup.",
            "Differential backup copies changes since a full backup.",
            "Backup copies should be protected and tested."
          ],
          practice: [
            "Define database backup.",
            "Differentiate full, incremental and differential backups."
          ]
        },
        {
          heading: "Database Recovery",
          explanation:
            "Database recovery restores a database to a consistent state after a failure. Recovery mechanisms may use transaction logs, checkpoints and backups.",
          keyPoints: [
            "Recovery restores consistent database state.",
            "Logs record transaction information.",
            "Checkpoints help recovery processing.",
            "Backups help restore lost information.",
            "Recovery procedures should be tested."
          ],
          practice: [
            "Explain database recovery.",
            "Describe the role of transaction logs."
          ]
        },
        {
          heading: "Database Security",
          explanation:
            "Database security protects stored information from unauthorized access, changes and loss. It uses authentication, authorization, encryption, auditing and secure backup practices.",
          keyPoints: [
            "Authentication verifies identity.",
            "Authorization controls permissions.",
            "Encryption protects sensitive data.",
            "Auditing records important activity.",
            "Regular backups support availability."
          ],
          example:
            "CREATE USER 'student_user'@'localhost'\nIDENTIFIED BY 'ExamplePassword';\n\nGRANT SELECT ON college_db.Student\nTO 'student_user'@'localhost';",
          practice: [
            "Explain database security.",
            "Differentiate authentication and authorization."
          ]
        }
      ]
    }
  ],

  importantQuestions: [
    {
      question: "Define DBMS and explain its advantages.",
      answer:
        "DBMS stands for Database Management System. It is software used to create, store, retrieve and manage databases. Its advantages include reduced redundancy, improved consistency, security, data sharing, backup and recovery."
    },
    {
      question: "Differentiate file system and DBMS.",
      answer:
        "A file system stores data in separate files and may have duplication and inconsistency problems. DBMS provides structured storage, query processing, access control, relationships and transaction management."
    },
    {
      question: "Explain the three-schema architecture.",
      answer:
        "The three-schema architecture consists of external, conceptual and internal levels. External level describes user views, conceptual level describes the overall logical database and internal level describes physical storage."
    },
    {
      question: "What is data independence?",
      answer:
        "Data independence is the ability to change a schema level without requiring changes at higher levels. It includes physical and logical data independence."
    },
    {
      question: "Explain the ER model.",
      answer:
        "The Entity Relationship model represents database entities, attributes and relationships. It is used to design a database before creating relational tables."
    },
    {
      question: "Explain different types of attributes.",
      answer:
        "Attributes can be simple, composite, single-valued, multivalued, derived or key attributes. They describe the properties of entities."
    },
    {
      question: "Explain different types of keys.",
      answer:
        "Common keys include super key, candidate key, primary key, alternate key and foreign key. They identify records and establish relationships between tables."
    },
    {
      question: "What is relational algebra?",
      answer:
        "Relational algebra is a procedural query language that performs operations on relations. Its operations include selection, projection, union, difference, Cartesian product, rename and join."
    },
    {
      question: "Explain DDL, DML, DCL and TCL.",
      answer:
        "DDL defines database structures using commands such as CREATE and ALTER. DML modifies data using INSERT, UPDATE and DELETE. DCL controls permissions using GRANT and REVOKE. TCL manages transactions using COMMIT and ROLLBACK."
    },
    {
      question: "Differentiate DELETE, DROP and TRUNCATE.",
      answer:
        "DELETE removes selected rows or all rows from a table. TRUNCATE removes all rows while retaining the table structure. DROP removes the table structure itself. Transaction and rollback behavior depends on the database system."
    },
    {
      question: "Explain different SQL joins.",
      answer:
        "INNER JOIN returns matching rows. LEFT JOIN returns all left-side rows and matching right-side rows. RIGHT JOIN returns all right-side rows and matching left-side rows. FULL OUTER JOIN returns matched and unmatched rows from both sides."
    },
    {
      question: "What is normalization? Explain 1NF, 2NF and 3NF.",
      answer:
        "Normalization organizes database tables to reduce redundancy and anomalies. 1NF requires atomic values. 2NF requires 1NF and no partial dependency of non-prime attributes on candidate keys. 3NF requires 2NF and removes certain transitive dependencies."
    },
    {
      question: "What is BCNF?",
      answer:
        "Boyce-Codd Normal Form is a stronger form of 3NF. Every determinant of a non-trivial functional dependency must be a super key."
    },
    {
      question: "Explain ACID properties.",
      answer:
        "Atomicity means all operations succeed or are rolled back. Consistency maintains database rules. Isolation controls interference between concurrent transactions. Durability ensures committed changes survive failures according to database guarantees."
    },
    {
      question: "Explain indexing and database recovery.",
      answer:
        "Indexing uses data structures to improve data retrieval. Recovery restores the database to a consistent state after failures using backups, transaction logs and checkpoints."
    }
  ]
};
