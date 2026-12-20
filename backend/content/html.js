
module.exports = {
  subject: "HTML",
  description:
    "Complete HTML study material covering web page structure, text formatting, links, images, lists, tables, forms, semantic elements and HTML5.",

  syllabus: [
    "Introduction to HTML",
    "HTML Document Structure",
    "Text Formatting and Headings",
    "Links and Images",
    "Lists and Tables",
    "HTML Forms",
    "Semantic HTML",
    "Multimedia Elements",
    "HTML5 Features",
    "HTML Best Practices"
  ],

  chapters: [
    {
      title: "1. Introduction to HTML",
      topics: [
        {
          heading: "What is HTML?",
          explanation:
            "HTML stands for HyperText Markup Language. It is the standard markup language used to create the structure of web pages. HTML uses elements represented by tags to organize headings, paragraphs, images, links and other content.",
          keyPoints: [
            "HTML stands for HyperText Markup Language.",
            "HTML is a markup language, not a programming language.",
            "HTML describes the structure of web pages.",
            "HTML works with CSS and JavaScript.",
            "HTML files commonly use the .html extension."
          ],
          syntax: "<tagname>Content</tagname>",
          example:
            "<h1>Welcome to HTML</h1>\n<p>This is my first web page.</p>",
          output:
            "A large heading: Welcome to HTML\nA paragraph: This is my first web page.",
          practice: [
            "Define HTML.",
            "Explain the uses of HTML.",
            "Differentiate HTML and CSS."
          ]
        },
        {
          heading: "HTML Elements and Tags",
          explanation:
            "An HTML element usually consists of an opening tag, content and a closing tag. Some elements, such as br and img, are void elements and do not have closing tags.",
          syntax: "<p>This is a paragraph.</p>",
          example:
            "<h2>My College</h2>\n<p>I am learning web technology.</p>\n<br>\n<hr>",
          keyPoints: [
            "Tags are written inside angle brackets.",
            "Most elements have opening and closing tags.",
            "HTML elements can be nested.",
            "Void elements do not contain child content."
          ],
          practice: [
            "Write examples of five HTML elements.",
            "Explain opening and closing tags."
          ]
        },
        {
          heading: "HTML Attributes",
          explanation:
            "Attributes provide additional information about HTML elements. They are normally written in the opening tag as name-value pairs.",
          syntax: '<tag attribute="value">Content</tag>',
          example:
            '<p title="Information">Move the pointer over this text.</p>',
          keyPoints: [
            "Attributes are written inside the opening tag.",
            "Attributes commonly have a name and value.",
            "The id attribute identifies an element.",
            "The class attribute groups elements for styling."
          ],
          practice: [
            "Explain the id and class attributes.",
            "Write an example using the title attribute."
          ]
        }
      ]
    },

    {
      title: "2. HTML Document Structure",
      topics: [
        {
          heading: "Basic HTML Document",
          explanation:
            "Every standard HTML document has a basic structure. The DOCTYPE declaration identifies HTML5. The html element contains the document, head stores metadata and body contains visible page content.",
          syntax:
            "<!DOCTYPE html>\n<html>\n<head>\n  <title>Page Title</title>\n</head>\n<body>\n  Page content\n</body>\n</html>",
          example:
            "<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>Welcome to my website.</p>\n</body>\n</html>",
          output:
            "Browser tab title: My First Page\nPage heading: Hello World\nParagraph: Welcome to my website.",
          keyPoints: [
            "DOCTYPE declares the document type.",
            "html is the root element.",
            "head contains metadata and resource references.",
            "title defines the browser tab title.",
            "body contains visible content."
          ],
          practice: [
            "Create a basic HTML document.",
            "Explain the purpose of head and body."
          ]
        },
        {
          heading: "Headings and Paragraphs",
          explanation:
            "HTML provides six heading levels from h1 to h6. The h1 element represents the most important heading and h6 the least important. The p element defines a paragraph.",
          syntax:
            "<h1>Main Heading</h1>\n<h2>Subheading</h2>\n<p>Paragraph text</p>",
          example:
            "<h1>Web Technology</h1>\n<h2>HTML Introduction</h2>\n<p>HTML creates web page structure.</p>",
          keyPoints: [
            "HTML supports six heading levels.",
            "h1 is the highest-level heading.",
            "p defines a paragraph.",
            "Headings should represent content hierarchy."
          ],
          practice: [
            "Create a page using all six headings.",
            "Write three paragraphs about your college."
          ]
        },
        {
          heading: "Line Breaks and Horizontal Rules",
          explanation:
            "The br element creates a line break. The hr element represents a thematic break, commonly displayed as a horizontal line.",
          example:
            "<p>First line<br>Second line</p>\n<hr>\n<p>Another paragraph</p>",
          keyPoints: [
            "br creates a line break.",
            "hr represents a thematic break.",
            "Both are void elements."
          ],
          practice: [
            "Demonstrate br and hr in an HTML page."
          ]
        }
      ]
    },

    {
      title: "3. Text Formatting and Comments",
      topics: [
        {
          heading: "Text Formatting Tags",
          explanation:
            "HTML provides elements to express text importance, emphasis and presentation. Strong indicates importance, em indicates emphasis, and mark highlights text.",
          keyPoints: [
            "b: stylistically bold text",
            "strong: important content",
            "i: alternate voice or mood",
            "em: emphasized content",
            "u: underlined annotation",
            "mark: highlighted text",
            "small: side comments or smaller text",
            "del: deleted text",
            "ins: inserted text",
            "sub: subscript",
            "sup: superscript"
          ],
          example:
            "<b>Bold Text</b>\n<strong>Important Text</strong>\n<em>Emphasized Text</em>\n<mark>Highlighted Text</mark>\nH<sub>2</sub>O\nx<sup>2</sup>",
          output:
            "Bold Text\nImportant Text\nEmphasized Text\nHighlighted Text\nH₂O\nx²",
          practice: [
            "Demonstrate five text formatting elements.",
            "Display a chemical formula using subscript.",
            "Display a mathematical expression using superscript."
          ]
        },
        {
          heading: "HTML Comments",
          explanation:
            "Comments are notes written inside HTML source code. They are not displayed as normal page content in the browser.",
          syntax: "<!-- This is a comment -->",
          example:
            "<!-- Main heading -->\n<h1>My Website</h1>",
          keyPoints: [
            "Comments improve code readability.",
            "Comments are ignored by normal browser rendering.",
            "Comments can describe sections of code."
          ],
          practice: [
            "Add comments to a basic HTML page."
          ]
        }
      ]
    },

    {
      title: "4. Links and Images",
      topics: [
        {
          heading: "Hyperlinks",
          explanation:
            "The anchor element creates a hyperlink. The href attribute specifies the destination. Links can connect pages, websites, files or sections of a page.",
          syntax: '<a href="URL">Link Text</a>',
          example:
            '<a href="about.html">About Us</a>\n<a href="https://example.com" target="_blank" rel="noopener">Visit Example</a>',
          keyPoints: [
            "a creates a hyperlink.",
            "href specifies the destination.",
            "target controls where the destination opens.",
            "Use rel='noopener' with target='_blank'."
          ],
          practice: [
            "Create links between two HTML pages.",
            "Create a link that opens another website."
          ]
        },
        {
          heading: "Images",
          explanation:
            "The img element displays an image on a web page. The src attribute identifies the image file and alt provides alternative text for accessibility.",
          syntax: '<img src="photo.jpg" alt="Description">',
          example:
            '<img src="college.jpg" alt="College building" width="300">',
          keyPoints: [
            "img is a void element.",
            "src specifies the image path.",
            "alt provides alternative text.",
            "Width and height can control display dimensions."
          ],
          practice: [
            "Insert an image into a web page.",
            "Display two images with appropriate alt text."
          ]
        },
        {
          heading: "Email and Telephone Links",
          explanation:
            "Anchor elements can use special URL schemes to create links that open an email application or telephone application.",
          example:
            '<a href="mailto:info@example.com">Send Email</a>\n<a href="tel:+911234567890">Call Us</a>',
          keyPoints: [
            "mailto: creates an email link.",
            "tel: creates a telephone link."
          ],
          practice: [
            "Create an email link and a telephone link."
          ]
        }
      ]
    },

    {
      title: "5. Lists and Tables",
      topics: [
        {
          heading: "Ordered Lists",
          explanation:
            "An ordered list displays items in a numbered or lettered sequence. The ol element creates the list and li defines each item.",
          syntax:
            "<ol>\n  <li>First</li>\n  <li>Second</li>\n</ol>",
          example:
            "<ol>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ol>",
          output:
            "1. HTML\n2. CSS\n3. JavaScript",
          practice: [
            "Create a numbered list of five subjects.",
            "Create an ordered list using a different numbering type."
          ]
        },
        {
          heading: "Unordered Lists",
          explanation:
            "An unordered list displays items using bullet markers. The ul element creates the list and li defines each list item.",
          syntax:
            "<ul>\n  <li>Item One</li>\n  <li>Item Two</li>\n</ul>",
          example:
            "<ul>\n  <li>Apple</li>\n  <li>Mango</li>\n  <li>Orange</li>\n</ul>",
          output:
            "• Apple\n• Mango\n• Orange",
          practice: [
            "Create a list of programming languages."
          ]
        },
        {
          heading: "Description Lists",
          explanation:
            "A description list represents terms and their descriptions. It uses dl for the list, dt for the term and dd for its description.",
          example:
            "<dl>\n  <dt>HTML</dt>\n  <dd>Structures web pages.</dd>\n  <dt>CSS</dt>\n  <dd>Styles web pages.</dd>\n</dl>",
          keyPoints: [
            "dl defines the description list.",
            "dt defines a term.",
            "dd provides its description."
          ],
          practice: [
            "Create a description list for five web technologies."
          ]
        },
        {
          heading: "HTML Tables",
          explanation:
            "Tables display information in rows and columns. The table element creates the table, tr defines rows, th defines header cells and td defines data cells.",
          syntax:
            "<table>\n  <tr><th>Name</th><th>Marks</th></tr>\n  <tr><td>Ravi</td><td>85</td></tr>\n</table>",
          example:
            "<table border='1'>\n  <tr>\n    <th>Name</th>\n    <th>Marks</th>\n  </tr>\n  <tr>\n    <td>Ravi</td>\n    <td>85</td>\n  </tr>\n  <tr>\n    <td>Anu</td>\n    <td>90</td>\n  </tr>\n</table>",
          output:
            "Name | Marks\nRavi | 85\nAnu | 90",
          keyPoints: [
            "table creates a table.",
            "tr creates a row.",
            "th creates a header cell.",
            "td creates a data cell.",
            "caption provides a table title.",
            "Use CSS for modern table styling."
          ],
          practice: [
            "Create a student marks table.",
            "Create a timetable using HTML tables.",
            "Demonstrate rowspan and colspan."
          ]
        }
      ]
    },

    {
      title: "6. HTML Forms",
      topics: [
        {
          heading: "Introduction to Forms",
          explanation:
            "HTML forms collect information from users. A form can contain text fields, password fields, radio buttons, checkboxes, dropdowns and submit buttons.",
          syntax:
            '<form action="/submit" method="post">\n  Form controls\n  <button type="submit">Submit</button>\n</form>',
          example:
            '<form>\n  <label for="name">Name:</label>\n  <input type="text" id="name" name="name">\n  <button type="submit">Submit</button>\n</form>',
          keyPoints: [
            "form defines a form.",
            "action specifies where form data is sent.",
            "method specifies the HTTP method.",
            "GET commonly sends data in the URL.",
            "POST sends data in the request body."
          ],
          practice: [
            "Create a student registration form.",
            "Create a feedback form."
          ]
        },
        {
          heading: "Input Types",
          explanation:
            "The input element accepts user data. Its type attribute controls the kind of input field displayed.",
          keyPoints: [
            "text: ordinary text",
            "password: password entry",
            "email: email input",
            "number: numeric input",
            "date: date selection",
            "radio: single selection from a group",
            "checkbox: independent selections",
            "file: file selection",
            "submit: form submission control"
          ],
          example:
            '<form>\n  <input type="text" name="username" placeholder="Enter name">\n  <input type="email" name="email" placeholder="Enter email">\n  <input type="password" name="password">\n  <input type="date" name="dob">\n  <input type="submit" value="Register">\n</form>',
          practice: [
            "Create a form with text, email and password inputs.",
            "Demonstrate radio buttons and checkboxes."
          ]
        },
        {
          heading: "Labels, Select and Textarea",
          explanation:
            "A label identifies a form control. The select element creates a dropdown list. The textarea element accepts multi-line text.",
          example:
            '<label for="branch">Branch:</label>\n<select id="branch" name="branch">\n  <option>CSE</option>\n  <option>ECE</option>\n</select>\n<textarea name="message" rows="4" cols="30"></textarea>',
          keyPoints: [
            "Labels improve accessibility.",
            "select creates a dropdown.",
            "option defines a dropdown item.",
            "textarea accepts multi-line input."
          ],
          practice: [
            "Create a dropdown for semester selection.",
            "Create a feedback textarea."
          ]
        },
        {
          heading: "Form Validation",
          explanation:
            "HTML provides built-in validation attributes that help check user input before form submission. Server-side validation is still necessary because browser validation can be bypassed.",
          keyPoints: [
            "required makes a field compulsory.",
            "minlength and maxlength control text length.",
            "min and max limit numeric or date values.",
            "pattern checks a value against a regular expression.",
            "type='email' checks basic email formatting."
          ],
          example:
            '<form>\n  <input type="text" required minlength="3">\n  <input type="email" required>\n  <input type="number" min="1" max="100">\n  <button type="submit">Submit</button>\n</form>',
          practice: [
            "Create a registration form with required fields.",
            "Use min and max for a marks field."
          ]
        }
      ]
    },

    {
      title: "7. Semantic HTML",
      topics: [
        {
          heading: "What is Semantic HTML?",
          explanation:
            "Semantic HTML uses elements that describe the meaning and purpose of content. Semantic elements make web pages easier to understand, maintain and navigate.",
          keyPoints: [
            "Semantic elements describe content meaning.",
            "They improve document structure.",
            "They support accessibility.",
            "They help browsers and search engines understand page sections."
          ],
          practice: [
            "Define semantic HTML.",
            "Explain the benefits of semantic elements."
          ]
        },
        {
          heading: "Header, Nav and Main",
          explanation:
            "header represents introductory content. nav contains navigation links. main represents the primary content of the document.",
          example:
            "<header><h1>LearnShare</h1></header>\n<nav><a href='index.html'>Home</a></nav>\n<main><p>Welcome to learning.</p></main>",
          keyPoints: [
            "header represents introductory content.",
            "nav groups navigation links.",
            "main contains the main page content."
          ],
          practice: [
            "Create a page with header, nav and main."
          ]
        },
        {
          heading: "Section, Article and Footer",
          explanation:
            "section groups related content. article represents self-contained content. footer contains information about a page or section, such as copyright or contact details.",
          example:
            "<section>\n  <h2>Courses</h2>\n  <article>\n    <h3>HTML Basics</h3>\n    <p>Learn web page structure.</p>\n  </article>\n</section>\n<footer>Copyright 2026</footer>",
          practice: [
            "Create a webpage using section, article and footer."
          ]
        }
      ]
    },

    {
      title: "8. Multimedia Elements",
      topics: [
        {
          heading: "Audio Element",
          explanation:
            "The audio element embeds sound content in a web page. The controls attribute displays browser playback controls.",
          syntax:
            '<audio controls>\n  <source src="audio.mp3" type="audio/mpeg">\n</audio>',
          keyPoints: [
            "audio embeds sound.",
            "controls displays playback controls.",
            "source specifies a media file."
          ],
          practice: [
            "Add an audio file to a webpage."
          ]
        },
        {
          heading: "Video Element",
          explanation:
            "The video element embeds video content. Attributes such as controls, width, height and poster control its presentation.",
          syntax:
            '<video controls width="400">\n  <source src="video.mp4" type="video/mp4">\n</video>',
          keyPoints: [
            "video embeds video content.",
            "controls displays playback controls.",
            "poster specifies a preview image.",
            "Use suitable media formats."
          ],
          practice: [
            "Embed a local video file.",
            "Use the poster attribute."
          ]
        },
        {
          heading: "Embedding External Content",
          explanation:
            "The iframe element embeds another HTML page or supported external content within the current page. Only embed trusted sources and follow their security requirements.",
          syntax:
            '<iframe src="page.html" title="Embedded page"></iframe>',
          example:
            '<iframe src="about.html" title="About page" width="400" height="200"></iframe>',
          practice: [
            "Embed another local HTML page.",
            "Explain the purpose of iframe."
          ]
        }
      ]
    },

    {
      title: "9. HTML5 Features",
      topics: [
        {
          heading: "Introduction to HTML5",
          explanation:
            "HTML5 is the modern major revision of HTML. It introduced semantic elements, native multimedia support, improved form controls and APIs for modern web applications.",
          keyPoints: [
            "Semantic page elements.",
            "Native audio and video support.",
            "Improved form input types.",
            "Canvas for drawing graphics.",
            "Local storage and session storage APIs."
          ],
          practice: [
            "Explain important HTML5 features.",
            "Differentiate HTML and HTML5."
          ]
        },
        {
          heading: "Canvas Element",
          explanation:
            "The canvas element provides a drawing area that can be controlled using JavaScript. It is used for graphics, animations and simple games.",
          example:
            '<canvas id="myCanvas" width="200" height="100"></canvas>\n<script>\nconst canvas = document.getElementById("myCanvas");\nconst ctx = canvas.getContext("2d");\nctx.fillRect(20, 20, 100, 50);\n</script>',
          keyPoints: [
            "canvas creates a drawing area.",
            "JavaScript controls canvas drawing.",
            "getContext('2d') provides a 2D drawing context."
          ],
          practice: [
            "Draw a rectangle using canvas.",
            "Draw a circle using JavaScript."
          ]
        },
        {
          heading: "HTML5 Form Input Types",
          explanation:
            "HTML5 introduced useful input types that improve data entry and browser validation. Examples include email, date, number, range, color and url.",
          example:
            '<input type="email" required>\n<input type="date">\n<input type="range" min="0" max="100">\n<input type="color">',
          practice: [
            "Demonstrate four HTML5 input types."
          ]
        }
      ]
    },

    {
      title: "10. HTML Best Practices",
      topics: [
        {
          heading: "Accessibility",
          explanation:
            "Web accessibility helps people with different abilities use websites. Good HTML structure, labels, alternative text and meaningful headings improve accessibility.",
          keyPoints: [
            "Provide alt text for meaningful images.",
            "Connect labels with form controls.",
            "Use headings in a logical order.",
            "Use meaningful link text.",
            "Use semantic elements where appropriate."
          ],
          practice: [
            "Explain five HTML accessibility practices.",
            "Improve an inaccessible form using labels."
          ]
        },
        {
          heading: "SEO and Metadata",
          explanation:
            "Search engine optimization helps search engines understand page content. HTML metadata such as title, description and viewport settings supports page identification and presentation.",
          example:
            '<head>\n  <title>Learn HTML | LearnShare</title>\n  <meta name="description" content="Learn HTML basics.">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n</head>',
          keyPoints: [
            "Use a meaningful page title.",
            "Provide a useful description.",
            "Set the viewport for responsive layouts.",
            "Use meaningful headings."
          ],
          practice: [
            "Add title and description metadata to a page."
          ]
        },
        {
          heading: "Organizing HTML Projects",
          explanation:
            "A well-organized website keeps HTML, CSS, JavaScript and image files in suitable folders. Consistent indentation and meaningful names improve maintainability.",
          example:
            "website/\n  index.html\n  about.html\n  css/\n    style.css\n  js/\n    script.js\n  images/\n    logo.png",
          keyPoints: [
            "Use meaningful file names.",
            "Keep CSS and JavaScript organized.",
            "Use relative paths correctly.",
            "Indent nested elements consistently."
          ],
          practice: [
            "Create a folder structure for a three-page website."
          ]
        }
      ]
    }
  ],

  importantQuestions: [
    {
      question: "What is HTML? Explain its features.",
      answer:
        "HTML stands for HyperText Markup Language. It is used to structure web pages. Its features include simple syntax, hyperlinks, multimedia support, forms, semantic elements and compatibility with CSS and JavaScript."
    },
    {
      question: "Explain the basic structure of an HTML document.",
      answer:
        "An HTML document begins with DOCTYPE. The html element is the root. The head contains metadata and title information. The body contains visible page content."
    },
    {
      question: "What are HTML tags and elements?",
      answer:
        "Tags are markup instructions written inside angle brackets. An element usually includes an opening tag, content and a closing tag. For example, <p>Hello</p> is a paragraph element."
    },
    {
      question: "Explain HTML attributes with examples.",
      answer:
        "Attributes provide additional information about elements. Examples include href in anchor elements, src and alt in images, and id and class for identifying or grouping elements."
    },
    {
      question: "Explain different heading tags.",
      answer:
        "HTML provides six heading elements from h1 to h6. h1 represents the highest-level heading and h6 the lowest-level heading. They organize page content hierarchically."
    },
    {
      question: "Explain HTML text formatting tags.",
      answer:
        "Common formatting elements include b, strong, i, em, mark, small, del, ins, sub and sup. They provide visual formatting or communicate meaning and emphasis."
    },
    {
      question: "Differentiate ordered and unordered lists.",
      answer:
        "An ordered list uses ol and displays items in a sequence, usually with numbers. An unordered list uses ul and displays items with bullet markers. Both use li for list items."
    },
    {
      question: "Explain HTML tables.",
      answer:
        "HTML tables organize information into rows and columns. table creates the table, tr creates rows, th creates header cells and td creates data cells."
    },
    {
      question: "What is a hyperlink? Explain its attributes.",
      answer:
        "A hyperlink connects one page or resource to another using the anchor element. The href attribute specifies the destination. The target attribute controls where the link opens."
    },
    {
      question: "Explain the img element and its attributes.",
      answer:
        "The img element displays images. Its src attribute specifies the image path, alt provides alternative text, and width and height control the displayed dimensions."
    },
    {
      question: "What are HTML forms?",
      answer:
        "HTML forms collect user information. They use form, input, label, select, textarea and button elements. The action and method attributes control form submission."
    },
    {
      question: "Explain different HTML input types.",
      answer:
        "Common input types include text, password, email, number, date, radio, checkbox, file and submit. Each type supports a different kind of user input."
    },
    {
      question: "What is semantic HTML?",
      answer:
        "Semantic HTML uses elements that describe the meaning of content. Examples include header, nav, main, section, article and footer. It improves structure and accessibility."
    },
    {
      question: "Explain audio and video elements.",
      answer:
        "The audio element embeds sound, while the video element embeds video. Both can use source elements to specify media files and controls to display playback controls."
    },
    {
      question: "Explain important HTML5 features.",
      answer:
        "HTML5 introduced semantic elements, multimedia support, improved form input types, canvas graphics and browser APIs such as web storage."
    }
  ]
};
