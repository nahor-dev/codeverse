/**
 * data/lessons/python.js
 *
 * Lesson content for the Python course.
 * Per project instructions: real lesson notes are NOT written yet —
 * every lesson uses placeholder text ("This lesson will be added later.").
 *
 * The FIRST lesson ("Introduction") is filled with generic sample content
 * (not real Python instruction) so the lesson template, quiz engine, and
 * practice-problem layout can be demonstrated end-to-end. It is clearly
 * marked isDemo: true.
 *
 * Schema (see /data/SCHEMA.md for full documentation):
 * {
 *   id, title, courseId, order, readingTime, difficulty,
 *   notes, examples: [{ code, caption }],
 *   summary, quiz: [{ question, options: [string], correctIndex, explanation }],
 *   practiceProblems: { easy: [string], medium: [string], challenge: [string] },
 *   isDemo
 * }
 */

function placeholderLesson(id, title, order) {
  return {
    id,
    title,
    courseId: 'python',
    order,
    readingTime: '—',
    difficulty: 'Beginner',
    notes: 'This lesson will be added later.',
    examples: [],
    summary: 'This lesson will be added later.',
    quiz: [],
    practiceProblems: { easy: [], medium: [], challenge: [] },
    isDemo: false,
  };
}

const PYTHON_LESSONS = [
  {
    id: 'python-introduction',
    title: 'Introduction',
    courseId: 'python',
    order: 1,
    readingTime: '4 min',
    difficulty: 'Beginner',
    isDemo: true,
    notes: `# Introduction to Python

## 1. What Is Python?

Python is a **general-purpose programming language** and a **high-level programming language** created by **Guido van Rossum** and first released in **1991**.

- **Simple syntax** makes it easier to learn.
- **Readable code** helps you understand programs quickly.
- Used for both **small scripts** and **large applications**.
- Python uses **indentation** to define blocks like loops, functions, and classes.
- Python is an **interpreted language** that runs code line by line.

## 2. Why Python?

Python is a smart choice for beginners and experienced developers.

- **Easy to learn** with clean, English-like syntax.
- **Concise code** means less typing for the same result.
- **Cross-platform**: runs on Windows, Mac, Linux, Raspberry Pi, and more.
- **Interpreted**: you can run code right away, which makes experimentation fast.
- Supports **procedural programming**, **object-oriented programming (OOP)**, and **functional programming**.
- Comes with a **standard library** for common tasks.
- **Free and open-source**: anyone can use it, share it, and improve it.
- **Dynamic typing** is flexible, while strong error checking helps catch mistakes.
- **Automatic memory management** removes the need to manage memory manually.
- **Extensible** with modules written in C or C++, and embeddable in other applications.

## 3. What Can You Do with Python?

Python is used in many real-world fields:

- **Data Science & Machine Learning**
  - Pandas, NumPy, TensorFlow, Scikit-learn
- **Web Development**
  - Django, Flask, FastAPI
- **Automation & Scripting**
  - file handling, spreadsheets, and email automation
- **Web Scraping**
  - Selenium and BeautifulSoup for extracting website data
- **Cybersecurity**
  - automated scans, security tooling, vulnerability checks
- **IoT & Embedded Systems**
  - Raspberry Pi and MicroPython for small devices
- **DevOps**
  - CI/CD scripts, deployment helpers, and internal APIs
- **Testing & System Administration**
  - pytest, monitoring tools, and log management
- **Math & Prototyping**
  - data analysis, calculations, and fast experiments

## 4. Key Python Features

- **Data types**: numbers, strings, lists, dictionaries, sets, and more.
- **Object-oriented programming**: classes and reusable code.
- **Modules and packages**: organize code clearly.
- **Exception handling**: manage errors cleanly.
- **Generators and list comprehensions**: write concise, efficient loops.
- **Built-in tools**: handle common tasks without extra libraries.
`,
    examples: [
      {
        code: `# No semicolons needed — a new line ends the statement
name = "CodeVerse"
print("Hello,", name)

# Indentation defines the scope of the loop below
for i in range(3):
    print("Learning Python is fun!")   # this line belongs to the loop
print("Done with the loop")            # this line does NOT (no indent)
`,
        caption: 'Simple examples showing statements and indentation in Python.'
      },
    ],
    summary: ` 

  Python is a clear, powerful, and beginner-friendly language that scales from simple automation scripts to large, industrial-grade applications. Its readability, huge standard library, and massive third-party ecosystem make it a strong first language for anyone starting programming — regardless of which field they choose to specialize in later.    `,
    quiz: [
      {
        question: '1. Who created Python and when was it first released?',
        options: [
          'A) Dennis Ritchie, 1989',
          'B) Guido van Rossum, 1991',
          'C) James Gosling, 1995',
          'D) Linus Torvalds, 1991',
        ],
        correctIndex: 1,
        explanation: 'Python was created by Guido van Rossum and first released in 1991.',
      },
      {
        question: '2. What does Python use to define the scope of loops, functions, and classes?',
        options: [
          'A) Curly brackets { }',
          'B) Semicolons',
          'C) Indentation (whitespace)',
          'D) Parentheses',
        ],
        correctIndex: 2,
        explanation: 'Python uses indentation (whitespace) to define code blocks and scope.',
      },
      {
        question: '3. Which of the following is NOT listed as a common industry use of Python?',
        options: [
          'A) Web development',
          'B) Data science and machine learning',
          'C) Kernel-level operating system design',
          'D) Automation and scripting',
        ],
        correctIndex: 2,
        explanation: 'Kernel-level OS design is not a typical use case listed for Python.',
      },
      {
        question: '4. Which pair of libraries is mentioned for data analysis in Python?',
        options: [
          'A) React and Angular',
          'B) Pandas and NumPy',
          'C) TensorFlow and Django',
          'D) Selenium and pytest',
        ],
        correctIndex: 1,
        explanation: 'Pandas and NumPy are commonly used libraries for data analysis in Python.',
      },
      {
        question: '5. What is required to actually run Python code on your computer?',
        options: [
          'A) A web browser only',
          'B) A Python interpreter',
          'C) A Java Virtual Machine',
          'D) A C++ compiler',
        ],
        correctIndex: 1,
        explanation: 'You need a Python interpreter to execute Python code on your machine.',
      },
    ],
    practiceProblems: {
      easy: ['Search "Python 2 vs Python 3 differences" and summarize the actual changes between them, including syntax differences like print statement vs function, integer division, and string handling, plus why Python 2 was officially discontinued.'],
      medium: ['Search "Python vs Java vs C++ for beginners" and compare Python’s interpreted, dynamically-typed nature with Java and C++ in terms of performance, use cases, and learning curve, including when you would choose each language.'],
      challenge: ['Search "How does Python\'s interpreter and memory management work internally (CPython, GIL, garbage collection)" and explain how CPython executes code, what the GIL is, and how reference counting plus cycle detection manage memory.'],
    },
  },
  {
    id: 'python-installing',
    title: 'Installing Python',
    courseId: 'python',
    order: 2,
    readingTime: '6 min',
    difficulty: 'Beginner',
    isDemo: false,
    notes: `# Getting Started with Python & Basic Syntax

## 1. Installing Python

- Many Windows and Mac computers already come with **Python pre-installed**.
- To check if Python is installed, open your terminal or command line and run:

\`\`\`bash
python --version
\`\`\`

or, on some Mac/Linux systems:

\`\`\`bash
python3 --version
\`\`\`

- If it is not installed, download it for free from the official website: https://www.python.org/

- **Windows**: Download the .exe installer, run it, and make sure to check **"Add python.exe to PATH"** before clicking Install — this makes running Python from the command line much easier later.
- **Mac**: Download the .pkg installer, open it, and click "Continue" through the setup until installation finishes.
- **Linux**: Most major distributions (Ubuntu, Debian, Fedora) come with Python pre-installed. If not, install it through your distro's package manager or from python.org.

> **Note:** On some older macOS/Linux systems, \`python\` may point to outdated **Python 2**, while \`python3\` points to **Python 3**. Since Python 2 is end-of-life, always use \`python3\` for new development if both exist on your system.

## 2. Ways to Run Python Code

There are three main ways to run Python:

### A. Run Python Online

Several websites offer free in-browser Python editors that let you write and run code with no installation needed — useful for quick practice or testing small snippets.

### B. Run a Python Script (.py file)

1. Write your code in a text editor or IDE and save it with a **.py** extension (for example, \`hello.py\`).

\`\`\`python
print("Hello, World!")
\`\`\`

2. Open your terminal, navigate to the folder containing the file, and run:

\`\`\`bash
python hello.py
\`\`\`

(or \`python3 hello.py\` depending on your system)

3. The output will appear directly in the terminal.

### C. Use the Python Interactive Shell (REPL)

- Typing \`python\` (or \`py\`) in the terminal — with no filename — opens the interactive shell, shown by the \`>>>\` prompt.
- You can type one command at a time and see results immediately. This is great for quick experiments.
- The shell works on a REPL cycle: **Read → Evaluate → Print → Loop**.
- To exit the shell: type \`exit()\`, or press \`Ctrl+D\` (Mac/Linux) / \`Ctrl+Z\` then \`Enter\` (Windows).

**Example:**

\`\`\`python
>>> print("Hello, World!")
Hello, World!
\`\`\`

## 3. Code Editors & IDEs

While you can write Python in any plain text editor, an **IDE** makes development easier by bundling a code editor, terminal, and debugging tools together. Popular choices include:

- **VS Code**
- **PyCharm**
- **Thonny** (often recommended for beginners)
- **IDLE** (comes bundled with Python by default)

## 4. Checking the Python Version in Code

You can check the Python version being used inside a script itself with the \`sys\` module:

\`\`\`python
import sys
print(sys.version)
\`\`\`

## 5. Python Syntax Basics

### Statements

- A **statement** is a single instruction that Python executes (for example, \`print("Python is fun!")\`).
- A statement usually ends when the line ends — no semicolon (; ) needed, unlike Java or C.
- Multiple statements are executed in order, one at a time, from top to bottom.

### Indentation

- Python uses **indentation (spaces)**, not curly brackets, to define a block of code — such as the body of an \`if\` statement, loop, or function.
- The number of spaces is up to you (4 spaces is the common standard), but **all lines in the same block must use the same amount** — otherwise Python raises a \`SyntaxError\`.

\`\`\`python
if 5 > 2:
    print("Five is greater than two!")
\`\`\`

### Variables

- A variable is created simply by assigning a value to it — no special declaration keyword needed.

\`\`\`python
x = 5
y = "Hello, World!"
\`\`\`

### Comments

- Comments start with \`#\` and are ignored when the code runs. They are used to explain code for readability.

\`\`\`python
# This is a comment
print("Hello, World!")
\`\`\`

### Semicolons (Rarely Used)

- Semicolons are optional and can separate multiple statements on one line, but this is discouraged since it hurts readability.

\`\`\`python
print("Hello"); print("How are you?")
\`\`\`

- **Best practice:** one statement per line.

### Output with \`print()\`

- \`print()\` displays text or values, and moves to a new line after each call by default.

\`\`\`python
print("Hello World!")
print("I am learning Python.")
\`\`\`

- Text must be inside quotes — either "double" or 'single' quotes both work.
- To print on the same line, use the \`end\` parameter:

\`\`\`python
print("Hello World!", end=" ")
print("I will print on the same line.")
\`\`\`

- Numbers are not placed inside quotes, and can be used in expressions directly:

\`\`\`python
print(3 + 3)
print("I am", 35, "years old.")
\`\`\`

> **Example:** This program shows variables, output, and indentation with an if/else block.

\`\`\`python
# This program greets a student and shows their score

name = "CodeVerse"        # variable assignment
score = 85                 # variable assignment

print("Welcome,", name)    # print with mixed text and variable

if score > 80:              # indentation starts here
    print("Great job! You passed with a high score.")
    print("Your score is:", score, end=" ")
    print("out of 100")
else:
    print("Keep practicing!")

print("Program finished.")  # back to no indentation — outside the if/else
\`\`\`

**Output:**

\`\`\`text
Welcome, CodeVerse
Great job! You passed with a high score.
Your score is: 85 out of 100
Program finished.
\`\`\`
`,
    examples: [],
    summary: 'Getting started with Python involves three simple steps: installing the interpreter, choosing how to run your code (script file, interactive shell, or browser editor), and picking a code editor or IDE to work in. Once set up, Python\'s basic syntax — statements, indentation, variables, comments, and print() — forms the foundation for everything else you\'ll learn in the language.',
    quiz: [
      {
        question: '1. Which command checks if Python is installed on your system?',
        options: [
          'A) python check',
          'B) python --version',
          'C) python -install',
          'D) check python',
        ],
        correctIndex: 1,
        explanation: 'The command python --version checks the installed Python version.',
      },
      {
        question: '2. On Windows installation, what option should you check to make running Python from the command line easier later?',
        options: [
          'A) Enable debug mode',
          'B) Add python.exe to PATH',
          'C) Install for all users',
          'D) Create desktop shortcut',
        ],
        correctIndex: 1,
        explanation: 'Adding python.exe to PATH lets you run Python from the command line more easily.',
      },
      {
        question: '3. Why should python3 be used instead of python on some older macOS/Linux systems?',
        options: [
          'A) python3 runs faster',
          'B) python might point to outdated Python 2, which is end-of-life',
          'C) python does not support the print() function',
          'D) There is no real difference',
        ],
        correctIndex: 1,
        explanation: 'On some older systems, python points to older Python 2, while python3 uses Python 3.',
      },
      {
        question: '4. What file extension is used to save a Python script?',
        options: [
          'A) .python',
          'B) .pt',
          'C) .py',
          'D) .pyt',
        ],
        correctIndex: 2,
        explanation: 'Python scripts are typically saved with the .py extension.',
      },
      {
        question: '5. What does REPL stand for, referring to the Python interactive shell?',
        options: [
          'A) Run, Execute, Print, Load',
          'B) Read, Evaluate, Print, Loop',
          'C) Read, Execute, Process, Loop',
          'D) Repeat, Evaluate, Process, Log',
        ],
        correctIndex: 1,
        explanation: 'REPL means Read, Evaluate, Print, Loop.',
      },
      {
        question: '6. How do you exit the Python interactive shell?',
        options: [
          'A) Type stop()',
          'B) Close the terminal window only',
          'C) Type exit() or press Ctrl+D (Mac/Linux)',
          'D) Press Enter twice',
        ],
        correctIndex: 2,
        explanation: 'You can exit the shell by typing exit() or pressing Ctrl+D.',
      },
      {
        question: '7. What is an IDE?',
        options: [
          'A) A type of Python variable',
          'B) Integrated Development Environment — a tool combining a code editor, terminal, and debugging tools',
          'C) A Python built-in function',
          'D) An online Python hosting service',
        ],
        correctIndex: 1,
        explanation: 'An IDE is an Integrated Development Environment that combines useful development tools.',
      },
      {
        question: '8. In Python, how is a block of code like the body of an if statement defined?',
        options: [
          'A) Curly brackets { }',
          'B) The keyword block',
          'C) Indentation (whitespace)',
          'D) Semicolons',
        ],
        correctIndex: 2,
        explanation: 'Python uses indentation to define code blocks.',
      },
      {
        question: '9. What happens if two statements are placed on the same line without a semicolon or newline separating them?',
        options: [
          'A) Python runs them automatically in order',
          'B) Python raises a SyntaxError',
          'C) Only the first statement runs',
          'D) Python merges them into one statement',
        ],
        correctIndex: 1,
        explanation: 'Python expects each statement to be separated by a newline, so this causes an error.',
      },
      {
        question: '10. What does the end=" " parameter do inside a print() function?',
        options: [
          'A) Ends the entire program',
          'B) Adds a space instead of a new line after that print statement',
          'C) Deletes the previous output',
          'D) Ends the current variable\'s value',
        ],
        correctIndex: 1,
        explanation: 'The end parameter changes the newline behavior so the next output continues on the same line.',
      },
    ],
    practiceProblems: {
      easy: [
        'Create a file called hello.py and inside it write a print() statement that outputs your name and a greeting on one line (for example, "Hello, my name is CodeVerse"). Run it two ways: once as a script using python hello.py in the terminal, and once by typing the same line directly into the interactive shell. Compare the two results.'
      ],
      medium: [
        'Write a script that creates two variables — one for a name (text) and one for an age (number) — and prints them together in a sentence using print() with mixed text and numbers, like print("I am", 35, "years old.") from the note. Add a comment above each variable explaining what it stores.'
      ],
      challenge: [
        'Write a script that uses an if statement (if 5 > 2:) with a properly indented block containing two print() statements — the first using end=" " so it stays on the same line as the second. Then, on purpose, make one of the indented lines use a different number of spaces than the other and run the script to see the SyntaxError the note describes. Fix the indentation afterward so it runs correctly.'
      ],
    },
  },
  placeholderLesson('python-variables', 'Variables', 3),
  placeholderLesson('python-data-types', 'Data Types', 4),
  placeholderLesson('python-input', 'Input', 5),
  placeholderLesson('python-output', 'Output', 6),
  placeholderLesson('python-operators', 'Operators', 7),
  placeholderLesson('python-if-statements', 'If Statements', 8),
  placeholderLesson('python-loops', 'Loops', 9),
  placeholderLesson('python-functions', 'Functions', 10),
  placeholderLesson('python-lists', 'Lists', 11),
  placeholderLesson('python-tuples', 'Tuples', 12),
  placeholderLesson('python-dictionaries', 'Dictionaries', 13),
  placeholderLesson('python-sets', 'Sets', 14),
  placeholderLesson('python-files', 'Files', 15),
  placeholderLesson('python-modules', 'Modules', 16),
  placeholderLesson('python-oop', 'Object Oriented Programming', 17),
  placeholderLesson('python-exceptions', 'Exception Handling', 18),
  placeholderLesson('python-projects', 'Projects', 19),
];

function getLessonById(id) {
  return PYTHON_LESSONS.find((l) => l.id === id) || null;
}

function getLessonIndex(id) {
  return PYTHON_LESSONS.findIndex((l) => l.id === id);
}

function getAdjacentLessons(id) {
  const idx = getLessonIndex(id);
  return {
    prev: idx > 0 ? PYTHON_LESSONS[idx - 1] : null,
    next: idx >= 0 && idx < PYTHON_LESSONS.length - 1 ? PYTHON_LESSONS[idx + 1] : null,
  };
}
