
module.exports = {
  subject: "CSS",
  description:
    "Complete CSS study material covering styling fundamentals, selectors, colors, typography, box model, layouts, Flexbox, Grid, animations and responsive design.",

  syllabus: [
    "Introduction to CSS",
    "CSS Syntax and Selectors",
    "Colors and Backgrounds",
    "Text and Fonts",
    "CSS Box Model",
    "Margins, Padding and Borders",
    "Display and Positioning",
    "Flexbox and Grid",
    "Transitions and Animations",
    "Responsive Web Design"
  ],

  chapters: [
    {
      title: "1. Introduction to CSS",
      topics: [
        {
          heading: "What is CSS?",
          explanation:
            "CSS stands for Cascading Style Sheets. It is used to control the appearance and layout of HTML elements. CSS can change colors, fonts, spacing, borders and page layouts.",
          keyPoints: [
            "CSS stands for Cascading Style Sheets.",
            "CSS is used to style HTML documents.",
            "CSS separates content from presentation.",
            "CSS supports responsive web design.",
            "CSS works together with HTML and JavaScript."
          ],
          syntax: "selector {\n  property: value;\n}",
          example:
            "h1 {\n  color: blue;\n  font-size: 30px;\n}",
          output:
            "All h1 headings appear blue with a font size of 30 pixels.",
          practice: [
            "Define CSS and explain its uses.",
            "Write CSS to change a heading color.",
            "Explain the advantages of CSS."
          ]
        },
        {
          heading: "Types of CSS",
          explanation:
            "CSS can be applied using three methods: inline, internal and external CSS. Inline CSS is written inside an HTML element, internal CSS is written inside a style element, and external CSS is stored in a separate .css file.",
          keyPoints: [
            "Inline CSS uses the style attribute.",
            "Internal CSS uses the style element in the HTML head.",
            "External CSS uses a separate stylesheet.",
            "External CSS is useful for styling multiple pages consistently."
          ],
          example:
            "<!-- Inline CSS -->\n<h1 style='color:red'>Hello</h1>\n\n<!-- Internal CSS -->\n<style>\np { color: blue; }\n</style>\n\n<!-- External CSS -->\n<link rel='stylesheet' href='style.css'>",
          practice: [
            "Demonstrate all three types of CSS.",
            "Differentiate internal and external CSS."
          ]
        },
        {
          heading: "CSS Advantages",
          explanation:
            "CSS makes websites easier to maintain and improves the visual appearance of pages. A single external stylesheet can control the appearance of multiple HTML documents.",
          keyPoints: [
            "Improves website appearance.",
            "Reduces repeated styling code.",
            "Supports responsive layouts.",
            "Makes design changes easier.",
            "Can improve page loading efficiency through stylesheet reuse."
          ],
          practice: [
            "Explain five advantages of CSS."
          ]
        }
      ]
    },

    {
      title: "2. CSS Syntax and Selectors",
      topics: [
        {
          heading: "CSS Syntax",
          explanation:
            "A CSS rule consists of a selector and a declaration block. Each declaration contains a property and a value. Multiple declarations are separated by semicolons.",
          syntax:
            "selector {\n  property: value;\n  property: value;\n}",
          example:
            "p {\n  color: green;\n  font-size: 18px;\n  text-align: center;\n}",
          output:
            "Paragraph text appears green, centered and 18 pixels in size.",
          keyPoints: [
            "A selector identifies HTML elements.",
            "A property defines what to style.",
            "A value specifies the style setting.",
            "Declarations are enclosed in curly braces."
          ],
          practice: [
            "Write a CSS rule for a heading.",
            "Create a CSS rule with three declarations."
          ]
        },
        {
          heading: "Element, Class and ID Selectors",
          explanation:
            "Selectors identify which HTML elements receive a style. An element selector selects by tag name, a class selector selects elements with a class, and an ID selector selects an element with a particular ID.",
          syntax:
            "p { color: blue; }\n.note { color: green; }\n#header { background-color: black; }",
          example:
            "p { color: blue; }\n.highlight { background: yellow; }\n#main { font-size: 24px; }",
          keyPoints: [
            "Element selector uses the tag name.",
            "Class selector begins with a dot.",
            "ID selector begins with #.",
            "A class can be reused on multiple elements.",
            "An ID should identify a unique element in a document."
          ],
          practice: [
            "Demonstrate element, class and ID selectors.",
            "Style two paragraphs using a shared class."
          ]
        },
        {
          heading: "Universal, Grouping and Descendant Selectors",
          explanation:
            "The universal selector selects all elements. A grouping selector applies the same styles to multiple selectors. A descendant selector selects elements located inside another element.",
          example:
            "* { box-sizing: border-box; }\nh1, h2, p { font-family: Arial; }\ndiv p { color: purple; }",
          keyPoints: [
            "* is the universal selector.",
            "Commas group selectors.",
            "A space represents a descendant relationship."
          ],
          practice: [
            "Write an example of a universal selector.",
            "Group three heading selectors.",
            "Style paragraphs inside a div."
          ]
        },
        {
          heading: "Pseudo-classes and Pseudo-elements",
          explanation:
            "Pseudo-classes select elements in a particular state, such as hover or focus. Pseudo-elements style a specific part of an element, such as its first letter.",
          example:
            "a:hover {\n  color: red;\n}\n\ninput:focus {\n  border-color: blue;\n}\n\np::first-letter {\n  font-size: 30px;\n}",
          keyPoints: [
            ":hover applies when a pointer is over an element.",
            ":focus applies when an element receives focus.",
            "::first-letter styles the first letter.",
            "::before and ::after can insert generated content."
          ],
          practice: [
            "Create a hover effect for a button.",
            "Use first-letter to style a paragraph."
          ]
        }
      ]
    },

    {
      title: "3. Colors and Backgrounds",
      topics: [
        {
          heading: "CSS Colors",
          explanation:
            "CSS supports several ways to specify colors, including color names, hexadecimal values, RGB, RGBA, HSL and HSLA.",
          keyPoints: [
            "Named colors: red, blue, green.",
            "Hexadecimal: #ff0000.",
            "RGB: rgb(255, 0, 0).",
            "RGBA adds an alpha transparency value.",
            "HSL represents hue, saturation and lightness."
          ],
          example:
            "h1 { color: red; }\np { color: #0000ff; }\ndiv { background-color: rgb(240, 240, 240); }",
          output:
            "The heading appears red, paragraph text appears blue, and the div has a light gray background.",
          practice: [
            "Use hexadecimal and RGB colors.",
            "Demonstrate a transparent color using RGBA."
          ]
        },
        {
          heading: "Background Properties",
          explanation:
            "Background properties control the background color and image of an element. CSS can control image repetition, position, size and attachment.",
          keyPoints: [
            "background-color sets a background color.",
            "background-image sets a background image.",
            "background-repeat controls repetition.",
            "background-position controls image position.",
            "background-size controls image size.",
            "background shorthand combines multiple settings."
          ],
          example:
            "body {\n  background-color: lightblue;\n  background-image: url('background.jpg');\n  background-repeat: no-repeat;\n  background-size: cover;\n  background-position: center;\n}",
          practice: [
            "Set a background color for a page.",
            "Add a background image that covers the screen."
          ]
        },
        {
          heading: "Gradients",
          explanation:
            "CSS gradients create smooth transitions between colors. Linear gradients change colors along a direction, while radial gradients spread colors from a central point.",
          example:
            "div {\n  background: linear-gradient(to right, blue, purple);\n}\n\nsection {\n  background: radial-gradient(circle, white, lightblue);\n}",
          keyPoints: [
            "linear-gradient creates a directional transition.",
            "radial-gradient creates a circular or elliptical transition.",
            "Gradients can use multiple color stops."
          ],
          practice: [
            "Create a two-color linear gradient.",
            "Create a radial gradient."
          ]
        }
      ]
    },

    {
      title: "4. Text and Fonts",
      topics: [
        {
          heading: "Text Properties",
          explanation:
            "CSS text properties control alignment, decoration, transformation, indentation, spacing and line height.",
          keyPoints: [
            "text-align aligns text.",
            "text-decoration adds or removes decoration.",
            "text-transform changes letter case.",
            "text-indent controls the first-line indentation.",
            "line-height controls line spacing.",
            "letter-spacing controls space between characters."
          ],
          example:
            "p {\n  text-align: justify;\n  text-decoration: none;\n  text-transform: capitalize;\n  line-height: 1.6;\n}",
          practice: [
            "Center a heading.",
            "Underline a paragraph.",
            "Change text to uppercase using CSS."
          ]
        },
        {
          heading: "Font Properties",
          explanation:
            "Font properties control the appearance of text. CSS allows developers to choose font families, font sizes, font weights and font styles.",
          keyPoints: [
            "font-family selects a typeface.",
            "font-size controls text size.",
            "font-weight controls thickness.",
            "font-style controls normal or italic appearance.",
            "font shorthand combines font properties."
          ],
          example:
            "h1 {\n  font-family: Arial, sans-serif;\n  font-size: 32px;\n  font-weight: bold;\n}\np {\n  font-style: italic;\n}",
          practice: [
            "Apply different font sizes to headings.",
            "Demonstrate bold and italic text using CSS."
          ]
        },
        {
          heading: "Web Fonts",
          explanation:
            "Web fonts allow a webpage to use fonts that may not be installed on the visitor's device. The @font-face rule can load a font file, and external font services can also be used.",
          syntax:
            "@font-face {\n  font-family: MyFont;\n  src: url('myfont.woff2');\n}",
          keyPoints: [
            "Web fonts support consistent typography.",
            "@font-face defines a custom font.",
            "Provide suitable fallback fonts."
          ],
          practice: [
            "Explain the purpose of @font-face.",
            "Create a font-family declaration with fallback fonts."
          ]
        }
      ]
    },

    {
      title: "5. CSS Box Model",
      topics: [
        {
          heading: "Introduction to Box Model",
          explanation:
            "Every HTML element is represented as a rectangular box. The CSS box model consists of content, padding, border and margin. These parts determine the space occupied by an element.",
          keyPoints: [
            "Content contains text or other child elements.",
            "Padding is space around the content inside the border.",
            "Border surrounds padding and content.",
            "Margin is space outside the border."
          ],
          example:
            ".box {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid black;\n  margin: 10px;\n}",
          output:
            "With the default content-box model, the total horizontal outer width is 270 pixels: 200 + 40 padding + 10 border + 20 margin.",
          practice: [
            "Draw and explain the CSS box model.",
            "Calculate the total width of a box."
          ]
        },
        {
          heading: "Width, Height and Box Sizing",
          explanation:
            "The width and height properties control an element's content dimensions under the default content-box model. The box-sizing property changes how these dimensions are calculated.",
          keyPoints: [
            "content-box measures the content area.",
            "border-box includes padding and border in the declared dimensions.",
            "max-width limits an element's width.",
            "min-height sets a minimum height."
          ],
          example:
            "* {\n  box-sizing: border-box;\n}\n\n.container {\n  width: 300px;\n  padding: 20px;\n  border: 5px solid black;\n}",
          output:
            "The container's total width remains 300 pixels because border-box includes padding and border.",
          practice: [
            "Compare content-box and border-box.",
            "Create a responsive container using max-width."
          ]
        }
      ]
    },

    {
      title: "6. Margins, Padding and Borders",
      topics: [
        {
          heading: "Margin",
          explanation:
            "Margin creates space outside an element's border. It separates an element from surrounding elements. Margins can be set individually or using shorthand notation.",
          syntax:
            "margin: top right bottom left;",
          example:
            ".box {\n  margin-top: 10px;\n  margin-right: 20px;\n  margin-bottom: 10px;\n  margin-left: 20px;\n}",
          keyPoints: [
            "margin controls outer spacing.",
            "margin: auto can center a block with a suitable width.",
            "Vertical margins can collapse in certain block layout situations."
          ],
          practice: [
            "Add margin to a box.",
            "Center a container using margin auto."
          ]
        },
        {
          heading: "Padding",
          explanation:
            "Padding creates space between the content and border. Padding improves readability and prevents content from touching the border.",
          syntax: "padding: top right bottom left;",
          example:
            ".card {\n  padding: 20px;\n  background-color: lightblue;\n}",
          keyPoints: [
            "Padding controls inner spacing.",
            "Padding can be set on individual sides.",
            "Backgrounds extend into the padding area."
          ],
          practice: [
            "Add padding to a button.",
            "Demonstrate individual padding properties."
          ]
        },
        {
          heading: "Borders and Border Radius",
          explanation:
            "Borders surround an element. CSS can control border width, style and color. border-radius creates rounded corners.",
          example:
            ".card {\n  border: 2px solid blue;\n  border-radius: 10px;\n}\n\n.circle {\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n}",
          keyPoints: [
            "border-width controls thickness.",
            "border-style controls line appearance.",
            "border-color controls color.",
            "border-radius rounds corners."
          ],
          practice: [
            "Create a card with a border.",
            "Create a circular element using border-radius."
          ]
        },
        {
          heading: "Outline and Box Shadow",
          explanation:
            "An outline is drawn outside an element's border and does not take up layout space. Box shadow adds shadow effects around an element.",
          example:
            "input:focus {\n  outline: 2px solid blue;\n}\n\n.card {\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}",
          practice: [
            "Add a shadow to a card.",
            "Add a visible focus outline to an input."
          ]
        }
      ]
    },

    {
      title: "7. Display and Positioning",
      topics: [
        {
          heading: "Display Property",
          explanation:
            "The display property controls how an element participates in layout. Common values include block, inline, inline-block, flex, grid and none.",
          keyPoints: [
            "block starts on a new line and generally fills available width.",
            "inline stays within the text flow.",
            "inline-block supports dimensions while remaining inline.",
            "none removes the element from layout.",
            "flex enables flexible layouts.",
            "grid enables grid layouts."
          ],
          example:
            ".block { display: block; }\n.inline { display: inline; }\n.inline-box { display: inline-block; }\n.hidden { display: none; }",
          practice: [
            "Demonstrate block and inline elements.",
            "Hide an element using display none."
          ]
        },
        {
          heading: "Position Property",
          explanation:
            "The position property controls how an element is positioned. Common values are static, relative, absolute, fixed and sticky.",
          keyPoints: [
            "static is the normal default positioning.",
            "relative positions an element relative to its normal position.",
            "absolute positions relative to a suitable positioned ancestor.",
            "fixed positions relative to the viewport.",
            "sticky switches between normal and stuck positioning based on scrolling."
          ],
          example:
            ".parent {\n  position: relative;\n}\n.child {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n}",
          practice: [
            "Create a relative and absolute positioned element.",
            "Create a fixed navigation bar.",
            "Demonstrate sticky positioning."
          ]
        },
        {
          heading: "Overflow and Z-index",
          explanation:
            "The overflow property controls what happens when content exceeds an element's box. The z-index property controls stacking order for positioned elements and certain other layout contexts.",
          example:
            ".container {\n  width: 200px;\n  height: 100px;\n  overflow: auto;\n}\n\n.popup {\n  position: relative;\n  z-index: 2;\n}",
          keyPoints: [
            "visible allows overflowing content to remain visible.",
            "hidden clips overflowing content.",
            "scroll provides scrolling.",
            "auto adds scrolling when needed.",
            "z-index controls stacking within stacking contexts."
          ],
          practice: [
            "Demonstrate overflow auto.",
            "Create overlapping boxes using z-index."
          ]
        }
      ]
    },

    {
      title: "8. Flexbox and Grid",
      topics: [
        {
          heading: "CSS Flexbox",
          explanation:
            "Flexbox is a one-dimensional layout system used to arrange items in a row or column. It helps distribute available space and align elements.",
          syntax:
            ".container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
          example:
            ".container {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n}",
          keyPoints: [
            "display flex creates a flex container.",
            "flex-direction controls the main direction.",
            "justify-content aligns items along the main axis.",
            "align-items aligns items along the cross axis.",
            "flex-wrap controls wrapping.",
            "gap creates spacing between items."
          ],
          practice: [
            "Create a horizontal navigation bar.",
            "Center a card using Flexbox.",
            "Create a responsive row of cards."
          ]
        },
        {
          heading: "Flex Item Properties",
          explanation:
            "Flex item properties control how individual items grow, shrink and occupy space inside a flex container.",
          keyPoints: [
            "flex-grow controls how items grow.",
            "flex-shrink controls how items shrink.",
            "flex-basis sets the initial main size.",
            "align-self changes the alignment of one item.",
            "order changes visual ordering."
          ],
          example:
            ".item {\n  flex: 1 1 200px;\n}\n\n.special {\n  align-self: flex-start;\n}",
          practice: [
            "Demonstrate flex-grow.",
            "Change the alignment of one flex item."
          ]
        },
        {
          heading: "CSS Grid",
          explanation:
            "CSS Grid is a two-dimensional layout system. It arranges elements in rows and columns and is suitable for complex page layouts.",
          syntax:
            ".container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}",
          example:
            ".container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: auto;\n  gap: 15px;\n}",
          keyPoints: [
            "display grid creates a grid container.",
            "grid-template-columns defines columns.",
            "grid-template-rows defines rows.",
            "gap controls spacing.",
            "fr represents a fraction of available space."
          ],
          practice: [
            "Create a three-column grid.",
            "Create a photo gallery using CSS Grid."
          ]
        },
        {
          heading: "Flexbox vs Grid",
          explanation:
            "Flexbox is generally used for one-dimensional arrangements, while Grid is designed for two-dimensional row-and-column layouts. Both can be combined in one website.",
          keyPoints: [
            "Flexbox focuses on one dimension at a time.",
            "Grid manages rows and columns together.",
            "Flexbox is useful for navigation and alignment.",
            "Grid is useful for dashboards and page layouts."
          ],
          practice: [
            "Differentiate Flexbox and Grid.",
            "Give two practical uses of each layout system."
          ]
        }
      ]
    },

    {
      title: "9. Transitions and Animations",
      topics: [
        {
          heading: "CSS Transitions",
          explanation:
            "Transitions create smooth changes between CSS property values over a specified duration. They are commonly used for hover effects and interactive controls.",
          syntax:
            "transition: property duration timing-function delay;",
          example:
            ".button {\n  background: blue;\n  transition: background 0.3s ease;\n}\n.button:hover {\n  background: purple;\n}",
          keyPoints: [
            "transition-property specifies the changing property.",
            "transition-duration specifies the time.",
            "transition-timing-function controls the speed curve.",
            "transition-delay adds a delay."
          ],
          practice: [
            "Create a button hover transition.",
            "Apply a transition to border radius."
          ]
        },
        {
          heading: "CSS Animations",
          explanation:
            "CSS animations allow elements to change styles through multiple stages. The @keyframes rule defines animation steps and the animation property applies the animation.",
          syntax:
            "@keyframes animationName {\n  from { transform: translateX(0); }\n  to { transform: translateX(100px); }\n}",
          example:
            "@keyframes moveBox {\n  from { transform: translateX(0); }\n  to { transform: translateX(100px); }\n}\n\n.box {\n  animation: moveBox 2s ease-in-out infinite alternate;\n}",
          keyPoints: [
            "@keyframes defines animation stages.",
            "animation-name selects an animation.",
            "animation-duration defines its length.",
            "animation-iteration-count controls repetition.",
            "animation-direction controls playback direction."
          ],
          practice: [
            "Create a moving box animation.",
            "Create a color-changing animation."
          ]
        },
        {
          heading: "Transform Property",
          explanation:
            "The transform property changes an element's visual position, size, rotation or shape without changing normal document flow.",
          example:
            ".box:hover {\n  transform: scale(1.1) rotate(5deg);\n}",
          keyPoints: [
            "translate() moves an element.",
            "rotate() rotates an element.",
            "scale() changes its size.",
            "skew() slants an element."
          ],
          practice: [
            "Rotate a box.",
            "Scale an image on hover."
          ]
        },
        {
          heading: "Reduced Motion Accessibility",
          explanation:
            "Some people prefer reduced animation. The prefers-reduced-motion media feature allows developers to reduce or remove non-essential motion based on a user's system preference.",
          example:
            "@media (prefers-reduced-motion: reduce) {\n  * {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
          practice: [
            "Explain why reduced-motion support is useful."
          ]
        }
      ]
    },

    {
      title: "10. Responsive Web Design",
      topics: [
        {
          heading: "Introduction to Responsive Design",
          explanation:
            "Responsive web design makes websites adapt to different screen sizes and devices. It uses flexible layouts, flexible images and CSS media queries.",
          keyPoints: [
            "Responsive pages work on mobile, tablet and desktop.",
            "Flexible layouts adjust to available space.",
            "Media queries apply styles based on conditions.",
            "Responsive images help avoid unnecessary overflow."
          ],
          practice: [
            "Define responsive web design.",
            "Explain the importance of responsive websites."
          ]
        },
        {
          heading: "Media Queries",
          explanation:
            "Media queries apply CSS rules only when specified conditions are satisfied, such as a particular viewport width.",
          syntax:
            "@media (max-width: 600px) {\n  selector {\n    property: value;\n  }\n}",
          example:
            ".container {\n  display: flex;\n  gap: 20px;\n}\n\n@media (max-width: 600px) {\n  .container {\n    flex-direction: column;\n  }\n}",
          keyPoints: [
            "Media queries use the @media rule.",
            "max-width targets viewports up to a width.",
            "min-width targets viewports from a width upward.",
            "Breakpoints should suit the content and layout."
          ],
          practice: [
            "Change a two-column layout to one column on mobile.",
            "Create a mobile navigation layout."
          ]
        },
        {
          heading: "Responsive Units",
          explanation:
            "CSS provides different units for sizing. Pixels are fixed units, percentages depend on a containing block, em depends on font size, rem depends on the root font size, and viewport units depend on the viewport.",
          keyPoints: [
            "px: CSS pixel unit.",
            "%: relative to a relevant containing dimension.",
            "em: relative to the element's font-size context.",
            "rem: relative to the root element's font size.",
            "vw: percentage of viewport width.",
            "vh: percentage of viewport height."
          ],
          example:
            ".container {\n  width: 90%;\n  max-width: 1100px;\n  padding: 2rem;\n  font-size: 1rem;\n}",
          practice: [
            "Differentiate px, %, em and rem.",
            "Create a responsive container."
          ]
        },
        {
          heading: "Responsive Images and Layouts",
          explanation:
            "Responsive images and layouts adjust to available screen space. The max-width property prevents images from exceeding their containers. Grid and Flexbox can create flexible layouts.",
          example:
            "img {\n  max-width: 100%;\n  height: auto;\n}\n\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 20px;\n}",
          practice: [
            "Make an image responsive.",
            "Create a responsive card grid."
          ]
        }
      ]
    }
  ],

  importantQuestions: [
    {
      question: "What is CSS? Explain its advantages.",
      answer:
        "CSS stands for Cascading Style Sheets. It styles HTML documents by controlling colors, fonts, spacing and layout. Advantages include code reuse, easier maintenance, responsive layouts and separation of content from presentation."
    },
    {
      question: "Explain the three types of CSS.",
      answer:
        "Inline CSS is written in an element's style attribute. Internal CSS is written inside a style element in the HTML document. External CSS is stored in a separate stylesheet linked using the link element."
    },
    {
      question: "Explain CSS syntax.",
      answer:
        "A CSS rule contains a selector and a declaration block. Each declaration contains a property and value. Example: p { color: blue; }."
    },
    {
      question: "Explain different CSS selectors.",
      answer:
        "Common selectors include element selectors, class selectors, ID selectors, universal selectors, grouping selectors, descendant selectors, pseudo-classes and pseudo-elements."
    },
    {
      question: "Differentiate class and ID selectors.",
      answer:
        "A class selector begins with a dot and can be reused on multiple elements. An ID selector begins with # and should identify a unique element in a document."
    },
    {
      question: "Explain CSS color values.",
      answer:
        "CSS supports named colors, hexadecimal values, RGB, RGBA, HSL and HSLA. These methods specify the color used for text, backgrounds and borders."
    },
    {
      question: "Explain the CSS box model.",
      answer:
        "The CSS box model consists of content, padding, border and margin. Content holds the element's content, padding creates inner spacing, border surrounds it and margin creates outer spacing."
    },
    {
      question: "Differentiate margin and padding.",
      answer:
        "Margin creates space outside an element's border. Padding creates space between the content and border."
    },
    {
      question: "Explain the CSS position property.",
      answer:
        "The position property supports static, relative, absolute, fixed and sticky. These values control how elements are positioned within a page."
    },
    {
      question: "Explain the display property.",
      answer:
        "The display property controls element layout. Common values are block, inline, inline-block, flex, grid and none."
    },
    {
      question: "What is Flexbox?",
      answer:
        "Flexbox is a one-dimensional CSS layout system used to arrange items in rows or columns. Important properties include flex-direction, justify-content, align-items, flex-wrap and gap."
    },
    {
      question: "What is CSS Grid?",
      answer:
        "CSS Grid is a two-dimensional layout system that arranges items in rows and columns. It uses properties such as grid-template-columns, grid-template-rows and gap."
    },
    {
      question: "Differentiate Flexbox and Grid.",
      answer:
        "Flexbox is designed primarily for one-dimensional layouts, while Grid is designed for two-dimensional row-and-column layouts. Both can be used together."
    },
    {
      question: "Explain CSS transitions and animations.",
      answer:
        "Transitions create smooth changes between property values. Animations use keyframes to define multiple stages of movement or style changes."
    },
    {
      question: "What is responsive web design?",
      answer:
        "Responsive web design makes websites adapt to different screen sizes using flexible layouts, responsive images, suitable units and CSS media queries."
    }
  ]
};
