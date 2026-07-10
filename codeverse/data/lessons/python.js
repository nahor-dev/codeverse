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
  placeholderLesson('python-installing', 'Installing Python', 2),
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
