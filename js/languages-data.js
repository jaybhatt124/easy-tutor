// ============================================================
// CODEMAP — Language Data
// Comprehensive information about C, Python, and JavaScript
// ============================================================

const LANGUAGES = [
  // ==================== C ====================
  {
    id: "c",
    name: "C",
    year: 1972,
    creator: "Dennis Ritchie",
    paradigm: "Procedural / Structured",
    typed: "Statically typed",
    compiled: true,
    color: "#5B9BD5",
    icon: "C",
    tagline: "The foundation of modern computing",
    history: {
      title: "History of C",
      content: `C was developed in 1972 at Bell Labs by Dennis Ritchie as an evolution of the B language (itself derived from BCPL). It was created to rewrite the Unix operating system, which had previously been written in assembly language.

Before C, programmers had to choose between high-level languages that were portable but slow, or assembly that was fast but non-portable. C bridged this gap — it gave programmers direct access to memory while remaining readable and portable across hardware.

The language was standardized as ANSI C in 1989 (C89/C90), then updated to C99, C11, and C17. Its influence is enormous: C++, Java, C#, JavaScript, Go, Rust, and PHP all borrowed syntax or concepts from C.`
    },
    advantages: [
      { title: "Speed & Performance", desc: "C compiles directly to machine code with minimal runtime overhead. It's the fastest general-purpose language — critical for operating systems, game engines, and embedded devices." },
      { title: "Low-Level Memory Access", desc: "Through pointers, C lets you directly read and write memory. This gives unparalleled control for system programming, drivers, and hardware interaction." },
      { title: "Portability", desc: "C compilers exist for virtually every platform — from tiny microcontrollers to supercomputers. Code written in C can be compiled and run almost anywhere." },
      { title: "Foundation for Other Languages", desc: "Learning C makes learning C++, Java, Python, and JavaScript much easier because their syntax and concepts were derived from C." },
      { title: "Small Runtime", desc: "C programs require minimal system resources, making them ideal for embedded systems, IoT devices, and environments with limited memory." },
      { title: "Rich Ecosystem of Libraries", desc: "Decades of battle-tested libraries exist for networking (libcurl), graphics (OpenGL), databases (SQLite), and more." }
    ],
    security: {
      title: "Security in C",
      features: [
        { feature: "Buffer Overflow Protection", desc: "C does NOT automatically protect against buffer overflows. Functions like strcpy() and gets() can write past array bounds. Modern practice requires manual bounds checking and using safer alternatives (strncpy, fgets).", risk: "HIGH" },
        { feature: "Memory Management", desc: "Manual malloc/free means memory leaks and use-after-free bugs are common. Tools like Valgrind and AddressSanitizer help detect these.", risk: "HIGH" },
        { feature: "No Built-in Type Safety", desc: "C allows implicit type conversions that can cause subtle bugs. Modern compilers warn about dangerous conversions with -Wall.", risk: "MEDIUM" },
        { feature: "Format String Vulnerabilities", desc: "Using user input directly in printf() format strings can leak memory contents. Always use printf(\"%s\", input) instead of printf(input).", risk: "MEDIUM" },
        { feature: "Integer Overflow", desc: "Arithmetic overflow is undefined behavior in C. Validated input and careful arithmetic prevent exploitation.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Always validate array bounds before writing",
        "Use strncpy() instead of strcpy()",
        "Free every malloc() — use RAII patterns or smart wrappers",
        "Compile with -Wall -Wextra -Werror",
        "Use static analysis tools (cppcheck, Clang Static Analyzer)",
        "Never use gets() — it was removed from C11 standard"
      ]
    },
    basics: [
      { topic: "Data Types", content: "C has fundamental types: int (whole numbers), float/double (decimals), char (single characters), and _Bool. These map directly to CPU representations — an int is typically 4 bytes in memory.", code: "int age = 25;\nfloat price = 19.99f;\nchar grade = 'A';\nint is_active = 1;  // bool-like" },
      { topic: "Variables & Constants", content: "Variables must be declared with their type before use. Constants use #define (preprocessor) or the const keyword.", code: "int count = 0;          // mutable\nconst int MAX = 100;     // read-only\n#define PI 3.14159       // preprocessor" },
      { topic: "Operators", content: "C provides arithmetic (+, -, *, /, %), relational (==, !=, <, >, <=, >=), logical (&&, ||, !), bitwise (&, |, ^, <<, >>), and assignment operators.", code: "int sum = 10 + 5;       // 15\nint mod = 10 % 3;       // 1\nint and = 1 && 0;       // 0\nint or  = 1 || 0;       // 1" },
      { topic: "Control Flow", content: "if/else for decisions, switch/case for multi-way branching, for/while/do-while for loops. C uses curly braces {} to group blocks.", code: "if (age >= 18) {\n    printf(\"Adult\");\n} else {\n    printf(\"Minor\");\n}\n\nfor (int i = 0; i < 5; i++) {\n    printf(\"%d\\n\", i);\n}" },
      { topic: "Functions", content: "Functions have a return type, name, parameters, and a body. C uses pass-by-value — modifications to parameters don't affect the caller unless pointers are passed.", code: "int add(int a, int b) {\n    return a + b;\n}\n\nvoid greet(char *name) {\n    printf(\"Hello, %s!\\n\", name);\n}" },
      { topic: "Pointers", content: "A pointer stores a memory address. Use & to get an address, * to dereference. Pointers enable dynamic memory, arrays, and efficient data passing.", code: "int x = 10;\nint *p = &x;    // p holds address of x\nprintf(\"%d\", *p);  // dereference: 10\n*p = 20;            // x is now 20" },
      { topic: "Arrays & Strings", content: "Arrays store contiguous elements of the same type. Strings in C are char arrays terminated by a null byte (\\0).", code: "int nums[5] = {10, 20, 30, 40, 50};\nchar name[] = \"Hello\";  // 6 bytes with \\0\nprintf(\"%c\", name[0]);  // 'H'" },
      { topic: "Structs", content: "Structs group related variables of different types under one name — C's way of creating custom data types before OOP existed.", code: "struct Student {\n    char name[50];\n    int age;\n    float gpa;\n};\n\nstruct Student s1 = {\"Jay\", 20, 3.8};" }
    ],
    useCases: ["Operating Systems (Linux, Windows kernel)", "Embedded Systems & IoT", "Game Engines (Unreal Engine core)", "Database Engines (MySQL, PostgreSQL)", "Compilers & Interpreters", "Network Drivers & Firmware", "High-Performance Computing"],
    ecosystem: {
      compilers: ["GCC", "Clang", "MSVC", "TinyCC"],
      tools: ["GDB (debugger)", "Valgrind (memory)", "Make/CMake (build)", "Git (version control)"],
      frameworks: ["POSIX APIs", "Win32 API", "libcurl", "OpenGL", "SDL2"]
    }
  },

  // ==================== PYTHON ====================
  {
    id: "python",
    name: "Python",
    year: 1991,
    creator: "Guido van Rossum",
    paradigm: "Multi-paradigm (Object-Oriented, Functional, Procedural)",
    typed: "Dynamically typed",
    compiled: false,
    color: "#3776AB",
    icon: "Py",
    tagline: "Simple syntax, powerful possibilities",
    history: {
      title: "History of Python",
      content: `Python was created by Guido van Rossum at CWI (Centrum Wiskunde & Informatica) in the Netherlands, first released in 1991. Guido wanted a language that was easy to read, with clean syntax and the ability to handle exceptions and interface with the Amoeba operating system.

The language was named after Monty Python's Flying Circus — not the snake. Guido wanted a name that was short, unique, and slightly mysterious.

Python 2.0 (2000) added list comprehensions and garbage collection. Python 3.0 (2008) was a major cleanup that broke backward compatibility for long-term health. Today, Python 3 dominates and is the most popular programming language in the world (by many metrics), powering AI, data science, web development, and automation.`
    },
    advantages: [
      { title: "Readability & Simplicity", desc: "Python's syntax uses indentation instead of braces, enforcing clean, readable code. It's often the first language taught in universities because it reads almost like English." },
      { title: "Massive Ecosystem (PyPI)", desc: "Over 400,000 packages on PyPI: NumPy for math, Pandas for data, Django/Flask for web, TensorFlow/PyTorch for AI, Selenium for automation." },
      { title: "Rapid Development", desc: "Python's dynamic typing, built-in data structures, and concise syntax mean you can prototype ideas 3-10x faster than in C or Java." },
      { title: "AI & Data Science Leader", desc: "Python is the dominant language for machine learning, deep learning, data analysis, and scientific computing, with libraries like NumPy, Pandas, scikit-learn, and PyTorch." },
      { title: "Cross-Platform", desc: "Write once, run anywhere — Python interpreters exist for Windows, macOS, Linux, Raspberry Pi, and even web browsers (Pyodide)." },
      { title: "Huge Community", desc: "Stack Overflow, Reddit, and countless tutorials make finding help easy. Python consistently ranks #1 in developer satisfaction surveys." }
    ],
    security: {
      title: "Security in Python",
      features: [
        { feature: "Input Validation", desc: "Python doesn't sanitize input by default. Always validate and sanitize user input before processing, especially in web applications.", risk: "MEDIUM" },
        { feature: "SQL Injection Prevention", desc: "Never use string formatting in SQL queries. Use parameterized queries with placeholders (?) instead of concatenating user input.", risk: "HIGH" },
        { feature: "Dependency Security", desc: "Python's package ecosystem (pip) can pull in packages with vulnerabilities. Use tools like safety, pip-audit, and dependabot to scan dependencies.", risk: "MEDIUM" },
        { feature: "Code Injection (eval/exec)", desc: "Never call eval() or exec() on untrusted user input — it allows arbitrary code execution. Use ast.literal_eval() for safe evaluation of literals.", risk: "CRITICAL" },
        { feature: "Pickled Data Deserialization", desc: "Loading pickle files from untrusted sources can execute arbitrary code. Use JSON instead for data interchange, or validate pickle sources carefully.", risk: "HIGH" }
      ],
      bestPractices: [
        "Use parameterized SQL queries (never string formatting)",
        "Never use eval() or exec() on user input",
        "Use virtual environments to isolate dependencies",
        "Keep dependencies updated (pip-audit, safety)",
        "Use HTTPS for all web communication",
        "Hash passwords with bcrypt or argon2, never MD5/SHA1",
        "Use CSRF tokens and CORS headers in web apps"
      ]
    },
    basics: [
      { topic: "Dynamic Typing", content: "Python variables don't need type declarations — the type is determined at runtime. This makes code concise but requires careful testing.", code: "age = 25          # int\nname = \"Jay\"      # str\nprice = 19.99     # float\nis_active = True   # bool\n\n# Same variable can change type:\nval = 42\nval = \"hello\"   # now a string" },
      { topic: "Indentation as Syntax", content: "Python uses indentation (spaces or tabs) to define code blocks instead of curly braces. This enforces readable code structure.", code: "if age >= 18:\n    print(\"Adult\")\n    if age >= 65:\n        print(\"Senior\")\nelse:\n    print(\"Minor\")" },
      { topic: "Built-in Data Structures", content: "Python comes with powerful built-in structures: lists, tuples, dictionaries, and sets — no need to implement them from scratch.", code: "fruits = [\"apple\", \"banana\", \"cherry\"]  # list\ncolors = (\"red\", \"green\", \"blue\")        # tuple\nperson = {\"name\": \"Jay\", \"age\": 20}       # dict\nunique = {1, 2, 3, 3}                     # set -> {1, 2, 3}" },
      { topic: "Functions", content: "Functions use def keyword. Python supports default parameters, *args (variable positional), **kwargs (variable keyword), and lambda expressions.", code: "def add(a, b=0):\n    return a + b\n\ndef greet(*names):\n    for n in names:\n        print(f\"Hello, {n}!\")\n\ngreet(\"Alice\", \"Bob\")" },
      { topic: "List Comprehensions", content: "Concise syntax for creating lists by applying an expression to each item in a sequence, optionally filtering.", code: "squares = [x**2 for x in range(10)]\nevens = [x for x in range(20) if x % 2 == 0]\nnames_upper = [n.upper() for n in [\"jay\", \"sam\"]]" },
      { topic: "Classes & Objects", content: "Python supports full OOP with classes, inheritance, encapsulation (via name mangling), and polymorphism.", code: "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        print(\"...\")\n\nclass Dog(Animal):\n    def speak(self):\n        print(\"Woof!\")" },
      { topic: "Error Handling", content: "Try/except/finally blocks catch exceptions. Python has a rich hierarchy of built-in exception types.", code: "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero!\")\nexcept Exception as e:\n    print(f\"Error: {e}\")\nfinally:\n    print(\"Cleanup here\")" },
      { topic: "Modules & Imports", content: "Python's import system lets you organize code across files and reuse packages from PyPI.", code: "import math\nfrom datetime import datetime\nimport numpy as np\n\nprint(math.sqrt(16))  # 4.0\nprint(datetime.now())" }
    ],
    useCases: ["Data Science & Analytics", "Machine Learning & AI (TensorFlow, PyTorch)", "Web Development (Django, Flask, FastAPI)", "Automation & Scripting", "Scientific Computing (NumPy, SciPy)", "Education & Prototyping", "DevOps & Cloud (AWS, Docker)"],
    ecosystem: {
      interpreters: ["CPython (standard)", "PyPy (fast JIT)", "MicroPython (embedded)", "Jython (JVM)"],
      tools: ["pip (packages)", "venv (environments)", "pytest (testing)", "Black (formatter)", "mypy (type checking)", "Jupyter (notebooks)"],
      frameworks: ["Django (full-stack web)", "Flask (lightweight web)", "FastAPI (async web)", "NumPy/Pandas (data)", "TensorFlow/PyTorch (AI)", "Pygame (games)"]
    }
  },

  // ==================== JAVASCRIPT ====================
  {
    id: "javascript",
    name: "JavaScript",
    year: 1995,
    creator: "Brendan Eich",
    paradigm: "Multi-paradigm (Event-Driven, Functional, Object-Oriented)",
    typed: "Dynamically typed",
    compiled: false,
    color: "#F7DF1E",
    icon: "JS",
    tagline: "The language of the web",
    history: {
      title: "History of JavaScript",
      content: `JavaScript was created by Brendan Eich in just 10 days in May 1995, while he was at Netscape Communications. It was originally called "Mocha" then "LiveScript" before being renamed to JavaScript — a marketing move to ride Java's popularity, despite the two languages being fundamentally different.

For years, JavaScript was dismissed as a "toy language" for making buttons blink. But everything changed with AJAX (Asynchronous JavaScript and XML) in the early 2000s, which let web pages update without reloading — powering Gmail and Google Maps.

Node.js (2009) brought JavaScript to the server, making it a full-stack language. Today, JavaScript runs everywhere: browsers, servers (Node.js), mobile apps (React Native), desktop apps (Electron), and even IoT devices. It has the largest package ecosystem (npm) of any language, with over 2 million packages.`
    },
    advantages: [
      { title: "Runs Everywhere", desc: "JavaScript is the only language that runs natively in every web browser — no installation needed. With Node.js, it also runs on servers, making it a true full-stack language." },
      { title: "Massive Ecosystem (npm)", desc: "Over 2 million packages on npm. Whatever you need — React, Vue, Express, TensorFlow.js, Three.js — there's a library for it." },
      { title: "Asynchronous Programming", desc: "Built-in async/await and Promises make JavaScript excellent for handling concurrent operations like API calls, file I/O, and real-time data streams." },
      { title: "Immediate Visual Feedback", desc: "Write code in the browser console and see results instantly. This makes JavaScript one of the best languages for learning to code." },
      { title: "Full-Stack Capability", desc: "Use JavaScript for both frontend (React, Vue, Angular) and backend (Node.js, Express, Deno) — one language for the entire application." },
      { title: "Huge Community & Job Market", desc: "JavaScript consistently has the most GitHub repositories and Stack Overflow questions. It's the most in-demand language in the job market." }
    ],
    security: {
      title: "Security in JavaScript",
      features: [
        { feature: "Cross-Site Scripting (XSS)", desc: "JavaScript's biggest web vulnerability. Never insert unsanitized user content into HTML/DOM. Use textContent instead of innerHTML, and frameworks like React auto-escape by default.", risk: "HIGH" },
        { feature: "Cross-Site Request Forgery (CSRF)", desc: "Attackers trick logged-in users into making unintended requests. Use CSRF tokens, SameSite cookies, and validate origin headers.", risk: "HIGH" },
        { feature: "Prototype Pollution", desc: "Modifying Object.prototype can affect all objects. Avoid using untrusted data as object keys and freeze prototypes in sensitive code.", risk: "MEDIUM" },
        { feature: "Dependency Supply Chain Attacks", desc: "npm packages can contain malicious code. Use lockfiles, audit with npm audit, and vet packages before installing.", risk: "MEDIUM" },
        { feature: "Client-Side Data Exposure", desc: "JavaScript runs in the user's browser — never store sensitive data (API keys, passwords) in client-side code. It's all visible in DevTools.", risk: "HIGH" }
      ],
      bestPractices: [
        "Use Content Security Policy (CSP) headers",
        "Never use innerHTML with user content — use textContent or frameworks",
        "Validate and sanitize ALL user input on both client and server",
        "Use HTTPS everywhere — no exceptions",
        "Store secrets on the server, never in client JavaScript",
        "Keep npm packages updated (npm audit)",
        "Use Subresource Integrity (SRI) for CDN scripts"
      ]
    },
    basics: [
      { topic: "Variables (let, const, var)", content: "const for values that won't change, let for values that will. Avoid var — it has confusing function-scoping behavior.", code: "const PI = 3.14159;    // can't reassign\nlet count = 0;          // can reassign\ncount = 1;             // works\n// var oldWay = \"avoid\"; // function-scoped" },
      { topic: "Dynamic Typing", content: "Variables can hold any type without declaration. Use === (strict equality) to avoid type coercion surprises.", code: "let x = 42;       // number\nx = \"hello\";      // now string\nx = [1, 2, 3];    // now array\n\n42 === \"42\"   // false (strict)\n42 == \"42\"    // true  (loose — avoid)" },
      { topic: "Functions", content: "Three ways: function declarations, function expressions, and arrow functions (ES6+). Arrow functions have different `this` behavior.", code: "function add(a, b) { return a + b; }\n\nconst multiply = (a, b) => a * b;\n\nconst greet = (name) => {\n  return `Hello, ${name}!`;\n};" },
      { topic: "Objects & Arrays", content: "Objects store key-value pairs. Arrays are ordered lists. Both are reference types — copying creates a reference, not a deep copy.", code: "const person = {\n  name: \"Jay\",\n  age: 20,\n  greet() { return `Hi, ${this.name}`; }\n};\n\nconst nums = [1, 2, 3, 4, 5];\nnums.push(6);        // add to end\nnums.filter(n => n > 3);  // [4, 5, 6]" },
      { topic: "DOM Manipulation", content: "JavaScript can find, create, modify, and remove HTML elements — making web pages dynamic and interactive.", code: "document.getElementById(\"title\")\n  .textContent = \"New Title\";\n\ndocument.querySelector(\".btn\")\n  .addEventListener(\"click\", () => {\n    alert(\"Clicked!\");\n  });" },
      { topic: "Async / Await", content: "Modern async code uses async functions and await — it reads like synchronous code but doesn't block the main thread.", code: "async function fetchData() {\n  try {\n    const res = await fetch(\"/api/data\");\n    const data = await res.json();\n    return data;\n  } catch (err) {\n    console.error(\"Failed:\", err);\n  }\n}" },
      { topic: "ES6+ Features", content: "Modern JavaScript (ES2015+) added destructuring, spread operator, template literals, optional chaining, and more.", code: "const [a, b] = [1, 2];          // destructuring\nconst [first, ...rest] = [1,2,3]; // rest\nconst copy = [...original];       // spread\nconst name = user?.profile?.name; // optional chaining" },
      { topic: "Modules", content: "ES Modules let you split code across files with import/export — supported natively in browsers and Node.js.", code: "// math.js\nexport const add = (a, b) => a + b;\n\n// main.js\nimport { add } from \"./math.js\";\nconsole.log(add(3, 4));  // 7" }
    ],
    useCases: ["Web Development (Frontend & Backend)", "Single-Page Apps (React, Vue, Angular)", "Server-Side (Node.js, Express, Deno)", "Mobile Apps (React Native)", "Desktop Apps (Electron)", "Game Development (Phaser, Three.js)", "Machine Learning (TensorFlow.js)"],
    ecosystem: {
      runtimes: ["Node.js (server)", "Deno (secure runtime)", "Bun (fast runtime)", "Browser (V8, SpiderMonkey, JSC)"],
      tools: ["npm/yarn/pnpm (packages)", "Webpack/Vite (bundling)", "ESLint (linting)", "Prettier (formatting)", "Jest/Vitest (testing)", "TypeScript (types)"],
      frameworks: ["React (UI library)", "Vue.js (progressive framework)", "Angular (full framework)", "Express/Fastify (server)", "Next.js/Nuxt.js (SSR)", "React Native (mobile)", "Electron (desktop)"]
    }
  },

  // ==================== C++ ====================
  {
    id: "cpp",
    name: "C++",
    year: 1979,
    creator: "Bjarne Stroustrup",
    paradigm: "Multi-paradigm (Procedural, Object-Oriented, Generic, Functional)",
    typed: "Statically typed",
    compiled: true,
    color: "#00599C",
    icon: "C++",
    tagline: "Power meets performance",
    history: {
      title: "History of C++",
      content: `C++ was created by Bjarne Stroustrup at Bell Labs in 1979, originally called "C with Classes." Stroustrup wanted to add object-oriented features to C while maintaining its speed and low-level access. The language was renamed C++ in 1983 (the ++ is the C increment operator, meaning "one better than C").

C++ standardized in 1998 (C++98), then underwent major modernization with C++11, which added auto, lambdas, smart pointers, and move semantics. Subsequent versions (C++14, C++17, C++20, C++23) continued adding features like concepts, ranges, and coroutines.

C++ remains the language of choice where performance is critical: game engines (Unreal, Unity internals), browsers (Chrome, Firefox), databases (MySQL, MongoDB), operating systems (Windows, macOS), and embedded systems.`
    },
    advantages: [
      { title: "Zero-Cost Abstractions", desc: "C++ lets you use high-level features (classes, templates, lambdas) without runtime overhead — the compiler optimizes them away to machine code as efficient as hand-written C." },
      { title: "Object-Oriented + Generic Programming", desc: "Full OOP with classes, inheritance, polymorphism, plus templates for writing type-independent code (like STL containers and algorithms)." },
      { title: "Direct Memory Control", desc: "Like C, C++ provides pointers and manual memory management, plus smart pointers (unique_ptr, shared_ptr) for safer automatic cleanup." },
      { title: "Unmatched Performance", desc: "C++ consistently ranks among the fastest languages. It's used in高频 trading, real-time simulations, and AAA game engines where every microsecond counts." },
      { title: "Massive Standard Library (STL)", desc: "The STL provides vectors, maps, sets, algorithms, and iterators — battle-tested, optimized, and available without any external dependencies." },
      { title: "Industry Standard for Systems", desc: "Browsers, databases, game engines, operating systems, and embedded firmware are predominantly written in C++ due to its unique combination of power and control." }
    ],
    security: {
      title: "Security in C++",
      features: [
        { feature: "Memory Safety Issues", desc: "C++ inherits C's memory vulnerabilities: buffer overflows, use-after-free, dangling pointers. Modern C++ (C++11+) mitigates this with smart pointers, bounds-checked containers, and RAII.", risk: "HIGH" },
        { feature: "Undefined Behavior", desc: "Buffer overflows, null pointer dereferences, and integer overflows are undefined behavior that can be exploited. Use std::vector instead of raw arrays, and enable sanitizers.", risk: "HIGH" },
        { feature: "Vtable Hijacking", desc: "Virtual function tables can be corrupted if objects are manipulated incorrectly, leading to arbitrary code execution. Avoid mixing raw and managed object lifetimes.", risk: "MEDIUM" },
        { feature: "Template Metaprogramming Risks", desc: "Complex template code can hide bugs and produce confusing compiler errors. Use concepts (C++20) to constrain templates and improve error messages.", risk: "LOW" },
        { feature: "Exception Safety", desc: "Improperly handled exceptions can leave objects in inconsistent states. Use RAII, noexcept specifications, and the rule of five/zero.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Use smart pointers (unique_ptr, shared_ptr) instead of raw new/delete",
        "Prefer std::vector over C-style arrays",
        "Follow the Rule of Zero/Five for resource management",
        "Enable compiler warnings (-Wall -Wextra) and address sanitizers",
        "Use const correctness everywhere possible",
        "Avoid raw pointers for ownership — use them only for non-owning references",
        "Use std::string instead of char* for text"
      ]
    },
    basics: [
      { topic: "Classes & Objects", content: "C++ extends C structs with member functions, access control (public/private/protected), and constructors/destructors.", code: "class Car {\nprivate:\n    std::string brand;\npublic:\n    Car(std::string b) : brand(b) {}\n    void drive() {\n        std::cout << brand << \" is moving!\";\n    }\n};\nCar myCar(\"Toyota\");\nmyCar.drive();" },
      { topic: "References & Pointers", content: "References (&) are aliases for existing variables — they must be initialized and can't be null. Pointers (*) can be null and reassigned.", code: "int x = 10;\nint &ref = x;   // ref is alias for x\nref = 20;       // x is now 20\n\nint *ptr = &x;  // ptr holds address\n*ptr = 30;      // x is now 30" },
      { topic: "Templates", content: "Templates let you write generic code that works with any type. The compiler generates specialized versions at compile time.", code: "template <typename T>\nT add(T a, T b) {\n    return a + b;\n}\n\nstd::cout << add(3, 4);       // 7\nstd::cout << add(1.5, 2.3);   // 3.8" },
      { topic: "STL Containers", content: "The Standard Template Library provides dynamic arrays (vector), linked lists (list), hash maps (unordered_map), and more.", code: "std::vector<int> nums = {1, 2, 3};\nnums.push_back(4);\n\nstd::map<std::string, int> ages;\nages[\"Jay\"] = 20;\n\nfor (auto &n : nums) {\n    std::cout << n << \" \";\n}" },
      { topic: "Lambda Expressions", content: "Anonymous functions (lambdas) are defined inline with capture clauses for accessing surrounding variables.", code: "auto add = [](int a, int b) {\n    return a + b;\n};\n\nstd::vector<int> v = {3, 1, 4, 1, 5};\nstd::sort(v.begin(), v.end(),\n    [](int a, int b) { return a > b; });" },
      { topic: "Smart Pointers", content: "RAII-based pointers that automatically free memory: unique_ptr (exclusive ownership), shared_ptr (shared ownership), weak_ptr (non-owning).", code: "auto p1 = std::make_unique<int>(42);\nauto p2 = std::make_shared<std::string>(\"hello\");\n// Memory freed automatically when goes out of scope" },
      { topic: "Operator Overloading", content: "Operators can be redefined for custom types, enabling intuitive syntax for your own classes.", code: "class Vec2 {\npublic:\n    float x, y;\n    Vec2 operator+(const Vec2 &o) {\n        return {x + o.x, y + o.y};\n    }\n};" },
      { topic: "Inheritance & Polymorphism", content: "Derived classes inherit from base classes. Virtual functions enable runtime polymorphism — calling the correct derived version.", code: "class Animal {\npublic:\n    virtual void speak() = 0; // pure virtual\n};\nclass Dog : public Animal {\npublic:\n    void speak() override {\n        std::cout << \"Woof!\";\n    }\n};" }
    ],
    useCases: ["Game Engines (Unreal, Unity core)", "Web Browsers (Chrome, Firefox)", "Database Engines (MySQL, MongoDB)", "Operating Systems (Windows, macOS kernel)", "High-Frequency Trading", "Embedded Systems & Robotics", "Scientific Simulations"],
    ecosystem: {
      compilers: ["GCC (g++)", "Clang (clang++)", "MSVC (cl.exe)", "Intel ICC"],
      tools: ["CMake (build)", "GDB/LLDB (debugger)", "Valgrind (memory)", "Clang-Tidy (linting)", "Conan/vcpkg (packages)"],
      frameworks: ["Boost", "Qt (GUI)", "SFML (games)", "OpenCV (vision)", "Eigen (math)", "fmt (formatting)"]
    }
  },

  // ==================== JAVA ====================
  {
    id: "java",
    name: "Java",
    year: 1995,
    creator: "James Gosling (Sun Microsystems)",
    paradigm: "Object-Oriented",
    typed: "Statically typed",
    compiled: true,
    color: "#ED8B00",
    icon: "Jv",
    tagline: "Write once, run anywhere",
    history: {
      title: "History of Java",
      content: `Java was developed by James Gosling at Sun Microsystems, released in 1995. Originally called "Oak" (after a tree outside Gosling's office), it was designed for interactive television but found its niche in web applets and enterprise software.

Java's killer feature was the JVM (Java Virtual Machine) — code compiles to bytecode that runs on any platform with a JVM, fulfilling the "write once, run anywhere" promise. This made it the dominant language for enterprise backends.

Java evolved significantly: generics (2004), lambdas (2014), records (2020). It powers 3 billion devices worldwide — from Android apps to banking systems to Hadoop clusters. Despite Kotlin's rise on Android and newer languages gaining ground, Java remains one of the top 3 most-used languages in enterprise.`
    },
    advantages: [
      { title: "Write Once, Run Anywhere", desc: "Java bytecode runs on any platform with a JVM — Windows, macOS, Linux, and more. This platform independence is why it dominates enterprise environments." },
      { title: "Enterprise-Grade Ecosystem", desc: "Spring Boot, Jakarta EE, Maven, and Gradle form a mature ecosystem for building scalable, maintainable enterprise applications." },
      { title: "Strong Type Safety", desc: "Static typing catches errors at compile time. Java's type system prevents many common bugs that plague dynamically-typed languages." },
      { title: "Automatic Memory Management", desc: "The JVM's garbage collector handles memory allocation and deallocation, eliminating memory leaks and dangling pointers." },
      { title: "Massive Job Market", desc: "Java has one of the largest job markets in programming, especially in enterprise, banking, and Android development." },
      { title: "Backward Compatibility", desc: "Code written in Java 8 (2014) still runs on modern JVMs. Oracle's commitment to backward compatibility protects massive enterprise investments." }
    ],
    security: {
      title: "Security in Java",
      features: [
        { feature: "Bytecode Verification", desc: "The JVM verifies bytecode before execution, preventing malformed code from accessing memory or performing unauthorized operations.", risk: "LOW" },
        { feature: "Sandboxing (SecurityManager)", desc: "Java's SecurityManager can restrict what code can do — file access, network connections, system properties. Essential for running untrusted applets.", risk: "MEDIUM" },
        { feature: "Deserialization Attacks", desc: "Deserializing untrusted objects can execute arbitrary code. Use whitelisting, avoid ObjectInputStream with untrusted data, and prefer JSON.", risk: "HIGH" },
        { feature: "JNDI Injection", desc: "JNDI lookups with untrusted URLs can load remote malicious classes (Log4Shell vulnerability). Disable remote codebase loading in JNDI.", risk: "CRITICAL" },
        { feature: "XML External Entity (XXE)", desc: "Parsing XML from untrusted sources can disclose files or execute SSRF attacks. Disable external entity processing in XML parsers.", risk: "HIGH" }
      ],
      bestPractices: [
        "Keep Java and all dependencies updated",
        "Use parameterized queries for SQL (PreparedStatement)",
        "Avoid deserializing untrusted data",
        "Disable JNDI remote codebase loading",
        "Use SAST/DAST security scanning tools",
        "Apply principle of least privilege to JVM security policies",
        "Use OWASP dependency-check for vulnerability scanning"
      ]
    },
    basics: [
      { topic: "Data Types & Variables", content: "Java has 8 primitive types (int, double, float, long, short, byte, char, boolean) and reference types (objects). All variables must be declared with a type.", code: "int age = 25;\ndouble price = 19.99;\nString name = \"Jay\";  // reference type\nboolean isActive = true;\nfinal int MAX = 100;  // constant" },
      { topic: "Classes & Objects", content: "Everything in Java is inside a class. Objects are created with 'new'. Java uses constructors, and every class inherits from Object.", code: "public class Car {\n    private String brand;\n    \n    public Car(String brand) {\n        this.brand = brand;\n    }\n    \n    public void drive() {\n        System.out.println(brand + \" moving!\");\n    }\n}\nCar myCar = new Car(\"Toyota\");" },
      { topic: "Inheritance & Interfaces", content: "Java supports single inheritance (extends) and multiple interfaces (implements). Interfaces define contracts that classes must follow.", code: "interface Drivable {\n    void drive();\n}\n\nclass Car extends Vehicle implements Drivable {\n    @Override\n    public void drive() {\n        System.out.println(\"Driving!\");\n    }\n}" },
      { topic: "Collections Framework", content: "Java's Collections API provides List, Set, Map, and Queue interfaces with implementations like ArrayList, HashMap, and LinkedList.", code: "List<String> names = new ArrayList<>();\nnames.add(\"Jay\");\nnames.add(\"Sam\");\n\nMap<String, Integer> ages = new HashMap<>();\nages.put(\"Jay\", 20);\n\nfor (String n : names) {\n    System.out.println(n);\n}" },
      { topic: "Exception Handling", content: "Java uses checked exceptions (must be caught or declared) and unchecked exceptions. try-catch-finally blocks handle errors gracefully.", code: "try {\n    int result = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println(\"Error: \" + e.getMessage());\n} finally {\n    System.out.println(\"Cleanup\");\n}" },
      { topic: "Generics", content: "Generics enable type-safe collections and methods that work with any type, catching type errors at compile time.", code: "public class Box<T> {\n    private T value;\n    public void set(T value) { this.value = value; }\n    public T get() { return value; }\n}\n\nBox<Integer> intBox = new Box<>();\nintBox.set(42);" },
      { topic: "Streams & Lambdas", content: "Java 8+ introduced functional programming with lambda expressions and the Stream API for processing collections declaratively.", code: "List<String> names = List.of(\"Jay\", \"Sam\", \"Mia\");\n\nnames.stream()\n    .filter(n -> n.length() > 3)\n    .map(String::toUpperCase)\n    .sorted()\n    .forEach(System.out::println);" },
      { topic: "Multithreading", content: "Java has built-in thread support with Thread class, Runnable interface, and modern CompletableFuture for async operations.", code: "Thread t = new Thread(() -> {\n    System.out.println(\"Running in thread!\");\n});\nt.start();\n\nt.join(); // wait for completion" }
    ],
    useCases: ["Enterprise Backend Systems", "Android App Development", "Web Applications (Spring Boot)", "Big Data (Hadoop, Spark)", "Banking & Financial Systems", "Cloud Microservices", "Embedded Systems (Java ME)"],
    ecosystem: {
      compilers: ["javac (standard)", "ECJ (Eclipse)", "GraalVM Native Image"],
      tools: ["Maven (build)", "Gradle (build)", "IntelliJ IDEA (IDE)", "JUnit (testing)", "JProfiler (profiling)"],
      frameworks: ["Spring Boot (enterprise web)", "Jakarta EE (enterprise)", "Hibernate (ORM)", "Android SDK", "Micronaut (microservices)", "Vaadin (web UI)"]
    }
  },

  // ==================== TYPESCRIPT ====================
  {
    id: "typescript",
    name: "TypeScript",
    year: 2012,
    creator: "Anders Hejlsberg (Microsoft)",
    paradigm: "Multi-paradigm (Object-Oriented, Functional)",
    typed: "Statically typed (with type inference)",
    compiled: true,
    color: "#3178C6",
    icon: "TS",
    tagline: "JavaScript that scales",
    history: {
      title: "History of TypeScript",
      content: `TypeScript was created by Anders Hejlsberg at Microsoft, first released in 2012. Hejlsberg also designed C# and was involved in Delphi and Turbo Pascal. The motivation was simple: JavaScript's dynamic nature made large codebases error-prone and hard to maintain.

TypeScript adds optional static types to JavaScript — every valid JS file is also a valid TS file. It compiles down to plain JavaScript, meaning it runs anywhere JavaScript runs. This zero-friction adoption strategy was key to its rapid growth.

TypeScript 2.0 (2016) added discriminated unions and readonly. TypeScript 4.0+ brought variadic tuples and labels. By 2024, TypeScript was the 4th most-used language on GitHub, adopted by Angular, Vue, and the entire Node.js ecosystem.`
    },
    advantages: [
      { title: "Catches Bugs at Compile Time", desc: "Static types catch errors like null access, wrong argument types, and missing properties before the code ever runs — reducing runtime crashes by up to 15%." },
      { title: "Full JavaScript Compatibility", desc: "TypeScript compiles to plain JavaScript. Every JS library works with TypeScript through DefinitelyTyped type definitions (@types/*)." },
      { title: "Superior IDE Support", desc: "Type information powers autocomplete, inline documentation, instant refactoring, and jump-to-definition — making large codebases navigable." },
      { title: "Scalable for Large Teams", desc: "TypeScript's type system acts as living documentation. New team members understand code faster because types describe exactly what data flows where." },
      { title: "Gradual Adoption", desc: "Add TypeScript to any existing JavaScript project incrementally. Start with 'any' types and progressively add strictness as you go." },
      { title: "Industry Standard", desc: "Angular is built in TypeScript. Vue, React, Node.js, Deno, and Bun all have first-class TypeScript support. It's the modern default for new projects." }
    ],
    security: {
      title: "Security in TypeScript",
      features: [
        { feature: "Type Safety Prevents Injection", desc: "TypeScript's type system makes SQL injection, XSS, and command injection less likely by catching type mismatches at compile time. However, it still compiles to JS, so runtime validation is still needed.", risk: "MEDIUM" },
        { feature: "Strict Null Checks", desc: "With strictNullChecks enabled, TypeScript prevents null/undefined errors at compile time — the #1 source of JavaScript runtime bugs.", risk: "LOW" },
        { feature: "Interface Contracts", desc: "Interfaces ensure objects conform to expected shapes, preventing data tampering and unexpected properties from passing through.", risk: "LOW" },
        { feature: "Same JS Runtime Vulnerabilities", desc: "Since TS compiles to JS, all JS security concerns (XSS, CSRF, prototype pollution) still apply at runtime. Types are erased during compilation.", risk: "HIGH" },
        { feature: "Type Assertion Risks", desc: "Using 'as' assertions or ! non-null assertion can bypass type safety. Prefer type guards and narrowing over forceful assertions.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Enable strict mode (strict: true in tsconfig)",
        "Use strictNullChecks — never disable it",
        "Prefer type narrowing over 'as' assertions",
        "Use branded types for sensitive data (ids, tokens)",
        "Keep TypeScript and @types packages updated",
        "Use runtime validation (Zod, io-ts) for external data",
        "Avoid 'any' — use 'unknown' if the type is truly unknown"
      ]
    },
    basics: [
      { topic: "Type Annotations", content: "Add types after variables, parameters, and return values. TypeScript infers many types automatically.", code: "let age: number = 25;\nlet name: string = \"Jay\";\nlet active: boolean = true;\n\nfunction add(a: number, b: number): number {\n    return a + b;\n}" },
      { topic: "Interfaces & Type Aliases", content: "Define object shapes with interfaces or type aliases. Both describe the structure of objects.", code: "interface User {\n    id: number;\n    name: string;\n    email?: string;  // optional\n}\n\ntype Point = {\n    x: number;\n    y: number;\n};" },
      { topic: "Generics", content: "Write type-safe reusable code that works with any type. Generics are like type parameters.", code: "function first<T>(arr: T[]): T | undefined {\n    return arr[0];\n}\n\nfirst<number>([1, 2, 3]);  // 1\nfirst<string>([\"a\", \"b\"]); // \"a\"" },
      { topic: "Union & Intersection Types", content: "Union (|) means 'this OR that'. Intersection (&) means 'this AND that'.", code: "type ID = string | number;\nlet userId: ID = \"abc123\";\n\ninterface Named { name: string; }\ninterface Aged { age: number; }\ntype Person = Named & Aged;  // both" },
      { topic: "Type Narrowing", content: "TypeScript narrows types through conditions, type guards, and control flow analysis.", code: "function process(value: string | number) {\n    if (typeof value === \"string\") {\n        return value.toUpperCase();\n    } else {\n        return value.toFixed(2);\n    }\n}" },
      { topic: "Enums & Literal Types", content: "Enums define a set of named constants. Literal types restrict values to specific strings or numbers.", code: "enum Direction {\n    Up, Down, Left, Right\n}\n\nlet dir = Direction.Up;\n\ntype Status = \"active\" | \"inactive\" | \"pending\";\nlet s: Status = \"active\";" },
      { topic: "Utility Types", content: "TypeScript provides built-in utility types: Partial, Required, Pick, Omit, Record, and more.", code: "interface User {\n    id: number;\n    name: string;\n    email: string;\n}\n\ntype PartialUser = Partial<User>;\ntype UserPreview = Pick<User, \"id\" | \"name\">;\ntype UserWithoutEmail = Omit<User, \"email\">;" },
      { topic: "Async Types", content: "TypeScript properly types Promises and async/await, making async code type-safe.", code: "async function fetchUser(id: number): Promise<User> {\n    const res = await fetch(`/api/users/${id}`);\n    return res.json();\n}\n\nconst user = await fetchUser(1);\nconsole.log(user.name);" }
    ],
    useCases: ["Large-Scale Web Applications", "Enterprise Frontend (Angular)", "Node.js Backend Services", "Library/Package Development", "React/Vue/Angular Projects", "Monorepo Codebases", "Any Project Needing Type Safety"],
    ecosystem: {
      compilers: ["tsc (official)", "SWC (fast)", "esbuild (bundler)"],
      tools: ["VS Code (best IDE support)", "ESLint + typescript-eslint", "Prettier", "ts-node (runtime)", "Vitest/Jest (testing)"],
      frameworks: ["Angular (built-in)", "NestJS (backend)", "TypeORM/Prisma (ORM)", "Zod (runtime validation)", "tRPC (type-safe APIs)"]
    }
  },

  // ==================== C# ====================
  {
    id: "csharp",
    name: "C#",
    year: 2000,
    creator: "Anders Hejlsberg (Microsoft)",
    paradigm: "Multi-paradigm (Object-Oriented, Functional, Component-Based)",
    typed: "Statically typed",
    compiled: true,
    color: "#68217A",
    icon: "C#",
    tagline: "Modern, versatile, and powerful",
    history: {
      title: "History of C#",
      content: `C# was designed by Anders Hejlsberg at Microsoft, released in 2000 as part of the .NET initiative. It was Microsoft's answer to Java — borrowing many concepts while adding features like properties, events, and delegates.

C# 2.0 (2005) added generics. C# 3.0 (2007) introduced LINQ and lambda expressions. C# 5.0 (2012) brought async/await. C# 6+ added string interpolation, pattern matching, records, and top-level statements.

C# is the primary language for .NET development, powering enterprise Windows applications, web services (ASP.NET), and since .NET Core (2016), cross-platform apps. Unity game engine uses C# as its scripting language, making it the #1 language for game development alongside C++.`
    },
    advantages: [
      { title: "Modern Language Features", desc: "C# continuously evolves with pattern matching, records, nullable reference types, async/await, and LINQ — staying ahead of many competing languages." },
      { title: "Cross-Platform (.NET)", desc: "Since .NET Core (2016), C# runs on Windows, macOS, and Linux. Xamarin/MAUI enables native mobile development from a single codebase." },
      { title: "Unity Game Development", desc: "C# is the scripting language for Unity, the world's most popular game engine. This makes C# the top choice for indie and AAA game development." },
      { title: "Enterprise & Microsoft Ecosystem", desc: "Deep integration with Azure, Visual Studio, SQL Server, and Office 365 makes C# the natural choice for enterprise Microsoft shops." },
      { title: "Strong Tooling (Visual Studio)", desc: "Visual Studio is widely regarded as the best IDE in the world, with unmatched debugging, refactoring, and IntelliSense for C#." },
      { title: "Performance Improvements", desc: "Modern .NET (6/7/8) delivers near-C++ performance with Span<T>, ValueTasks, and AOT compilation, while maintaining developer productivity." }
    ],
    security: {
      title: "Security in C#",
      features: [
        { feature: "Memory Safety by Default", desc: "C#'s managed runtime with garbage collection eliminates buffer overflows, use-after-free, and memory leaks that plague C/C++.", risk: "LOW" },
        { feature: "SQL Injection", desc: "Like all languages, C# apps are vulnerable to SQL injection if queries are built with string concatenation. Use Entity Framework parameterized queries.", risk: "HIGH" },
        { feature: "Deserialization Vulnerabilities", desc: "BinaryFormatter is deprecated due to insecure deserialization attacks. Use System.Text.Json or XmlSerializer instead.", risk: "HIGH" },
        { feature: "Cross-Site Scripting (XSS)", desc: "ASP.NET Razor views auto-encode output by default, but raw HTML strings bypass this protection. Always use Html.Raw() cautiously.", risk: "MEDIUM" },
        { feature: "Assembly Loading Attacks", desc: "Loading assemblies from untrusted sources can execute malicious code. Use AssemblyLoadContext isolation and strong-name signing.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Use Entity Framework or parameterized queries for SQL",
        "Never use BinaryFormatter — use System.Text.Json",
        "Enable HTTPS and HSTS in ASP.NET",
        "Use [ValidateAntiForgeryToken] on forms",
        "Keep .NET SDK and NuGet packages updated",
        "Use Code Access Security for sandboxing",
        "Enable nullable reference types for null safety"
      ]
    },
    basics: [
      { topic: "Data Types & Variables", content: "C# has value types (int, double, bool, struct) and reference types (string, class, array). The var keyword enables type inference.", code: "int age = 25;\ndouble price = 19.99;\nstring name = \"Jay\";\nbool isActive = true;\nvar inferred = 42;  // compiler infers int\nconst double PI = 3.14159;" },
      { topic: "Classes & Objects", content: "C# classes use properties (auto-implemented), constructors, and access modifiers. Objects are created with 'new'.", code: "public class Car {\n    public string Brand { get; set; }\n    \n    public Car(string brand) {\n        Brand = brand;\n    }\n    \n    public void Drive() =>\n        Console.WriteLine($\"{Brand} moving!\");\n}\nvar car = new Car(\"Toyota\");" },
      { topic: "LINQ", content: "Language Integrated Query lets you query collections with SQL-like syntax or method chaining — one of C#'s most loved features.", code: "var nums = new[] { 1, 2, 3, 4, 5 };\n\nvar evens = nums.Where(n => n % 2 == 0);\nvar doubled = nums.Select(n => n * 2);\n\n// Query syntax:\nvar result = from n in nums\n             where n > 2\n             select n * n;" },
      { topic: "Async/Await", content: "C# pioneered async/await for .NET, making asynchronous code readable and maintainable.", code: "public async Task<string> FetchDataAsync() {\n    using var client = new HttpClient();\n    string data = await client.GetStringAsync(\n        \"https://api.example.com/data\");\n    return data;\n}" },
      { topic: "Properties & Encapsulation", content: "Properties provide controlled access to fields with get/set accessors. Init-only properties enable immutable objects.", code: "public class Person {\n    public string Name { get; set; }\n    public int Age { get; init; }  // init-only\n    \n    private int _score;\n    public int Score {\n        get => _score;\n        set => _score = Math.Max(0, value);\n    }\n}" },
      { topic: "Pattern Matching", content: "C# 7+ supports pattern matching with is-expressions, switch expressions, and property patterns.", code: "object obj = \"hello\";\n\nif (obj is string s && s.Length > 3)\n    Console.WriteLine(s.ToUpper());\n\nstring label = obj switch {\n    int i when i > 0 => \"positive\",\n    int i => \"non-positive\",\n    string str => str,\n    _ => \"unknown\"\n};" },
      { topic: "Generics", content: "Generics enable type-safe, reusable code. C# generics support constraints (where T : class, new()).", code: "public class Stack<T> {\n    private List<T> items = new();\n    public void Push(T item) => items.Add(item);\n    public T Pop() {\n        T item = items[^1];\n        items.RemoveAt(items.Count - 1);\n        return item;\n    }\n}" },
      { topic: "Records & Value Equality", content: "C# 9+ records provide immutable reference types with built-in equality, ToString, and deconstruction.", code: "public record Person(string Name, int Age);\n\nvar p1 = new Person(\"Jay\", 20);\nvar p2 = new Person(\"Jay\", 20);\n\nConsole.WriteLine(p1 == p2);  // true (value equality)\nConsole.WriteLine(p1);        // Person { Name = Jay, Age = 20 }" }
    ],
    useCases: ["Enterprise Applications (ASP.NET)", "Game Development (Unity)", "Desktop Apps (WPF, MAUI)", "Cloud Services (Azure)", "Mobile Apps (Xamarin/MAUI)", "Web APIs & Microservices", "Windows System Administration"],
    ecosystem: {
      compilers: ["Roslyn (compiler)", ".NET SDK", "Mono (cross-platform)"],
      tools: ["Visual Studio (IDE)", "VS Code + C# Dev Kit", "NuGet (packages)", "dotnet CLI", "Azure DevOps"],
      frameworks: ["ASP.NET Core (web)", "Entity Framework (ORM)", "Blazor (web UI)", "MAUI (cross-platform mobile)", "Unity (games)", "WPF/WinForms (desktop)"]
    }
  },

  // ==================== GO ====================
  {
    id: "go",
    name: "Go (Golang)",
    year: 2009,
    creator: "Robert Griesemer, Rob Pike, Ken Thompson (Google)",
    paradigm: "Procedural / Concurrent",
    typed: "Statically typed",
    compiled: true,
    color: "#00ADD8",
    icon: "Go",
    tagline: "Simple, fast, concurrent",
    history: {
      title: "History of Go",
      content: `Go was created at Google in 2009 by Robert Griesemer, Rob Pike, and Ken Thompson — the latter two being Unix legends. The language was born from frustration with C++ compilation times and the complexity of large-scale software development at Google.

Go 1.0 (2012) promised backward compatibility forever, and has kept that promise. The language deliberately stays simple — no generics until Go 1.18 (2022), no exceptions (use errors), no inheritance (use composition).

Go's killer feature is goroutines — lightweight concurrent functions that make writing parallel code trivial. Combined with fast compilation, a garbage collector, and a standard library that includes a web server, Go became the language of choice for cloud infrastructure: Docker, Kubernetes, Terraform, and Prometheus are all written in Go.`
    },
    advantages: [
      { title: "Concurrency Made Easy", desc: "Goroutines (lightweight threads) and channels make writing concurrent and parallel code straightforward. A goroutine uses ~2KB of stack vs 1MB for an OS thread." },
      { title: "Fast Compilation", desc: "Go compiles large projects in seconds. Even Google-scale codebases compile in under a minute, enabling rapid development cycles." },
      { title: "Simple & Readable", desc: "Go has only 25 keywords and deliberately avoids complex features. The gofmt tool enforces a single formatting style — all Go code looks the same." },
      { title: "Great Standard Library", desc: "Go's stdlib includes HTTP servers, JSON parsing, cryptography, testing, and more — you can build production services without any third-party packages." },
      { title: "Fast Startup & Low Memory", desc: "Go binaries start instantly and use minimal memory, making them ideal for containers, CLI tools, and microservices." },
      { title: "Cloud Infrastructure Language", desc: "Docker, Kubernetes, Terraform, Prometheus, and etcd are all written in Go — learning Go gives you access to the cloud-native ecosystem." }
    ],
    security: {
      title: "Security in Go",
      features: [
        { feature: "Memory Safety", desc: "Go's garbage collector eliminates use-after-free, double-free, and most buffer overflow vulnerabilities. Bounds checking prevents out-of-range access.", risk: "LOW" },
        { feature: "Race Condition Detection", desc: "Go includes a built-in race detector (-race flag) that identifies data races at runtime during testing.", risk: "MEDIUM" },
        { feature: "SQL Injection", desc: "Go's database/sql package supports parameterized queries. Never use fmt.Sprintf to build SQL queries.", risk: "HIGH" },
        { feature: "Input Validation", desc: "Go doesn't validate input automatically. Use libraries like go-playground/validator for struct validation, and sanitize HTTP inputs manually.", risk: "MEDIUM" },
        { feature: "Dependency Confusion", desc: "Go modules can reference private repositories. Ensure go.sum is committed and use GONOSUMCHECK/GONOSUMDB for private modules.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Use parameterized SQL queries (never string formatting)",
        "Run tests with -race flag to catch data races",
        "Validate all HTTP inputs and use context for timeouts",
        "Keep Go and dependencies updated",
        "Use golang.org/x/crypto for cryptography (not custom implementations)",
        "Enable TLS for all network communication",
        "Use gosec for security static analysis"
      ]
    },
    basics: [
      { topic: "Variables & Types", content: "Go has short (:=) and long (var) declarations. Types are inferred. Go has no implicit type conversions — all conversions are explicit.", code: "name := \"Jay\"       // short declaration\nvar age int = 25     // explicit type\nvar price float64 = 19.99\nconst Pi = 3.14159\n\n// No implicit conversion:\n// var x int = 5.5  // ERROR" },
      { topic: "Functions & Multiple Returns", content: "Go functions can return multiple values, which is commonly used for (result, error) patterns.", code: "func divide(a, b float64) (float64, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nresult, err := divide(10, 3)" },
      { topic: "Structs & Methods", content: "Go uses structs instead of classes. Methods are functions with a receiver parameter. No inheritance — use composition.", code: "type Car struct {\n    Brand string\n    Speed  int\n}\n\nfunc (c *Car) Drive() {\n    c.Speed += 10\n    fmt.Printf(\"%s going %d mph\\n\", c.Brand, c.Speed)\n}\n\ncar := &Car{Brand: \"Toyota\"}\ncar.Drive()" },
      { topic: "Goroutines & Channels", content: "Goroutines are lightweight concurrent functions. Channels communicate between goroutines safely.", code: "go func() {\n    fmt.Println(\"Running in goroutine!\")\n}()\n\nch := make(chan string)\ngo func() {\n    ch <- \"hello from goroutine\"\n}()\nmsg := <-ch  // receive" },
      { topic: "Interfaces", content: "Go interfaces are satisfied implicitly — no 'implements' keyword needed. Any type with the right methods satisfies the interface.", code: "type Writer interface {\n    Write([]byte) (int, error)\n}\n\n// *File automatically implements Writer\n// because it has a Write method\nfunc SaveData(w Writer, data []byte) {\n    w.Write(data)\n}" },
      { topic: "Error Handling", content: "Go uses explicit error returns instead of exceptions. Check errors immediately after the call.", code: "file, err := os.Open(\"data.txt\")\nif err != nil {\n    log.Fatal(err)\n}\ndefer file.Close()" },
      { topic: "Slices & Maps", content: "Slices are dynamic arrays (more flexible than arrays). Maps are key-value hash tables.", code: "nums := []int{1, 2, 3}\nnums = append(nums, 4, 5)\n\nscores := map[string]int{\n    \"Jay\": 95,\n    \"Sam\": 87,\n}\nscores[\"Mia\"] = 92" },
      { topic: "Packages & Imports", content: "Go code is organized into packages. Import paths include the module path. Unexported names start with lowercase.", code: "package main\n\nimport (\n    \"fmt\"\n    \"math/rand\"\n    \"myapp/utils\"  // custom package\n)\n\nfunc main() {\n    fmt.Println(rand.Intn(100))\n}" }
    ],
    useCases: ["Cloud Infrastructure (Docker, Kubernetes)", "CLI Tools & DevOps", "Microservices & APIs", "Network Servers & Proxies", "Database Engines", "Distributed Systems", "Embedded Systems"],
    ecosystem: {
      compilers: ["go build (standard)", "tinygo (embedded)"],
      tools: ["go fmt (formatter)", "go test (testing)", "gopls (LSP)", "golangci-lint (linting)", "Delve (debugger)"],
      frameworks: ["Gin (web)", "Echo (web)", "Fiber (web)", "gRPC-Go", "GORM (ORM)", "Cobra (CLI)"]
    }
  },

  // ==================== RUST ====================
  {
    id: "rust",
    name: "Rust",
    year: 2010,
    creator: "Graydon Hoare (Mozilla)",
    paradigm: "Multi-paradigm (Procedural, Functional, Concurrent)",
    typed: "Statically typed",
    compiled: true,
    color: "#CE412B",
    icon: "Rs",
    tagline: "Safe, fast, concurrent",
    history: {
      title: "History of Rust",
      content: `Rust was created by Graydon Hoare at Mozilla in 2010, first released in 2015. The name comes from the "rust" fungus that is robust and cross-platform. Mozilla needed a language that was as fast as C++ but memory-safe, for building their next-generation browser engine (Servo).

Rust's key innovation is the ownership system — a set of rules checked at compile time that ensures memory safety without a garbage collector. This eliminates data races, null pointer dereferences, and dangling pointers at compile time.

Rust has been the "most loved language" in Stack Overflow surveys for 7+ consecutive years. In 2022, the Linux kernel officially accepted Rust as a second language. Microsoft, Google, and Amazon are adopting Rust for critical infrastructure.`
    },
    advantages: [
      { title: "Memory Safety Without GC", desc: "Rust's ownership system prevents memory bugs at compile time — no garbage collector needed. Zero-cost safety that's as fast as C/C++." },
      { title: "Fearless Concurrency", desc: "The type system prevents data races at compile time. If your code compiles, it's free of data race conditions — a guarantee no other mainstream language offers." },
      { title: "No Null, No Segfaults", desc: "Rust replaces null with Option<T> — you must explicitly handle the case where a value is absent. No more null pointer exceptions." },
      { title: "Amazing Error Messages", desc: "Rust's compiler provides incredibly helpful error messages with suggestions, making the learning curve gentler than expected." },
      { title: "Zero-Cost Abstractions", desc: "High-level features (iterators, closures, generics) compile to code as efficient as hand-written low-level code." },
      { title: "Growing Ecosystem", desc: "Cargo (package manager) is excellent. Crates.io has 140k+ packages. Rust is used in Linux, Android, Windows, AWS, and Cloudflare." }
    ],
    security: {
      title: "Security in Rust",
      features: [
        { feature: "Memory Safety by Default", desc: "The borrow checker eliminates use-after-free, double-free, buffer overflows, and null pointer dereferences at compile time. These classes of bugs simply cannot exist in safe Rust.", risk: "LOW" },
        { feature: "Data Race Prevention", desc: "Rust's ownership system prevents data races at compile time. If two threads can access the same data, the compiler enforces synchronization.", risk: "LOW" },
        { feature: "unsafe Code", desc: "Rust allows unsafe blocks for FFI and low-level operations. Audit unsafe code carefully — it bypasses the borrow checker's guarantees.", risk: "MEDIUM" },
        { feature: "Dependency Supply Chain", desc: "Cargo.lock pins dependency versions. Use cargo-audit to scan for known vulnerabilities in dependencies.", risk: "MEDIUM" },
        { feature: "Integer Overflow", desc: "In debug mode, integer overflow panics. In release mode, it wraps (like C). Use checked_add/saturating_add for safe arithmetic.", risk: "LOW" }
      ],
      bestPractices: [
        "Minimize unsafe blocks — wrap them in safe abstractions",
        "Use cargo-audit to scan dependencies for vulnerabilities",
        "Prefer Result<T, E> over panic for error handling",
        "Use clippy for linting and best practices",
        "Pin dependencies with Cargo.lock for reproducible builds",
        "Use checked arithmetic for untrusted input",
        "Audit any crate with unsafe code in your dependency tree"
      ]
    },
    basics: [
      { topic: "Ownership & Borrowing", content: "Every value has one owner. You can borrow (&T for shared, &mut T for exclusive) but ownership rules prevent double-frees and use-after-free.", code: "let s1 = String::from(\"hello\");\nlet s2 = s1;  // s1 moved to s2\n// println!(\"{}\", s1);  // ERROR: s1 moved\n\nlet s3 = String::from(\"world\");\nlet r = &s3;  // borrow (shared)\nprintln!(\"{}\", r);  // OK" },
      { topic: "Option & Result Types", content: "Option<T> replaces null. Result<T, E> replaces exceptions. You must explicitly handle both cases.", code: "let maybe: Option<i32> = Some(42);\nlet none: Option<i32> = None;\n\nmatch maybe {\n    Some(val) => println!(\"Found: {}\", val),\n    None => println!(\"Nothing\"),\n}\n\n// or use unwrap_or:\nlet v = none.unwrap_or(0);  // 0" },
      { topic: "Structs & Enums", content: "Rust has product types (structs) and sum types (enums). Enums can hold data — they're like tagged unions.", code: "struct Point {\n    x: f64,\n    y: f64,\n}\n\nenum Shape {\n    Circle(f64),           // radius\n    Rectangle(f64, f64),   // width, height\n}\n\nlet s = Shape::Circle(5.0);" },
      { topic: "Pattern Matching", content: "match expressions exhaustively check all possibilities. Combined with enums, this is extremely powerful.", code: "fn describe(shape: &Shape) -> String {\n    match shape {\n        Shape::Circle(r) =>\n            format!(\"Circle with radius {}\", r),\n        Shape::Rectangle(w, h) =>\n            format!(\"Rectangle {}x{}\", w, h),\n    }\n}" },
      { topic: "Traits", content: "Traits define shared behavior (like interfaces). They support default implementations and can be implemented for any type.", code: "trait Drawable {\n    fn draw(&self);\n    fn area(&self) -> f64;\n}\n\nimpl Drawable for Circle {\n    fn draw(&self) { /* ... */ }\n    fn area(&self) -> f64 {\n        std::f64::consts::PI * self.r * self.r\n    }\n}" },
      { topic: "Error Handling", content: "Use ? operator to propagate errors. Result<T, E> is returned from functions that can fail.", code: "use std::fs;\n\nfn read_file(path: &str) -> Result<String, io::Error> {\n    let content = fs::read_to_string(path)?;\n    Ok(content)\n}\n\n// ? automatically returns Err on failure" },
      { topic: "Lifetimes", content: "Lifetimes ensure references don't outlive the data they point to. The compiler usually infers them.", code: "fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {\n    if x.len() > y.len() { x } else { y }\n}\n\n// 'a means the return value lives\n// as long as both inputs" },
      { topic: "Closures & Iterators", content: "Closures capture variables from their environment. Iterators chain operations like map, filter, and fold.", code: "let nums = vec![1, 2, 3, 4, 5];\nlet sum: i32 = nums.iter()\n    .filter(|&&x| x % 2 == 0)\n    .map(|&x| x * x)\n    .sum();\n// sum = 4 + 16 = 20" }
    ],
    useCases: ["Systems Programming (OS, drivers)", "WebAssembly (WASM)", "CLI Tools (ripgrep, bat, fd)", "Cloud Infrastructure (Firecracker)", "Game Development (Bevy)", "Embedded Systems", "Cryptocurrency & Blockchain"],
    ecosystem: {
      compilers: ["rustc (official)", "MIRI (interpreter for UB detection)"],
      tools: ["Cargo (build + packages)", "rustfmt (formatter)", "clippy (linter)", "rust-analyzer (LSP)", "cargo-audit (security)"],
      frameworks: ["Actix Web (web)", "Axum (web)", "Tokio (async runtime)", "Bevy (games)", "Diesel/SQLx (ORM)", "Tauri (desktop)"]
    }
  },

  // ==================== SWIFT ====================
  {
    id: "swift",
    name: "Swift",
    year: 2014,
    creator: "Chris Lattner (Apple)",
    paradigm: "Multi-paradigm (Object-Oriented, Functional, Protocol-Oriented)",
    typed: "Statically typed",
    compiled: true,
    color: "#FA7343",
    icon: "Sw",
    tagline: "Safe, fast, and expressive",
    history: {
      title: "History of Swift",
      content: `Swift was created by Chris Lattner at Apple, announced at WWDC 2014 and released as open source in 2015. It was designed to replace Objective-C, which had been Apple's primary language since the 1980s, while fixing its complexity and safety issues.

Swift 2.0 (2015) added error handling with do/try/catch. Swift 3.0 (2016) cleaned up the API naming conventions. Swift 5.0 (2019) stabilized the ABI for binary compatibility.

Swift is now the primary language for iOS, macOS, watchOS, and tvOS development. With Swift on the server (Vapor framework) and Swift for TensorFlow, Apple is positioning it as a general-purpose language.`
    },
    advantages: [
      { title: "Apple Ecosystem", desc: "Swift is THE language for iOS, macOS, watchOS, and tvOS. With 2 billion+ Apple devices, the app market is enormous." },
      { title: "Safety by Design", desc: "Optionals prevent null crashes. Type safety catches errors at compile time. Swift apps crash less than Objective-C apps." },
      { title: "Modern Syntax", desc: "Clean, concise syntax inspired by Python and Rust. Type inference reduces boilerplate while maintaining clarity." },
      { title: "Performance", desc: "Swift is as fast as C++ for many operations. The compiler optimizes aggressively, and ARC (Automatic Reference Counting) keeps memory usage low." },
      { title: "Open Source", desc: "Swift is fully open source with a Linux port. The community contributes packages via Swift Package Manager." },
      { title: "Playgrounds", desc: "Swift Playgrounds let students learn coding on iPad with instant visual feedback — making it one of the best languages for beginners." }
    ],
    security: {
      title: "Security in Swift",
      features: [
        { feature: "Null Safety (Optionals)", desc: "Swift's Option<T> type eliminates null pointer crashes — the most common source of app crashes in other languages.", risk: "LOW" },
        { feature: "Memory Safety", desc: "Automatic Reference Counting (ARC) prevents memory leaks. Value types (structs) are copied, not referenced, reducing accidental mutation.", risk: "LOW" },
        { feature: "No Implicit Type Conversion", desc: "Swift doesn't allow implicit type conversions, preventing subtle type-related bugs.", risk: "LOW" },
        { feature: "Secure Coding Guidelines", desc: "Apple provides strict secure coding guidelines for Swift, including input validation, encryption, and keychain usage.", risk: "MEDIUM" },
        { feature: "Common Crypto & Security Framework", desc: "Swift integrates with Apple's Security framework for keychain, certificates, and encryption — well-audited and maintained.", risk: "LOW" }
      ],
      bestPractices: [
        "Always use optionals — never force-unwrap (!) in production code",
        "Use guard statements for early exits and validation",
        "Prefer value types (structs) over reference types (classes)",
        "Use Keychain for sensitive data storage, never UserDefaults",
        "Validate all user input at app boundaries",
        "Use Apple's CryptoKit for encryption",
        "Enable App Transport Security (ATS) for network requests"
      ]
    },
    basics: [
      { topic: "Variables & Constants", content: "let for constants (immutable), var for variables (mutable). Type inference works automatically.", code: "let name = \"Jay\"      // constant\nvar age = 25            // variable\nage = 26                // OK\n// name = \"Sam\"        // ERROR: constant\nlet pi: Double = 3.14159  // explicit type" },
      { topic: "Optionals", content: "Optionals handle missing values safely. Use ? for optional types, ! to force-unwrap (risky), and ?? for default values.", code: "let maybe: String? = nil\nlet definitely: String = maybe ?? \"default\"\n\nif let value = maybe {\n    print(value)\n} else {\n    print(\"nil\")\n}\n\n// guard for early exit:\nguard let name = maybe else { return }" },
      { topic: "Functions & Closures", content: "Swift functions use func keyword. Closures are inline anonymous functions with concise syntax.", code: "func add(_ a: Int, _ b: Int) -> Int {\n    return a + b\n}\n\nlet numbers = [3, 1, 4, 1, 5]\nlet sorted = numbers.sorted { $0 < $1 }" },
      { topic: "Structs & Classes", content: "Swift prefers structs (value types) over classes (reference types). Structs get automatic memberwise initializers.", code: "struct Point {\n    var x: Double\n    var y: Double\n}\nlet p = Point(x: 1.0, y: 2.0)\n\nclass Car {\n    var brand: String\n    init(brand: String) {\n        self.brand = brand\n    }\n}" },
      { topic: "Enums with Associated Values", content: "Swift enums can hold associated data and have methods — far more powerful than C/Java enums.", code: "enum NetworkError {\n    case timeout\n    case notFound(Int)  // status code\n    case unknown(String)\n}\n\nlet err = NetworkError.notFound(404)\nswitch err {\ncase .notFound(let code):\n    print(\"Error: \\(code)\")\ndefault:\n    break\n}" },
      { topic: "Protocols", content: "Protocols define requirements that types can adopt. Swift uses protocols instead of traditional inheritance.", code: "protocol Drawable {\n    func draw()\n}\n\nstruct Circle: Drawable {\n    var radius: Double\n    func draw() {\n        print(\"Drawing circle\")\n    }\n}" },
      { topic: "Error Handling", content: "Swift uses do/try/catch for error handling. Errors are enum values conforming to the Error protocol.", code: "enum LoginError: Error {\n    case invalidPassword\n    case userNotFound\n}\n\nfunc login(user: String, pass: String) throws -> Bool {\n    guard pass == \"secret\" else {\n        throw LoginError.invalidPassword\n    }\n    return true\n}\n\nlet result = try? login(user: \"jay\", pass: \"wrong\")" },
      { topic: "Optionals & Nil Coalescing", content: "Nil coalescing (??) provides default values. Optional chaining (?) safely accesses nested properties.", code: "let name: String? = nil\nlet display = name ?? \"Anonymous\"\n\nstruct User { var profile: Profile? }\nstruct Profile { var bio: String }\n\nlet user = User(profile: nil)\nlet bio = user.profile?.bio ?? \"No bio\"" }
    ],
    useCases: ["iOS App Development", "macOS App Development", "watchOS & tvOS Apps", "Server-Side Swift (Vapor)", "Swift Playgrounds (Education)", "AR/VR Experiences (ARKit)", "Core ML (Machine Learning on Device)"],
    ecosystem: {
      compilers: ["swiftc (official)", "Swift Compiler (Xcode)"],
      tools: ["Xcode (IDE)", "Swift Package Manager", "SwiftLint (linting)", "SwiftFormat (formatter)", "Instruments (profiling)"],
      frameworks: ["UIKit/SwiftUI (iOS/macOS)", "Vapor (server-side)", "ARKit (augmented reality)", "CoreML (machine learning)", "Combine (reactive)"]
    }
  },

  // ==================== KOTLIN ====================
  {
    id: "kotlin",
    name: "Kotlin",
    year: 2011,
    creator: "JetBrains",
    paradigm: "Multi-paradigm (Object-Oriented, Functional)",
    typed: "Statically typed",
    compiled: true,
    color: "#7F52FF",
    icon: "Kt",
    tagline: "Modern, concise, safe",
    history: {
      title: "History of Kotlin",
      content: `Kotlin was developed by JetBrains, first released in 2011 and officially supported by Google for Android in 2017. It was designed to be a better Java — fixing Java's verbosity, null safety issues, and lack of modern language features.

Kotlin is fully interoperable with Java — existing Java libraries and frameworks work seamlessly. In 2019, Google declared Kotlin the preferred language for Android development, and by 2024, over 95% of new Android apps are written in Kotlin.

Kotlin also runs on the server (Ktor framework), in the browser (Kotlin/JS), and compiles to native code (Kotlin/Native). Kotlin Multiplatform enables sharing code across Android, iOS, web, and desktop.`
    },
    advantages: [
      { title: "Java Interoperability", desc: "Kotlin is 100% compatible with Java. You can call Java from Kotlin and vice versa, making migration gradual and painless." },
      { title: "Null Safety", desc: "Kotlin's type system distinguishes nullable (String?) from non-null (String) types, eliminating the 'billion dollar mistake' of null pointer exceptions." },
      { title: "Concise Syntax", desc: "Kotlin reduces boilerplate significantly: data classes, extension functions, smart casts, and type inference mean less code for the same functionality." },
      { title: "Android Preferred Language", desc: "Google officially recommends Kotlin for Android. New Jetpack libraries, samples, and documentation are Kotlin-first." },
      { title: "Coroutines", desc: "Kotlin's coroutines make asynchronous code as readable as synchronous code, without the callback hell or complex thread management." },
      { title: "Multiplatform", desc: "Kotlin Multiplatform shares business logic across Android, iOS, web, and desktop — one codebase for all platforms." }
    ],
    security: {
      title: "Security in Kotlin",
      features: [
        { feature: "Null Safety", desc: "Kotlin's compiler enforces null checks at compile time. The ?. operator safely chains calls on nullable types, and !! throws a descriptive exception.", risk: "LOW" },
        { feature: "Immutability by Default", desc: "val declarations are immutable. Kotlin encourages immutable data, reducing accidental state mutation bugs.", risk: "LOW" },
        { feature: "Coroutines & Cancellation", desc: "Kotlin coroutines support structured concurrency with automatic cancellation, preventing leaked background tasks.", risk: "LOW" },
        { feature: "Same JVM Vulnerabilities", desc: "Kotlin compiles to JVM bytecode, so Java security concerns (deserialization, XXE, SQL injection) still apply if using Java libraries.", risk: "MEDIUM" },
        { feature: "Smart Casts", desc: "Kotlin automatically narrows types after checks, reducing casting errors and making type-based security checks more reliable.", risk: "LOW" }
      ],
      bestPractices: [
        "Use data classes for immutable value objects",
        "Prefer val over var — make things immutable",
        "Use safe calls (?.) instead of !! for nullable types",
        "Use sealed classes for restricted hierarchies",
        "Apply coroutines with structured concurrency",
        "Use Kotlin's DSL builders for type-safe configuration",
        "Keep Kotlin and AndroidX dependencies updated"
      ]
    },
    basics: [
      { topic: "Variables & Null Safety", content: "val for immutable, var for mutable. Type ? marks nullable. The compiler enforces null checks.", code: "val name = \"Jay\"       // immutable\nvar age = 25            // mutable\nval maybe: String? = null\n\nprintln(maybe?.length)   // safe call: null\nprintln(maybe ?: \"none\") // Elvis: \"none\"" },
      { topic: "Data Classes", content: "data class automatically generates equals(), hashCode(), toString(), copy(), and destructuring.", code: "data class User(\n    val name: String,\n    val age: Int\n)\n\nval user = User(\"Jay\", 20)\nval (name, age) = user  // destructuring\nval older = user.copy(age = 21)" },
      { topic: "Functions & Lambdas", content: "fun for functions. One-liners use =. Lambdas use {}. Extension functions add methods to existing types.", code: "fun add(a: Int, b: Int) = a + b\n\nval multiply = { a: Int, b: Int -> a * b }\n\n// Extension function:\nfun String.isEmail() = contains(\"@\")\n\nprintln(\"test@email.com\".isEmail())  // true" },
      { topic: "Collections", content: "Kotlin has rich collection operations: map, filter, reduce, groupBy, and more — all chainable.", code: "val nums = listOf(1, 2, 3, 4, 5)\nval evens = nums.filter { it % 2 == 0 }\nval doubled = nums.map { it * 2 }\nval sum = nums.reduce { acc, n -> acc + n }\n\nval grouped = nums.groupBy {\n    if (it % 2 == 0) \"even\" else \"odd\"\n}" },
      { topic: "Sealed Classes", content: "Sealed classes restrict inheritance to a fixed set of subtypes — perfect for representing state machines.", code: "sealed class Result {\n    data class Success(val data: String) : Result()\n    data class Error(val msg: String) : Result()\n    object Loading : Result()\n}\n\nwhen (val r = loadData()) {\n    is Result.Success -> show(r.data)\n    is Result.Error -> showError(r.msg)\n    Result.Loading -> showSpinner()\n}" },
      { topic: "Coroutines", content: "Coroutines enable async code that looks synchronous. launch starts a coroutine, suspend functions pause without blocking.", code: "import kotlinx.coroutines.*\n\nsuspend fun fetchUser(): User {\n    delay(1000)  // non-blocking\n    return User(\"Jay\", 20)\n}\n\nrunBlocking {\n    val user = fetchUser()\n    println(user)\n}" },
      { topic: "Smart Casts", content: "After a type check, Kotlin automatically casts without explicit 'as' keyword.", code: "fun process(value: Any) {\n    if (value is String) {\n        // value is automatically String here\n        println(value.uppercase())\n    }\n    when (value) {\n        is Int -> println(value + 1)\n        is String -> println(value.length)\n    }\n}" },
      { topic: "Scope Functions", content: "let, run, with, apply, and also provide convenient ways to execute code blocks on objects.", code: "data class Config(\n    var host: String = \"\",\n    var port: Int = 0\n)\n\nval config = Config().apply {\n    host = \"localhost\"\n    port = 8080\n}\n\nval greeting = config.let {\n    \"Server: ${it.host}:${it.port}\"\n}" }
    ],
    useCases: ["Android App Development", "Server-Side (Ktor, Spring Boot)", "Multiplatform Apps (KMP)", "Web Development (Kotlin/JS)", "Data Science (Kotlin Notebook)", "Gradle Build Scripts", "Enterprise Java Migration"],
    ecosystem: {
      compilers: ["kotlinc (official)", "Kotlin/JVM", "Kotlin/JS", "Kotlin/Native"],
      tools: ["IntelliJ IDEA (IDE)", "Android Studio", "Gradle (build)", "ktlint (formatter)", "Detekt (static analysis)"],
      frameworks: ["Ktor (web framework)", "Spring Boot (Java interop)", "Jetpack Compose (Android UI)", "Exposed (ORM)", "Kotlin Coroutines"]
    }
  },

  // ==================== PHP ====================
  {
    id: "php",
    name: "PHP",
    year: 1995,
    creator: "Rasmus Lerdorf",
    paradigm: "Multi-paradigm (Procedural, Object-Oriented, Functional)",
    typed: "Dynamically typed",
    compiled: false,
    color: "#777BB4",
    icon: "PhP",
    tagline: "The web's original scripting language",
    history: {
      title: "History of PHP",
      content: `PHP was created by Rasmus Lerdorf in 1995 as "Personal Home Page" tools — a set of CGI scripts for tracking visits to his online resume. It evolved into PHP/FI, then PHP 3 (1998) with extensible syntax, and PHP 4 (2000) with the Zend engine.

PHP 5 (2004) brought proper OOP with classes, interfaces, and exceptions. PHP 7 (2015) doubled performance and reduced memory usage. PHP 8 (2020) added JIT compilation, union types, and attributes.

PHP powers approximately 77% of all websites with known server-side languages — including WordPress (43% of the web), Facebook, Wikipedia, and Slack. Despite criticism of its older versions, modern PHP (7/8) is fast, well-typed, and productive.`
    },
    advantages: [
      { title: "Web-Native", desc: "PHP was designed for the web. Embedding HTML, session management, form handling, and database connectivity are built-in from day one." },
      { title: "WordPress & CMS Ecosystem", desc: "WordPress, Drupal, Joomla, and Magento are all PHP-based. This gives PHP access to an enormous ecosystem of themes, plugins, and hosting." },
      { title: "Easy Deployment", desc: "PHP runs on almost any web hosting service — shared hosting, VPS, or cloud. Just upload files and it works." },
      { title: "Modern Performance", desc: "PHP 8 with OPcache and JIT compilation delivers performance comparable to Node.js and Python for web workloads." },
      { title: "Large Developer Pool", desc: "Millions of PHP developers worldwide. Easy to hire, easy to find tutorials, easy to get help." },
      { title: "Framework Maturity", desc: "Laravel and Symfony are world-class frameworks with elegant syntax,ORM, authentication, and testing built in." }
    ],
    security: {
      title: "Security in PHP",
      features: [
        { feature: "SQL Injection", desc: "PHP's mysql_* functions were notoriously insecure. Always use PDO with prepared statements or Laravel's Eloquent ORM.", risk: "HIGH" },
        { feature: "Cross-Site Scripting (XSS)", desc: "Use htmlspecialchars() to escape output, or use a framework like Laravel that auto-escapes by default.", risk: "HIGH" },
        { feature: "File Upload Vulnerabilities", desc: "Never trust user-uploaded filenames or types. Validate extensions, scan for malware, and store outside webroot.", risk: "HIGH" },
        { feature: "Remote Code Execution", desc: "eval(), system(), exec() with user input = remote code execution. Never use these with unsanitized data.", risk: "CRITICAL" },
        { feature: "Session Hijacking", desc: "Use secure session settings: httponly cookies, secure flag, session regeneration after login, and SameSite attribute.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Always use PDO with prepared statements for SQL",
        "Escape all output with htmlspecialchars() or use Laravel",
        "Validate and sanitize ALL user input with filter_var()",
        "Never use eval(), system(), or exec() with user input",
        "Use HTTPS and secure session settings",
        "Keep PHP version and Composer packages updated",
        "Use CSRF tokens on all forms (Laravel includes this)"
      ]
    },
    basics: [
      { topic: "Variables & Types", content: "Variables start with $. PHP is dynamically typed with 8 types: int, float, string, bool, array, object, null, resource.", code: "$name = \"Jay\";\n$age = 25;\n$price = 19.99;\n$active = true;\n$nothing = null;\n\n$arr = [1, 2, 3];  // array\n$assoc = [\"name\" => \"Jay\", \"age\" => 20];" },
      { topic: "String Handling", content: "Double-quoted strings interpolate variables. Single-quoted strings are literal. Heredoc for multi-line.", code: "$name = \"Jay\";\n$greeting = \"Hello, $name!\";     // interpolate\n$literal = 'Hello, $name!';       // literal\n\n// Heredoc:\n$html = <<<HTML\n<p>Hello, $name</p>\nHTML;" },
      { topic: "Arrays & Associative Arrays", content: "PHP arrays are ordered maps — they work as lists, dictionaries, and even stacks.", code: "$fruits = [\"apple\", \"banana\", \"cherry\"];\n$fruits[] = \"date\";  // append\n\n$person = [\n    \"name\" => \"Jay\",\n    \"age\" => 20\n];\n\necho $person[\"name\"];  // Jay\nforeach ($fruits as $f) echo $f;" },
      { topic: "Functions", content: "Functions use function keyword. PHP has 1000+ built-in functions. Type hints are optional but recommended.", code: "function add(int $a, int $b): int {\n    return $a + $b;\n}\n\nfunction greet(string $name = \"World\"): string {\n    return \"Hello, $name!\";\n}\n\necho greet();       // Hello, World!\necho greet(\"Jay\");  // Hello, Jay!" },
      { topic: "Classes & OOP", content: "PHP 5+ supports full OOP: classes, inheritance, interfaces, traits, and abstract classes.", code: "class Car {\n    public string $brand;\n    \n    public function __construct(string $brand) {\n        $this->brand = $brand;\n    }\n    \n    public function drive(): void {\n        echo \"$this->brand is moving!\";\n    }\n}\n\n$car = new Car(\"Toyota\");" },
      { topic: "Error Handling", content: "PHP 7+ uses Throwable interface with Error and Exception classes. try/catch/finally works like other languages.", code: "try {\n    $data = json_decode($input, true);\n    if ($data === null) {\n        throw new \\Exception(\"Invalid JSON\");\n    }\n} catch (\\Exception $e) {\n    echo \"Error: \" . $e->getMessage();\n} finally {\n    // cleanup\n}" },
      { topic: "Superglobals", content: "PHP has built-in superglobal arrays for request data, sessions, and server info.", code: "// Form data ($_GET, $_POST, $_REQUEST)\n$name = $_POST[\"name\"] ?? \"\";\n\n// Server info\n$ua = $_SERVER[\"HTTP_USER_AGENT\"];\n\n// Sessions\nsession_start();\n$_SESSION[\"user\"] = \"Jay\";\n\necho $_SESSION[\"user\"];" },
      { topic: "Include & Require", content: "PHP loads other files with include/require. Use require_once to avoid redefinition errors.", code: "// config.php\n<?php\n$db_host = \"localhost\";\n$db_name = \"myapp\";\n?>\n\n// index.php\n<?php\nrequire_once \"config.php\";\necho \"Connecting to $db_host\";\n?>" }
    ],
    useCases: ["WordPress & CMS Development", "Web Applications (Laravel, Symfony)", "E-Commerce (WooCommerce, Magento)", "APIs & REST Services", "Server-Side Rendering", "Legacy Enterprise Systems", "Rapid Prototyping"],
    ecosystem: {
      interpreters: ["PHP-FPM", "PHP CLI", "HHVM (Facebook, legacy)"],
      tools: ["Composer (packages)", "PHPUnit (testing)", "PHP-CS-Fixer (formatting)", "PHPStan (static analysis)", "Xdebug (debugger)"],
      frameworks: ["Laravel (full-stack)", "Symfony (enterprise)", "CodeIgniter (lightweight)", "CakePHP", "Slim (micro-framework)", "WordPress (CMS)"]
    }
  },

  // ==================== RUBY ====================
  {
    id: "ruby",
    name: "Ruby",
    year: 1995,
    creator: "Yukihiro Matsumoto",
    paradigm: "Multi-paradigm (Object-Oriented, Functional, Imperative)",
    typed: "Dynamically typed",
    compiled: false,
    color: "#CC342D",
    icon: "Rb",
    tagline: "A programmer's best friend",
    history: {
      title: "History of Ruby",
      content: `Ruby was created by Yukihiro "Matz" Matsumoto in Japan, released in 1995. Matz wanted a language that was both powerful and pleasant to use, inspired by Perl, Smalltalk, Eiffel, Ada, and Lisp. He famously said he designed Ruby to make programmers happy.

Ruby gained international popularity with the Ruby on Rails framework (2004), created by David Heinemeier Hansson. Rails pioneered conventions over configuration, RESTful design, and the MVC pattern for web development, making Ruby the go-to language for startups.

Ruby 1.9 (2007) significantly improved performance. Ruby 3.0 (2020) aimed to be 3x faster than Ruby 2.0. Ruby 3.1+ added YJIT (Yet another JIT), making it competitive with Python and JavaScript in many benchmarks.`
    },
    advantages: [
      { title: "Developer Happiness", desc: "Ruby was designed to be fun and expressive. Methods like map, select, and inject make code read like natural language." },
      { title: "Rails Framework", desc: "Ruby on Rails is one of the most productive web frameworks ever created. Startups like GitHub, Shopify, and Basecamp were built on Rails." },
      { title: "Convention Over Configuration", desc: "Rails eliminates boilerplate with sensible defaults — database tables map to models, routes map to controllers, no XML configuration needed." },
      { title: "DSL-Friendly", desc: "Ruby's flexible syntax lets you create domain-specific languages. RSpec, Capistrano, and ActiveRecord are all Ruby DSLs in action." },
      { title: "Gems Ecosystem", desc: "RubyGems.org hosts 170k+ packages. Bundler manages dependencies cleanly. Authentication, payment, and deployment gems exist for every need." },
      { title: "Strong Testing Culture", desc: "The Ruby community pioneered test-driven development. RSpec and Minitest are excellent testing frameworks." }
    ],
    security: {
      title: "Security in Ruby",
      features: [
        { feature: "SQL Injection", desc: "ActiveRecord provides parameterized queries by default. Never use string interpolation in SQL — use where() with hash conditions.", risk: "HIGH" },
        { feature: "Mass Assignment", desc: "Rails' strong parameters require explicitly permitting attributes, preventing attackers from setting unintended fields.", risk: "HIGH" },
        { feature: "Cross-Site Scripting", desc: "Rails auto-escapes HTML output by default. Use raw() or html_safe() cautiously — they bypass escaping.", risk: "MEDIUM" },
        { feature: "Deserialization Attacks", desc: "Marshal.load() on untrusted data can execute arbitrary code. Use JSON for data interchange. Never use YAML.load() on untrusted input.", risk: "HIGH" },
        { feature: "Dependency Vulnerabilities", desc: "Use bundle audit (bundler-audit) to scan gems for known CVEs. Keep gems and Ruby version updated.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Use ActiveRecord queries (never raw SQL with interpolation)",
        "Enable Rails' CSRF protection (default)",
        "Use strong_parameters for all controllers",
        "Escape all output — never use raw() on user content",
        "Run bundle audit to check for gem vulnerabilities",
        "Use Rails' built-in security headers (SecureHeaders gem)",
        "Keep Ruby and all gems updated"
      ]
    },
    basics: [
      { topic: "Everything is an Object", content: "In Ruby, literally everything is an object — including numbers, strings, and nil. Methods are called with parentheses.", code: "5.times { puts \"Hello\" }\n\"hello\".upcase     # \"HELLO\"\n42.even?            # true\nnil.nil?            # true\n[3,1,2].sort       # [1, 2, 3]" },
      { topic: "Variables & Symbols", content: "No type declarations. Symbols (:name) are immutable, interned strings — used as hash keys and identifiers.", code: "name = \"Jay\"\nage = 25\npi = 3.14\n\n:username  # symbol (immutable)\n\nhash = { name: \"Jay\", age: 20 }\nputs hash[:name]  # Jay" },
      { topic: "Blocks & Procs", content: "Blocks (do...end or {}) are chunks of code passed to methods. Procs and Lambdas are block objects.", code: "[1, 2, 3].each do |num|\n  puts num * 2\nend\n\ndoubled = [1, 2, 3].map { |n| n * 2 }\nevens = [1, 2, 3, 4].select { |n| n.even? }" },
      { topic: "Classes & Modules", content: "Ruby uses classes for inheritance and modules for mixins (multiple inheritance alternative).", code: "class Animal\n  attr_reader :name\n  \n  def initialize(name)\n    @name = name\n  end\n  \n  def speak\n    \"...\"\n  end\nend\n\nclass Dog < Animal\n  def speak\n    \"Woof!\"\n  end\nend" },
      { topic: "ActiveRecord Basics", content: "Rails' ORM maps Ruby classes to database tables with zero SQL.", code: "class User < ApplicationRecord\n  has_many :posts\n  validates :email, presence: true\nend\n\nuser = User.create!(name: \"Jay\", email: \"j@x.com\")\nuser.posts.create!(title: \"Hello\")\n\nUser.where(name: \"Jay\").first.posts" },
      { topic: "Blocks & Iterators", content: "Ruby excels at iteration. Methods yield to blocks, enabling elegant data processing.", code: "users.each do |user|\n  puts user.name\nend\n\nnames = users.map(&:name)\nadults = users.select { |u| u.age >= 18 }\ntotal = orders.sum(&:amount)" },
      { topic: "Error Handling", content: "begin/rescue/ensure blocks handle exceptions. raise creates exceptions. Custom exceptions extend StandardError.", code: "begin\n  result = dangerous_operation\nrescue StandardError => e\n  puts \"Error: #{e.message}\"\nrescue Timeout::Error\n  puts \"Timed out\"\nensure\n  cleanup\nend" },
      { topic: "String Interpolation & Here-docs", content: "Ruby's #{} interpolation and multi-line heredocs make text manipulation elegant.", code: "name = \"Jay\"\ngreeting = \"Hello, #{name}!\"\n\nhtml = <<~HTML\n  <h1>Hello, #{name}</h1>\n  <p>Welcome to Ruby</p>\nHTML\n\nputs greeting" }
    ],
    useCases: ["Web Development (Ruby on Rails)", "Prototyping & Startups", "DevOps & Automation", "Static Site Generators (Jekyll)", "Data Processing & ETL", "Scripting & CLI Tools", "API Development"],
    ecosystem: {
      interpreters: ["CRuby/MRI (standard)", "JRuby (JVM)", "TruffleRuby (GraalVM)", "YJIT (JIT compiler)"],
      tools: ["Bundler (dependencies)", "Rake (tasks)", "RSpec (testing)", "RuboCop (linting)", "Rails Console (REPL)"],
      frameworks: ["Ruby on Rails (full-stack)", "Sinatra (micro-framework)", "Hanami (clean architecture)", "Jekyll (static sites)", "Sidekiq (background jobs)"]
    }
  },

  // ==================== R ====================
  {
    id: "r",
    name: "R",
    year: 1993,
    creator: "Ross Ihaka & Robert Gentleman (University of Auckland)",
    paradigm: "Functional, Imperative",
    typed: "Dynamically typed",
    compiled: false,
    color: "#276DC3",
    icon: "R",
    tagline: "Statistical computing and graphics",
    history: {
      title: "History of R",
      content: `R was created in 1993 by Ross Ihaka and Robert Gentleman at the University of Auckland, New Zealand. It was designed as an open-source implementation of the S language (created at Bell Labs in 1976), specifically for statistical computing and data analysis.

R gained popularity in academia and research due to its free availability, powerful statistical capabilities, and the Comprehensive R Archive Network (CRAN) — which now hosts 20,000+ packages.

R's ggplot2 package (2005) revolutionized data visualization with its grammar of graphics approach. Today, R is used alongside Python as the top language for data science, with strong adoption in biostatistics, finance, and social sciences.`
    },
    advantages: [
      { title: "Statistical Power", desc: "R was built for statistics. It has thousands of packages for every statistical method: regression, time series, Bayesian analysis, survival analysis, and more." },
      { title: "Data Visualization", desc: "ggplot2 is the gold standard for statistical graphics. R also offers plotly, lattice, and base graphics for any visualization need." },
      { title: "CRAN Package Repository", desc: "20,000+ packages on CRAN covering every statistical and data analysis task, with detailed documentation and vignettes." },
      { title: "R Markdown & Shiny", desc: "R Markdown creates reproducible reports (PDF, HTML, Word). Shiny builds interactive web dashboards from R code without HTML/JS." },
      { title: "Academic Standard", desc: "R is the standard language in many scientific fields. Journals, textbooks, and courses use R for examples and analysis." },
      { title: "Tidyverse Ecosystem", desc: "The Tidyverse (dplyr, tidyr, ggplot2, purrr) provides a consistent, elegant grammar for data manipulation and visualization." }
    ],
    security: {
      title: "Security in R",
      features: [
        { feature: "No Sandboxing", desc: "R scripts run with full user permissions. Malicious packages could access files, network, or system resources.", risk: "MEDIUM" },
        { feature: "Package Supply Chain", desc: "CRAN packages are peer-reviewed but not as rigorously audited as some languages. Use renv for reproducible environments.", risk: "MEDIUM" },
        { feature: "eval() and parse() Risks", desc: "eval() and parse() on untrusted strings can execute arbitrary code. Avoid dynamic code execution from user input.", risk: "HIGH" },
        { feature: "Data Exposure", desc: "R often handles sensitive research data. Ensure data is anonymized, encrypted, and access-controlled.", risk: "MEDIUM" },
        { feature: "Reproducibility Concerns", desc: "Non-reproducible results can be a form of 'statistical security risk.' Use set.seed(), renv, and R Markdown for reproducibility.", risk: "LOW" }
      ],
      bestPractices: [
        "Use renv for reproducible package environments",
        "Set random seeds for reproducible analysis",
        "Never eval() or parse() untrusted strings",
        "Anonymize sensitive data before analysis",
        "Use R Markdown for reproducible, auditable reports",
        "Keep R and all packages updated",
        "Validate package sources before installing from GitHub"
      ]
    },
    basics: [
      { topic: "Vectors & Data Types", content: "R's fundamental data structure is the vector — all elements must be the same type. Use c() to create vectors.", code: "nums <- c(1, 2, 3, 4, 5)\nnames <- c(\"Jay\", \"Sam\", \"Mia\")\nlogical <- c(TRUE, FALSE, TRUE)\n\nlength(nums)    # 5\nsum(nums)       # 15\nmean(nums)      # 3" },
      { topic: "Data Frames", content: "Data frames are tables with columns of different types — the primary structure for datasets.", code: "df <- data.frame(\n  name = c(\"Jay\", \"Sam\", \"Mia\"),\n  age = c(20, 22, 19),\n  grade = c(\"A\", \"B+\", \"A-\")\n)\n\nprint(df)\ndf$age      # access column\ndf[1, ]     # first row" },
      { topic: "Tidyverse & dplyr", content: "dplyr provides verbs for data manipulation: filter, select, mutate, arrange, summarize.", code: "library(dplyr)\n\ndf %>%\n  filter(age > 18) %>%\n  select(name, grade) %>%\n  mutate(letter = substr(grade, 1, 1)) %>%\n  arrange(desc(age))" },
      { topic: "ggplot2 Visualization", content: "ggplot2 uses the grammar of graphics: data + aesthetics + geometry layers.", code: "library(ggplot2)\n\nggplot(df, aes(x = age, y = grade, color = name)) +\n  geom_point(size = 4) +\n  geom_line() +\n  labs(title = \"Student Grades\", x = \"Age\", y = \"Grade\") +\n  theme_minimal()" },
      { topic: "Functions", content: "R functions are defined with function(). They can have default arguments and return values implicitly.", code: "add <- function(a, b = 0) {\n  return(a + b)\n}\n\nadd(3, 4)    # 7\nadd(5)       # 5 (b defaults to 0)\n\n# Anonymous function:\nc(c(1, 2), c(3, 4)) |> lapply(function(x) x^2)" },
      { topic: "Lists & Matrices", content: "Lists hold mixed types. Matrices are 2D arrays of the same type.", code: "# List (mixed types)\nmylist <- list(\n  name = \"Jay\",\n  scores = c(95, 87, 92),\n  active = TRUE\n)\n\n# Matrix\nmat <- matrix(1:9, nrow = 3, ncol = 3)\nprint(mat)" },
      { topic: "Control Flow", content: "if/else, for, while, and switch work like other languages. R also supports apply family for vectorized operations.", code: "x <- 10\nif (x > 5) {\n  print(\"big\")\n} else {\n  print(\"small\")\n}\n\nfor (i in 1:5) {\n  print(i^2)\n}\n\n# Vectorized (no loop needed):\nresult <- ifelse(nums > 3, \"big\", \"small\")" },
      { topic: "Reading & Writing Data", content: "R can read/write CSV, Excel, JSON, SQL databases, and more.", code: "library(readr)\n\ndf <- read_csv(\"data.csv\")\nwrite_csv(df, \"output.csv\")\n\n# Excel:\nlibrary(readxl)\ndf <- read_excel(\"data.xlsx\")\n\n# JSON:\nlibrary(jsonlite)\ndf <- fromJSON(\"data.json\")" }
    ],
    useCases: ["Statistical Analysis & Research", "Data Science & Analytics", "Bioinformatics & Genomics", "Financial Modeling", "Data Visualization (ggplot2)", "Academic Research & Publications", "Reproducible Reports (R Markdown)"],
    ecosystem: {
      interpreters: ["R (standard)", "Microsoft R Open", "Rscript (batch)"],
      tools: ["RStudio (IDE)", "R Markdown", "Shiny (dashboards)", "renv (dependencies)", "devtools (package dev)", "covr (coverage)"],
      frameworks: ["Tidyverse (data manipulation)", "ggplot2 (visualization)", "Shiny (web dashboards)", "caret/mlr3 (ML)", "data.table (performance)", "Rcpp (C++ integration)"]
    }
  },

  // ==================== SQL ====================
  {
    id: "sql",
    name: "SQL",
    year: 1974,
    creator: "Donald Chamberlin & Raymond Boyce (IBM)",
    paradigm: "Declarative / Query Language",
    typed: "Statically typed",
    compiled: false,
    color: "#CC2927",
    icon: "SQL",
    tagline: "The language of data",
    history: {
      title: "History of SQL",
      content: `SQL (Structured Query Language) was developed at IBM by Donald Chamberlin and Raymond Boyce, originally called SEQUEL (Structured English Query Language) in 1974. It was designed to query data stored in IBM's System R, the first relational database management system.

SQL was standardized by ANSI in 1986 and ISO in 1987. The major vendors — Oracle (1979), MySQL (1995), PostgreSQL (1996), SQL Server (1989), SQLite (2000) — each added extensions while maintaining core SQL compatibility.

Despite NoSQL challenges in the 2010s, SQL remains the most widely used query language. Every major cloud service (AWS, Azure, GCP) offers SQL databases, and PostgreSQL is often the most-used database in new projects.`
    },
    advantages: [
      { title: "Universal Data Language", desc: "SQL works across all major databases: MySQL, PostgreSQL, SQL Server, Oracle, SQLite. Learn once, query everywhere." },
      { title: "Declarative Power", desc: "You describe WHAT you want, not HOW to get it. The database engine optimizes the query execution plan automatically." },
      { title: "Set-Based Operations", desc: "SQL operates on entire sets of rows at once — far more efficient than row-by-row processing in procedural languages." },
      { title: "ACID Compliance", desc: "SQL databases guarantee Atomicity, Consistency, Isolation, and Durability — critical for financial and transactional systems." },
      { title: "Mature & Battle-Tested", desc: "SQL has been refined over 50 years. Optimizers, indexes, and query plans are incredibly sophisticated." },
      { title: "Data Integrity", desc: "Foreign keys, unique constraints, check constraints, and NOT NULL ensure data quality at the database level." }
    ],
    security: {
      title: "Security in SQL",
      features: [
        { feature: "SQL Injection", desc: "THE most dangerous vulnerability. Never concatenate user input into queries. Always use parameterized queries / prepared statements.", risk: "CRITICAL" },
        { feature: "Privilege Management", desc: "Grant minimum necessary permissions: SELECT, INSERT, UPDATE, DELETE per table. Never connect as root/admin.", risk: "HIGH" },
        { feature: "Data Encryption", desc: "Encrypt data at rest (TDE) and in transit (TLS). Sensitive columns (passwords, SSNs) should be encrypted at the application level.", risk: "HIGH" },
        { feature: "Backup Security", desc: "Database backups contain all data. Encrypt backups, restrict access, and test restore procedures regularly.", risk: "MEDIUM" },
        { feature: "Audit Logging", desc: "Enable query logging for security auditing. Track who accessed/modified sensitive data and when.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "ALWAYS use parameterized queries (never string concatenation)",
        "Apply principle of least privilege to database accounts",
        "Encrypt sensitive data at rest and in transit",
        "Regular backups with encrypted storage",
        "Enable audit logging for compliance",
        "Use connection pooling and rate limiting",
        "Keep database software updated"
      ]
    },
    basics: [
      { topic: "SELECT Queries", content: "SELECT retrieves data from tables. WHERE filters rows. ORDER BY sorts. LIMIT restricts output.", code: "SELECT name, age\nFROM users\nWHERE age > 18\nORDER BY name ASC\nLIMIT 10;" },
      { topic: "Filtering & Sorting", content: "WHERE supports comparisons, LIKE, IN, BETWEEN, and logical operators (AND, OR, NOT).", code: "SELECT * FROM products\nWHERE price BETWEEN 10 AND 50\n  AND category IN ('electronics', 'books')\n  AND name LIKE '%phone%'\nORDER BY price DESC;" },
      { topic: "JOIN Operations", content: "JOINs combine rows from multiple tables. INNER JOIN keeps matching rows. LEFT/RIGHT JOIN keeps all from one side.", code: "SELECT users.name, orders.total\nFROM users\nINNER JOIN orders ON users.id = orders.user_id\nWHERE orders.total > 100\nORDER BY orders.total DESC;" },
      { topic: "Aggregation", content: "GROUP BY groups rows for aggregation. HAVING filters after grouping (like WHERE but for groups).", code: "SELECT category, COUNT(*) as count, AVG(price) as avg_price\nFROM products\nGROUP BY category\nHAVING COUNT(*) > 5\nORDER BY avg_price DESC;" },
      { topic: "INSERT, UPDATE, DELETE", content: "Data modification statements. INSERT adds rows, UPDATE modifies existing rows, DELETE removes rows.", code: "INSERT INTO users (name, age, email)\nVALUES ('Jay', 20, 'jay@email.com');\n\nUPDATE users SET age = 21 WHERE name = 'Jay';\n\nDELETE FROM users WHERE age < 18;" },
      { topic: "Subqueries", content: "Subqueries nest inside other queries. They can appear in WHERE, FROM, or SELECT clauses.", code: "SELECT name FROM users\nWHERE id IN (\n  SELECT user_id FROM orders\n  WHERE total > 200\n);\n\n-- Correlated subquery:\nSELECT name, (\n  SELECT COUNT(*) FROM orders\n  WHERE orders.user_id = users.id\n) as order_count FROM users;" },
      { topic: "Indexes", content: "Indexes speed up queries by allowing the database to find rows without scanning the entire table.", code: "CREATE INDEX idx_users_email ON users(email);\nCREATE INDEX idx_orders_user ON orders(user_id);\n\n-- Composite index:\nCREATE INDEX idx_orders_multi\nON orders(user_id, total);\n\n-- Only use indexes on columns in WHERE/JOIN" },
      { topic: "CREATE TABLE & Schema", content: "CREATE TABLE defines table structure with columns, types, and constraints.", code: "CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100) NOT NULL,\n  email VARCHAR(255) UNIQUE NOT NULL,\n  age INT CHECK (age >= 0),\n  created_at TIMESTAMP DEFAULT NOW()\n);" }
    ],
    useCases: ["Database Management & Administration", "Data Analysis & Reporting", "Business Intelligence (BI)", "Backend API Data Layer", "ETL Pipelines & Data Warehousing", "Financial Transaction Processing", "Content Management Systems"],
    ecosystem: {
      databases: ["PostgreSQL", "MySQL/MariaDB", "SQLite", "SQL Server", "Oracle", "Amazon Redshift", "Google BigQuery"],
      tools: ["DBeaver (GUI client)", "pgAdmin (PostgreSQL)", "MySQL Workbench", "Flyway/Liquibase (migrations)", "pgBackRest (backup)"],
      frameworks: ["Sequelize (Node.js ORM)", "SQLAlchemy (Python ORM)", "ActiveRecord (Rails ORM)", "Entity Framework (C# ORM)", "Hibernate (Java ORM)"]
    }
  },

  // ==================== DART ====================
  {
    id: "dart",
    name: "Dart",
    year: 2011,
    creator: "Lars Bak & Kasper Lund (Google)",
    paradigm: "Multi-paradigm (Object-Oriented, Functional, Concurrent)",
    typed: "Statically typed",
    compiled: true,
    color: "#0175C2",
    icon: "Dt",
    tagline: "Flutter's language for any platform",
    history: {
      title: "History of Dart",
      content: `Dart was created by Google in 2011, led by Lars Bak and Kasper Lund. It was originally designed as a replacement for JavaScript in the browser, with a faster VM and better tooling. Dart initially shipped with Chrome but was later removed when Google focused on V8 for JavaScript.

Dart found its true calling in 2017 as the language for Flutter — Google's cross-platform UI toolkit. Flutter enables building natively compiled apps for iOS, Android, web, Windows, macOS, and Linux from a single codebase.

Dart 2.12 (2021) added sound null safety. Dart 3.0 (2023) introduced records, patterns, and class modifiers (sealed, final). Flutter and Dart have become the fastest-growing mobile framework, with adoption by major companies like BMW, Google Pay, and Alibaba.`
    },
    advantages: [
      { title: "Flutter Cross-Platform", desc: "Dart is the language of Flutter, which builds natively compiled apps for mobile, web, desktop, and embedded from one codebase." },
      { title: "AOT + JIT Compilation", desc: "Dart compiles ahead-of-time (AOT) for production (fast startup) and just-in-time (JIT) for development (hot reload in milliseconds)." },
      { title: "Hot Reload", desc: "See code changes instantly without losing app state. This makes Flutter/Dart development incredibly productive." },
      { title: "Sound Null Safety", desc: "Dart's null safety ensures variables can't be null unless explicitly declared nullable, preventing null crashes at compile time." },
      { title: "Familiar Syntax", desc: "Dart's syntax is similar to Java/JavaScript/C#, making it easy to learn for developers from any of these backgrounds." },
      { title: "Single Codebase", desc: "Write once, deploy to iOS, Android, web, Windows, macOS, and Linux — reducing development time by 50-70%." }
    ],
    security: {
      title: "Security in Dart",
      features: [
        { feature: "Null Safety", desc: "Sound null safety eliminates null reference errors at compile time. Variables are non-null by default.", risk: "LOW" },
        { feature: "Type Safety", desc: "Dart's strong static type system catches type errors at compile time. No implicit downcasts allowed.", risk: "LOW" },
        { feature: "No Raw SQL in Flutter", desc: "Use sqflite or drift for database access with parameterized queries. Never concatenate user input into SQL.", risk: "MEDIUM" },
        { feature: "Package Security", desc: "pub.dev packages are scanned for known issues. Use pub.dev verified publishers for trusted packages.", risk: "MEDIUM" },
        { feature: "Platform Channels", desc: "Flutter communicates with native code via platform channels. Validate all data crossing this boundary.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Always enable null safety (required in Dart 3+)",
        "Use final for immutable variables",
        "Validate all platform channel data",
        "Use parameterized database queries",
        "Keep Dart SDK and Flutter updated",
        "Use analysis_options.yaml for strict linting",
        "Only use verified publishers on pub.dev"
      ]
    },
    basics: [
      { topic: "Variables & Null Safety", content: "Use final (immutable) or var (mutable). Types inferred. ? marks nullable. ??:  provides defaults.", code: "final name = \"Jay\";      // immutable\nvar age = 25;              // mutable\nString? maybe = null;     // nullable\nString definite = name;   // non-null\n\nprint(maybe?.length);     // null-safe access\nprint(maybe ?? \"none\");  // default value" },
      { topic: "Classes & Objects", content: "Dart has single inheritance with mixins. Named constructors, factory constructors, and const constructors are supported.", code: "class Car {\n  final String brand;\n  Car(this.brand);  // shorthand constructor\n  \n  void drive() => print(\"$brand moving!\");\n}\n\nfinal car = Car(\"Toyota\");\ncar.drive();" },
      { topic: "Async Programming", desc: "Dart has built-in Future and Stream types with async/await syntax.", code: "Future<String> fetchData() async {\n  final response = await http.get(\n    Uri.parse('https://api.example.com/data'),\n  );\n  return response.body;\n}\n\n// Streams:\nawait for (final value in stream) {\n  print(value);\n}" },
      { topic: "Collections", content: "Dart has List, Set, and Map with rich built-in methods.", code: "final nums = [1, 2, 3, 4, 5];\nfinal evens = nums.where((n) => n.isEven).toList();\nfinal doubled = nums.map((n) => n * 2).toList();\n\nfinal names = {\"Jay\", \"Sam\", \"Mia\"}; // Set\n\nfinal scores = {\"Jay\": 95, \"Sam\": 87}; // Map" },
      { topic: "Mixins", content: "Mixins allow sharing code across class hierarchies without multiple inheritance.", code: "mixin Swimmer {\n  void swim() => print(\"Swimming!\");\n}\n\nclass Dolphin with Swimmer {}\nclass Shark with Swimmer {}\n\nDolphin().swim();  // Swimming!" },
      { topic: "Enums & Pattern Matching", content: "Dart 3+ enums can have methods and data. Pattern matching with switch expressions.", code: "enum Color { red, green, blue }\n\nfinal c = Color.red;\nswitch (c) {\n  case Color.red => print(\"Red!\"),\n  case Color.green => print(\"Green!\"),\n  case Color.blue => print(\"Blue!\"),\n}" },
      { topic: "Error Handling", content: "Dart uses try/catch/finally. Exceptions are objects. Use specific exception types.", code: "try {\n  final data = json.decode(input);\n} on FormatException catch (e) {\n  print(\"Invalid JSON: \${e.message}\");\n} catch (e) {\n  print(\"Unknown error: \$e\");\n} finally {\n  // cleanup\n}" },
      { topic: "Imports & Libraries", content: "Dart uses import with package: for packages and relative paths for local files.", code: "import 'dart:convert';\nimport 'package:http/http.dart' as http;\nimport 'models/user.dart';\nimport 'utils/helpers.dart' show formatDate;\n\n// Part files:\npart 'my_class.g.dart';" }
    ],
    useCases: ["Mobile App Development (Flutter)", "Cross-Platform Apps (iOS + Android + Web)", "Desktop Apps (Flutter Desktop)", "Web Applications (Dart2JS)", "Embedded & IoT Apps", "Google Pay & Google Ads", "Prototyping & Rapid Development"],
    ecosystem: {
      compilers: ["dart compile (AOT/JIT)", "Flutter build (native)"],
      tools: ["dart analyze (linting)", "dart format (formatter)", "dart test (testing)", "pub.dev (packages)", "DevTools (profiler)"],
      frameworks: ["Flutter (cross-platform UI)", "AngularDart (web)", "Dart Frog (backend)", "Riverpod/Bloc (state management)"]
    }
  },

  // ==================== SCALA ====================
  {
    id: "scala",
    name: "Scala",
    year: 2004,
    creator: "Martin Odersky (EPFL)",
    paradigm: "Multi-paradigm (Object-Oriented, Functional)",
    typed: "Statically typed",
    compiled: true,
    color: "#DC322F",
    icon: "Sc",
    tagline: "Functional + Object-Oriented on the JVM",
    history: {
      title: "History of Scala",
      content: `Scala was created by Martin Odersky at EPFL (École Polytechnique Fédérale de Lausanne), released in 2004. Odersky had previously designed Java's generics (JSR-14) and wanted to create a language that combined OOP and functional programming on the JVM.

Scala's name comes from "Scalable Language" — it's designed to scale from small scripts to large distributed systems. Scala 2.0 (2006) added case classes and pattern matching. Scala 3.0 (2001) was a major redesign with simpler syntax and powerful new features.

Scala is the language behind Apache Spark (big data processing), Kafka (event streaming), and Akka (actor-based concurrency). It's popular in fintech and data engineering where functional programming and JVM ecosystem access are valued.`
    },
    advantages: [
      { title: "JVM Ecosystem Access", desc: "Scala runs on the JVM, giving access to all Java libraries, tools, and frameworks. Existing Java code can be used directly." },
      { title: "True Functional Programming", desc: "First-class functions, immutability by default, pattern matching, and algebraic data types — Scala is a proper functional language." },
      { title: "Type Inference & Safety", desc: "Scala's powerful type system catches errors at compile time while type inference reduces boilerplate." },
      { title: "Big Data Standard", desc: "Apache Spark, Kafka, and Flink are all written in Scala. It's the language of choice for distributed data processing." },
      { title: "Scalable Architecture", desc: "From scripts to microservices to distributed systems, Scala scales with your project's complexity." },
      { title: "Concise Syntax", desc: "Scala eliminates Java's verbosity. Semicolons are optional, type declarations are often inferred, and functional operations replace loops." }
    ],
    security: {
      title: "Security in Scala",
      features: [
        { feature: "JVM Safety", desc: "Scala inherits JVM memory safety — garbage collection prevents buffer overflows and use-after-free.", risk: "LOW" },
        { feature: "Type System Safety", desc: "Scala's advanced type system (generics, variance, phantom types) catches many bugs at compile time.", risk: "LOW" },
        { feature: "Same JVM Vulnerabilities", desc: "Deserialization, XXE, and other JVM vulnerabilities still apply when using Java libraries from Scala.", risk: "MEDIUM" },
        { feature: "Serialization Libraries", desc: "Kryo serialization in Spark can execute arbitrary code on untrusted data. Validate all serialized input.", risk: "HIGH" },
        { feature: "Implicits Complexity", desc: "Scala's implicit conversions can introduce subtle bugs if not carefully managed. Scala 3 limits implicit scope.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Use case classes for immutable data structures",
        "Prefer val over var — immutable by default",
        "Use Option instead of null",
        "Keep implicits minimal and well-documented",
        "Use parameterized SQL queries",
        "Keep Scala and SBT updated",
        "Use scalafix for automated code improvements"
      ]
    },
    basics: [
      { topic: "Values & Variables", content: "val for immutable, var for mutable. Types are inferred. No null — use Option instead.", code: "val name = \"Jay\"     // immutable\nvar age = 25          // mutable\n\nval maybe: Option[Int] = Some(42)\nval none: Option[Int] = None\nprintln(maybe.getOrElse(0))  // 42" },
      { topic: "Functions & Lambdas", content: "Functions are first-class values. Lambdas use => syntax. Higher-order functions are fundamental.", code: "val add = (a: Int, b: Int) => a + b\nval doubled = List(1, 2, 3).map(_ * 2)\nval evens = List(1, 2, 3, 4).filter(_ % 2 == 0)\n\n// Method syntax:\ndef multiply(a: Int)(b: Int): Int = a * b" },
      { topic: "Case Classes & Pattern Matching", content: "Case classes are immutable data carriers with built-in equals, hashCode, toString. Pattern matching destructures them.", code: "case class Person(name: String, age: Int)\n\nval p = Person(\"Jay\", 20)\n\np match {\n  case Person(name, age) if age > 18 =>\n    println(s\"Adult: \$name\")\n  case Person(name, _) =>\n    println(s\"Minor: \$name\")\n}" },
      { topic: "Collections", content: "Scala has immutable (default) and mutable collections with rich functional operations.", code: "val nums = List(1, 2, 3, 4, 5)\nval result = nums\n  .filter(_ % 2 == 0)\n  .map(_ * _)\n  .sum\n// result = 4 + 16 = 20\n\nval grouped = nums.groupBy(_ % 2)" },
      { topic: "Traits & Mixins", content: "Traits define behavior that can be mixed into classes. Supports multiple trait composition.", code: "trait Drawable {\n  def draw(): Unit\n}\n\ncase class Circle(r: Double) extends Drawable {\n  def draw(): Unit = println(s\"Circle \$r\")\n}\n\nclass Canvas {\n  def render(d: Drawable) = d.draw()\n}" },
      { topic: "For Comprehensions", content: "for comprehensions chain monadic operations (Option, List, Future) elegantly.", code: "val result = for {\n  a <- Some(1)\n  b <- Some(2)\n  c <- Some(3)\n} yield a + b + c\n// result = Some(6)\n\n// With List:\nval pairs = for {\n  x <- List(1, 2)\n  y <- List('a', 'b')\n} yield (x, y)" },
      { topic: "Implicits & Extension Methods", content: "Scala 3 uses given/using for implicit values and extension methods for adding behavior to existing types.", code: "extension (s: String) {\n  def shout: String = s.toUpperCase + \"!\"\n}\n\nprintln(\"hello\".shout)  // HELLO!\n\n// Given instances:\ngiven Ordering[Person] = Ordering.by(_.age)" },
      { topic: "Error Handling", content: "Use Try/Success/Failure or Either/Left/Right for typed error handling without exceptions.", code: "import scala.util.{Try, Success, Failure}\n\nval result = Try {\n  \"42\".toInt\n} match {\n  case Success(n) => s\"Parsed: \$n\"\n  case Failure(e) => s\"Error: \${e.getMessage}\"\n}" }
    ],
    useCases: ["Big Data Processing (Apache Spark)", "Event Streaming (Kafka)", "Distributed Systems (Akka)", "Financial Services", "Data Engineering Pipelines", "Web Applications (Play Framework)", "Machine Learning (Spark MLlib)"],
    ecosystem: {
      compilers: ["scalac (standard)", "Scala Native", "Scala.js"],
      tools: ["sbt (build tool)", "IntelliJ/VS Code + Metals", "ScalaFix (refactoring)", "ScalaFmt (formatter)", "Scalatest (testing)"],
      frameworks: ["Apache Spark (big data)", "Play Framework (web)", "Akka (actors/concurrency)", "ZIO (functional effect)", "Cats Effect (effect system)", "http4s (HTTP)"]
    }
  },

  // ==================== PERL ====================
  {
    id: "perl",
    name: "Perl",
    year: 1987,
    creator: "Larry Wall",
    paradigm: "Multi-paradigm (Procedural, Object-Oriented, Functional)",
    typed: "Dynamically typed",
    compiled: false,
    color: "#39457E",
    icon: "Pl",
    tagline: "The duct tape of the Internet",
    history: {
      title: "History of Perl",
      content: `Perl was created by Larry Wall in 1987 as a Unix scripting language for report processing (the name comes from "Practical Extraction and Reporting Language"). It combined features from sed, awk, sh, and C into a single powerful language.

Perl 5 (1994) was a major rewrite with object-oriented support, modules, and regular expressions so powerful they became the language's defining feature. Perl became the "duct tape of the Internet" — powering early web servers, CGI scripts, and sysadmin automation.

Perl 6 was announced in 2000 but took 15 years to complete, eventually being renamed Raku (2019) as a separate language. Perl 5 continues to be maintained and is still used extensively in bioinformatics, system administration, and legacy web applications.`
    },
    advantages: [
      { title: "Text Processing King", desc: "Perl's regular expressions are the most powerful of any language. Complex text manipulation that would take pages in other languages takes lines in Perl." },
      { title: "One-Liners", desc: "Perl excels at command-line one-liners for text processing, file manipulation, and system administration tasks." },
      { title: "CPAN", desc: "The Comprehensive Perl Archive Network has 200k+ modules for everything from web frameworks to bioinformatics." },
      { title: "Unix Integration", desc: "Perl was born on Unix and integrates seamlessly with the shell, pipes, system calls, and file operations." },
      { title: "Bioinformatics Standard", desc: "Perl remains widely used in bioinformatics for DNA/RNA sequence analysis and genome data processing." },
      { title: "Flexible Syntax", desc: "Perl gives you many ways to solve a problem (TMTOWTDI — There's More Than One Way To Do It), allowing you to choose the most readable approach." }
    ],
    security: {
      title: "Security in Perl",
      features: [
        { feature: "Taint Mode", desc: "Perl's -T flag enables taint mode, tracking data from external sources and preventing it from being used in dangerous operations.", risk: "LOW" },
        { feature: "SQL Injection", desc: "Use placeholders with DBI for parameterized queries. Never interpolate user input into SQL strings.", risk: "HIGH" },
        { feature: "Code Injection (eval)", desc: "eval EXPR on untrusted input allows arbitrary code execution. Use eval BLOCK for exception handling instead.", risk: "CRITICAL" },
        { feature: "File System Operations", desc: "Untaint file paths before using them. Use File::Spec for platform-independent path handling.", risk: "MEDIUM" },
        { feature: "Regular Expression DoS", desc: "Catastrophic backtracking in complex regexes can cause denial of service. Test patterns with ReDoS-resistant approaches.", risk: "MEDIUM" }
      ],
      bestPractices: [
        "Always use taint mode (-T) for CGI scripts",
        "Use DBI placeholders for SQL queries",
        "Never use eval with untrusted input",
        "Untaint all external data before use",
        "Use strict and warnings pragmas always",
        "Use File::Spec for path manipulation",
        "Test regex patterns against adversarial input"
      ]
    },
    basics: [
      { topic: "Variables", content: "$ for scalars, @ for arrays, % for hashes. Sigils indicate type, not context.", code: "$name = \"Jay\";           # scalar\n@nums = (1, 2, 3, 4, 5); # array\n%scores = (Jay => 95, Sam => 87); # hash\n\nprint $name;        # Jay\nprint $nums[0];     # 1\nprint $scores{Jay}; # 95" },
      { topic: "Regular Expressions", content: "Perl has the most powerful regex engine. m// for matching, s/// for substitution, qr// for precompiled patterns.", code: "$text = \"Hello World 123\";\n\n# Match:\nif ($text =~ /\\bWorld\\b/) { print \"Found!\"; }\n\n# Substitute:\n$text =~ s/World/Perl/;\n\n# Extract:\nif ($text =~ /(\\w+)\\s(\\w+)/) {\n    print \"$1 $2\";\n}" },
      { topic: "Subroutines", content: "Subroutines use sub keyword. Arguments come in @_. Return value is the last expression evaluated.", code: "sub add {\n    my ($a, $b) = @_;  # extract args\n    return $a + $b;\n}\n\nmy $result = add(3, 4);  # 7\n\n# Named parameters:\nsub greet {\n    my %p = @_;\n    print \"Hello, $p{name}!\";\n}\ngreet(name => \"Jay\");" },
      { topic: "File Operations", content: "Open files with open(), read with <>, write with print. Use three-argument open for safety.", code: "open(my $fh, '<', 'data.txt') or die $!;\nwhile (<$fh>) {\n    chomp;\n    print \"Line: $_\\n\";\n}\nclose($fh);\n\n# Write:\nopen(my $out, '>', 'output.txt');\nprint $out \"Hello, World!\\n\";\nclose($out);" },
      { topic: "References & Data Structures", content: "References create complex data structures. \\ creates a reference, -> dereferences.", code: "$ref = \\$name;        # scalar ref\n@refs = (\\$a, \\$b);   # array of refs\n\n# Hash of arrays:\n%data = (\n    fruits => [\"apple\", \"banana\"],\n    colors => [\"red\", \"blue\"],\n);\nprint $data{fruits}[0];  # apple" },
      { topic: "Context", content: "Perl evaluates expressions in scalar or list context, affecting behavior.", code: "@nums = (1, 2, 3);  # list context\n$scalar = @nums;      # scalar context: 3\n\n# Wantarray tells context:\nsub example {\n    if (wantarray) {\n        return (1, 2, 3);  # list\n    } else {\n        return 3;          # scalar\n    }\n}" },
      { topic: "Modules & OOP", content: "Modules use package and use. Perl OOP uses blessed references.", code: "package Animal;\nuse strict;\n\nsub new {\n    my ($class, %args) = @_;\n    return bless \\%args, $class;\n}\n\nsub speak { \"...\" }\n\npackage Dog;\nour @ISA = ('Animal');\nsub speak { \"Woof!\" }\n\nmy $dog = Dog->new(name => 'Rex');" },
      { topic: "One-Liners", content: "Perl excels at command-line text processing with -e and -p/-n flags.", code: "# Print lines containing 'error':\nperl -ne 'print if /error/' logfile.txt\n\n# Replace in file:\nperl -pi -e 's/old/new/g' file.txt\n\n# CSV processing:\nperl -F, -lane 'print $F[2]' data.csv" }
    ],
    useCases: ["System Administration & DevOps", "Text Processing & Log Analysis", "Bioinformatics (DNA/RNA Analysis)", "Web Development (Legacy CGI)", "Network Programming", "Data Extraction & ETL", "Report Generation"],
    ecosystem: {
      interpreters: ["perl (standard)", "perl6/raku (Raku language)"],
      tools: ["cpan/cpanm (packages)", "perltidy (formatter)", "perlcritic (linting)", "Devel::NYTProf (profiling)", "prove (testing)"],
      frameworks: ["Mojolicious (web)", "Dancer2 (web)", "DBI/DBD (database)", "Moose (OO framework)", "Template Toolkit"]
    }
  },

  // ==================== LUA ====================
  {
    id: "lua",
    name: "Lua",
    year: 1993,
    creator: "Roberto Ierusalimschy, Waldemar Celes, Luiz Henrique de Figueiredo (PUC-Rio)",
    paradigm: "Multi-paradigm (Scripting, Procedural, Functional, OOP)",
    typed: "Dynamically typed",
    compiled: false,
    color: "#2C2D72",
    icon: "Lua",
    tagline: "Lightweight, embeddable scripting",
    history: {
      title: "History of Lua",
      content: `Lua was created in 1993 at the Pontifical Catholic University of Rio de Janeiro (PUC-Rio) in Brazil. The name means "moon" in Portuguese. It was designed as a lightweight embedding language for configuration and scripting in larger C applications.

Lua's key design principle is being small and embeddable — the entire Lua interpreter is about 200KB. This made it perfect for game engines, embedded systems, and applications that need scripting support.

Lua became hugely popular in game development through World of Warcraft (UI scripting), Roblox, and game engines like Corona, Defold, and LÖVE. Redis uses Lua for server-side scripting. Nginx/OpenResty embeds Lua for request processing. LuaJIT (2009) brought near-C performance to Lua scripting.`
    },
    advantages: [
      { title: "Embeddable", desc: "Lua is designed to be embedded in C/C++ applications. It's only ~200KB and integrates seamlessly via its C API." },
      { title: "Fast (LuaJIT)", desc: "LuaJIT is one of the fastest dynamic language implementations. For many tasks, LuaJIT approaches C performance." },
      { title: "Simple Syntax", desc: "Lua has only 21 keywords. The entire language can be learned in a few hours. It uses tables for everything." },
      { title: "Game Development Standard", desc: "Lua is the most popular scripting language in games: World of Warcraft, Roblox, LÖVE, Defold, and many AAA engines." },
      { title: "Metatables & Metaprogramming", desc: "Lua's metatables allow operator overloading, proxy objects, and dynamic behavior — powerful despite the simple syntax." },
      { title: "Coroutines", desc: "Lua's coroutines are stackful and symmetric, making complex control flow (state machines, generators) elegant." }
    ],
    security: {
      title: "Security in Lua",
      features: [
        { feature: "Sandboxing", desc: "Lua can be sandboxed by removing dangerous functions (os, io, loadfile) from the environment, making it safe for untrusted code.", risk: "LOW" },
        { feature: "No Built-in Security", desc: "By default, Lua has full access to the OS. Always create restricted environments when running untrusted scripts.", risk: "HIGH" },
        { feature: "loadstring Vulnerabilities", desc: "loadstring() on untrusted input allows arbitrary code execution. Never load unfiltered user input.", risk: "CRITICAL" },
        { feature: "Memory Safety", desc: "Lua's garbage collector prevents most memory leaks. However, C API misuse can cause crashes.", risk: "MEDIUM" },
        { feature: "Number Precision", desc: "Lua uses double-precision floats by default. Financial calculations need careful handling or integer mode (Lua 5.3+).", risk: "LOW" }
      ],
      bestPractices: [
        "Always sandbox Lua when running untrusted scripts",
        "Remove os, io, and loadfile from untrusted environments",
        "Never use loadstring() on user input",
        "Use Lua 5.4+ for integer type support",
        "Validate all data crossing the C/Lua boundary",
        "Use debug library carefully — it can bypass security",
        "Keep Lua and embedding application updated"
      ]
    },
    basics: [
      { topic: "Variables & Types", content: "No type declarations. Nil, boolean, number, string, table, function, userdata, thread.", code: "name = \"Jay\"        -- string\nage = 25             -- number\nactive = true        -- boolean\nnothing = nil        -- nil (default)" },
      { topic: "Tables", content: "Tables are Lua's ONLY data structure — arrays, dictionaries, objects, and modules are all tables.", code: "-- Array-style:\nnums = {1, 2, 3, 4, 5}\nprint(nums[1])  -- 1 (1-indexed!)\n\n-- Dictionary-style:\nperson = {name = \"Jay\", age = 20}\nprint(person.name)  -- Jay\n\n-- Mixed:\ncomplex = {\"a\", key = \"value\", 42}" },
      { topic: "Functions", content: "First-class functions. Multiple return values. Varargs.", code: "function add(a, b)\n    return a + b\nend\n\nfunction swap(a, b)\n    return b, a  -- multiple returns\nend\n\nfunction sum(...)\n    local args = {...}\n    local total = 0\n    for _, v in ipairs(args) do\n        total = total + v\n    end\n    return total\nend" },
      { topic: "Control Flow", content: "if/elseif/else, while, repeat/until, for (numeric and generic). No switch statement.", code: "if age >= 18 then\n    print(\"Adult\")\nelseif age >= 13 then\n    print(\"Teen\")\nelse\n    print(\"Child\")\nend\n\nfor i = 1, 10 do\n    print(i)\nend\n\n-- Generic for:\nfor k, v in pairs(person) do\n    print(k, v)\nend" },
      { topic: "Metatables", content: "Metatables define how tables behave. Use __index, __add, __tostring metamethods.", code: "local mt = {\n    __add = function(a, b)\n        return {x = a.x + b.x, y = a.y + b.y}\n    end,\n    __tostring = function(t)\n        return string.format(\"(%d, %d)\", t.x, t.y)\n    end\n}\n\nlocal p1 = setmetatable({x=1, y=2}, mt)\nlocal p2 = setmetatable({x=3, y=4}, mt)\nprint(p1 + p2)  -- (4, 6)" },
      { topic: "OOP via Tables", content: "Lua implements OOP using tables, metatables, and the __index metamethod.", code: "local Animal = {}\nAnimal.__index = Animal\n\nfunction Animal.new(name)\n    return setmetatable({name = name}, Animal)\nend\n\nfunction Animal:speak()\n    return \"...\"\nend\n\nlocal Dog = setmetatable({}, {__index = Animal})\nfunction Dog:speak()\n    return \"Woof!\"\nend\n\nlocal d = Dog.new(\"Rex\")\nprint(d:speak())  -- Woof!" },
      { topic: "Coroutines", content: "Cooperative multitasking. yield pauses, resume continues. Great for generators and state machines.", code: "co = coroutine.create(function()\n    for i = 1, 10 do\n        coroutine.yield(i)\n    end\nend)\n\nprint(coroutine.resume(co))  -- true, 1\nprint(coroutine.resume(co))  -- true, 2\nprint(coroutine.resume(co))  -- true, 3" },
      { topic: "String Library", content: "Rich string library with pattern matching (not full PCRE). String concatenation with .., length with #.", code: "s = \"Hello, World!\"\nprint(#s)              -- 13\nprint(string.upper(s)) -- HELLO, WORLD!\nprint(string.sub(s, 1, 5))  -- Hello\n\n-- Pattern matching:\nif string.match(s, \"World\") then\n    print(\"Found!\")\nend\n\nprint(\"Hello\" .. \" \" .. \"World\")" }
    ],
    useCases: ["Game Development (WoW, Roblox)", "Embedded Scripting", "Nginx/OpenResty (web)", "Redis Scripting", "Configuration Files", "Robotics & IoT", "Educational Programming"],
    ecosystem: {
      interpreters: ["lua (standard)", "LuaJIT (fast JIT)", "Lua 5.4 (latest)"],
      tools: ["LuaRocks (packages)", "LuaLS (LSP)", "LuaUnit (testing)", "StyLua (formatter)"],
      frameworks: ["LÖVE (2D games)", "Defold (games)", "Corona SDK (mobile)", "OpenResty (web)", "Redis scripting"]
    }
  },

  // ==================== ASSEMBLY ====================
  {
    id: "assembly",
    name: "Assembly",
    year: 1949,
    creator: "Various (hardware-specific)",
    paradigm: "Imperative / Low-Level",
    typed: "Static (hardware types)",
    compiled: true,
    color: "#6E4C13",
    icon: "ASM",
    tagline: "Direct hardware communication",
    history: {
      title: "History of Assembly Language",
      content: `Assembly language emerged in the late 1940s alongside the first electronic computers. Before assembly, programmers had to write instructions in raw binary (machine code) — a tedious and error-prone process. Assembly replaced binary opcodes with human-readable mnemonics like MOV, ADD, and JMP.

Each CPU architecture has its own assembly language: x86/x64 (Intel/AMD), ARM (mobile/embedded), MIPS (academic), RISC-V (open-source). The first assembler was written for the UNIVAC I in 1952.

Assembly was the primary programming language until the 1970s, when C and other high-level languages made it obsolete for general programming. Today, assembly is used for performance-critical code (inner loops, SIMD operations), OS bootloaders, device drivers, embedded systems, reverse engineering, and security research.`
    },
    advantages: [
      { title: "Maximum Performance", desc: "Assembly gives you direct control over CPU instructions, registers, and memory. No compiler can optimize better than hand-tuned assembly for critical paths." },
      { title: "Hardware Understanding", desc: "Learning assembly teaches how CPUs actually work — registers, instruction pipelines, cache behavior, and memory hierarchy." },
      { title: "Minimal Footprint", desc: "Assembly programs have zero runtime overhead — no garbage collector, no runtime library, no startup code. Perfect for bootloaders and embedded systems." },
      { title: "Reverse Engineering", desc: "Assembly is essential for reverse engineering, malware analysis, and security research — understanding what compiled code actually does." },
      { title: "Device Drivers & OS Kernels", desc: "Some hardware interaction requires assembly: interrupt handlers, context switching, and direct register access." },
      { title: "SIMD & Vectorization", desc: "Manual SIMD (SSE, AVX, NEON) in assembly can vectorize operations for massive speedups in image processing and scientific computing." }
    ],
    security: {
      title: "Security in Assembly",
      features: [
        { feature: "Buffer Overflows", desc: "Assembly has ZERO protection against buffer overflows. The programmer must manually validate all memory access. This is the root cause of most security exploits.", risk: "CRITICAL" },
        { feature: "No Memory Protection", desc: "Assembly directly accesses memory without any runtime checks. A single wrong instruction can corrupt critical data or code.", risk: "CRITICAL" },
        { feature: "Stack Smashing", desc: "Return addresses on the stack can be overwritten by buffer overflows. Stack canaries (SSP) provide minimal protection.", risk: "HIGH" },
        { feature: "Shellcode Injection", desc: "Assembly is commonly used to write shellcode for exploiting vulnerabilities. Understanding assembly is essential for both attack and defense.", risk: "HIGH" },
        { feature: "Side-Channel Attacks", desc: "Assembly-level code can be vulnerable to timing attacks, Spectre/Meltdown, and cache-based side channels.", risk: "HIGH" }
      ],
      bestPractices: [
        "Always validate buffer sizes before any memory write",
        "Use stack canaries (-fstack-protector) when possible",
        "Never execute data as code (W^X: Write XOR Execute)",
        "Use ASLR (Address Space Layout Randomization)",
        "Audit assembly code thoroughly for injection vectors",
        "Prefer higher-level languages when performance isn't critical",
        "Use hardware security features (NX bit, SMEP)"
      ]
    },
    basics: [
      { topic: "Registers (x86-64)", content: "Registers are tiny, fast storage locations in the CPU. x86-64 has 16 general-purpose registers: RAX, RBX, RCX, RDX, RSI, RDI, RBP, RSP, and R8-R15.", code: "; Move values into registers\nMOV RAX, 42         ; RAX = 42\nMOV RBX, RAX        ; RBX = RAX\n\n; Special registers:\n; RAX - accumulator (return values)\n; RSP - stack pointer\n; RIP - instruction pointer" },
      { topic: "Data Movement", content: "MOV copies data between registers and memory. LEA computes effective addresses. PUSH/POP manage the stack.", code: "; Memory operations\nMOV [RBX], RAX      ; store RAX at address in RBX\nMOV RAX, [RBX]      ; load from address in RBX\nLEA RCX, [RAX+RBX*4] ; RCX = RAX + RBX*4\n\n; Stack operations\nPUSH RAX            ; push to stack\nPOP RBX             ; pop from stack" },
      { topic: "Arithmetic", content: "Standard arithmetic operations on registers. Flags register stores condition codes (zero, carry, overflow).", code: "MOV RAX, 10\nADD RAX, 5          ; RAX = 15\nSUB RAX, 3          ; RAX = 12\nIMUL RAX, 2         ; RAX = 24\nIDIV RBX            ; RAX = RAX/RBX\nINC RAX             ; RAX++\nDEC RBX             ; RBX--" },
      { topic: "Control Flow", content: "JMP jumps to labels. Conditional jumps (JE, JNE, JG, JL) branch based on flags. CMP sets flags.", code: "CMP RAX, 10         ; compare RAX with 10\nJE  equal_label     ; jump if equal\nJG  greater_label   ; jump if greater\nJL  less_label      ; jump if less\nJNE not_equal       ; jump if not equal\n\n; Unconditional jump:\nJMP end_label" },
      { topic: "Stack & Functions", content: "Functions follow calling conventions: arguments in registers, return in RAX, caller/callee save registers.", code: "; Function prologue\nmy_function:\n    PUSH RBP            ; save old base pointer\n    MOV RBP, RSP        ; set new base pointer\n    SUB RSP, 16         ; allocate local space\n\n    ; ... function body ...\n\n    ; Function epilogue\n    MOV RSP, RBP        ; deallocate locals\n    POP RBP             ; restore base pointer\n    RET                 ; return (value in RAX)" },
      { topic: "System Calls (Linux)", content: "System calls use INT 0x80 or SYSCALL instruction. RAX holds the syscall number, arguments in RDI, RSI, RDX.", code: "; write(1, \"Hello\", 5) on Linux\nMOV RAX, 1          ; sys_write\nMOV RDI, 1          ; stdout\nLEA RSI, [msg]      ; pointer to string\nMOV RDX, 5          ; length\nSYSCALL\n\n; exit(0)\nMOV RAX, 60         ; sys_exit\nXOR RDI, RDI        ; status 0\nSYSCALL" },
      { topic: "SIMD (SSE/AVX)", content: "SIMD registers (XMM0-XMM15) process multiple values simultaneously — 4 floats or 2 doubles at once.", code: "; Add 4 floats at once (SSE)\nMOVAPS XMM0, [array1]  ; load 4 floats\nMOVAPS XMM1, [array2]  ; load 4 floats\nADDPS  XMM0, XMM1      ; add all 4 pairs\nMOVAPS [result], XMM0  ; store result" },
      { topic: "MASM Syntax vs NASM", content: "Two major x86 assemblers: MASM (Microsoft, Intel syntax) and NASM (open-source, AT&T-ish syntax).", code: "; MASM (Intel syntax):\nMOV EAX, 10\nADD EAX, 5\n\n; NASM (same, Intel syntax):\nmov eax, 10\nadd eax, 5\n\n; AT&T syntax (GCC, reversed operands):\nmovl $10, %eax\naddl $5, %eax" },
      { topic: "Macros & Preprocessor", content: "Assembly macros reduce repetitive code. MASM uses MACRO/ENDM, NASM uses %macro.", code: "; MASM macro:\nPRINT_CHAR MACRO char\n    MOV AH, 02h\n    MOV DL, char\n    INT 21h\nENDM\n\nPRINT_CHAR 'A'\nPRINT_CHAR 'B'" }
    ],
    useCases: ["Operating System Bootloaders & Kernels", "Device Drivers & Firmware", "Performance-Critical Code (inner loops)", "Reverse Engineering & Security", "Cryptography (constant-time code)", "Embedded Systems (8-bit MCUs)", "Compiler Code Generation Targets"],
    ecosystem: {
      assemblers: ["NASM", "MASM", "GAS (GNU Assembler)", "FASM", "YASM"],
      tools: ["GDB/LLDB (debugging)", "objdump (disassembly)", "IDA Pro (reverse engineering)", "Ghidra (NSA reverse engineering)", "Radare2 (RE framework)"],
      formats: ["ELF (Linux)", "PE/COFF (Windows)", "Mach-O (macOS)", "WebAssembly (WASM)"]
    }
  }
];

// Merge concepts into each language (shared + unique)
if (typeof SHARED_CONCEPTS !== "undefined" && typeof LANG_SPECIFIC_CONCEPTS !== "undefined") {
  LANGUAGES.forEach(function(lang) {
    var shared = Object.keys(SHARED_CONCEPTS).map(function(k) {
      var c = Object.assign({}, SHARED_CONCEPTS[k]);
      if (lang.id === "c" && k === "arrays") { c.id = "arrays-c"; c.title = "Arrays"; c.content = "C arrays are contiguous blocks of memory with a fixed size. They're zero-indexed and decay into pointers when passed to functions. No bounds checking — writing past the end corrupts memory. Use sizeof to get the total byte size."; c.code = "int nums[5] = {10, 20, 30, 40, 50};\nchar name[] = \"Hello\";  // 6 bytes with null\n\nprintf(\"%d\", nums[0]);  // 10\nprintf(\"%zu\", sizeof(nums));  // 20 (5 * 4 bytes)\n\n// Arrays decay to pointers\nint *p = nums;\nprintf(\"%d\", *(p + 2));  // 30"; }
      if (lang.id === "c" && k === "strings") { c.id = "strings-c"; c.title = "Strings"; c.content = "C strings are null-terminated char arrays — the last character is always '\\0'. There's no string type; you manipulate char arrays with functions from <string.h>. Buffer overflows are a constant danger. Always allocate enough space for the null terminator."; c.code = "char name[] = \"Hello\";  // 6 bytes: H e l l o \\0\nchar buf[20];\nstrncpy(buf, name, sizeof(buf) - 1);\nbuf[sizeof(buf) - 1] = '\\0';\n\nprintf(\"%lu\\n\", strlen(name));  // 5 (not 6!)\nstrcat(buf, \" World\");\nprintf(\"%s\\n\", buf);  // \"Hello World\""; }
      if (lang.id === "python" && k === "functions") { c.id = "functions-python"; c.title = "Functions"; c.content = "Python functions are defined with 'def', support default arguments, *args (variadic positional), **kwargs (variadic keyword), type hints, and decorators. Everything is an object including functions. Python uses lexical scoping with closures."; c.code = "def greet(name: str, greeting: str = \"Hello\") -> str:\n    return f\"{greeting}, {name}!\"\n\ndef total(*args, **kwargs):\n    print(f\"Args: {args}\")\n    print(f\"Kwargs: {kwargs}\")\n    return sum(args)\n\nprint(greet(\"Jay\"))  # \"Hello, Jay!\"\ntotal(1, 2, 3, tax=0.1)  # Args: (1, 2, 3)"; }
      if (lang.id === "python" && k === "error-handling") { c.id = "error-handling-python"; c.title = "Error Handling"; c.content = "Python uses try/except/else/finally for exception handling. raise creates exceptions. You can define custom exception classes. Context managers ensure cleanup. Python exceptions carry full tracebacks. EAFP (Easier to Ask Forgiveness than Permission) is the Pythonic style."; c.code = "try:\n    value = int(input(\"Enter number: \"))\n    result = 100 / value\nexcept ValueError:\n    print(\"Not a number!\")\nexcept ZeroDivisionError as e:\n    print(f\"Error: {e}\")\nelse:\n    print(f\"Result: {result}\")\nfinally:\n    print(\"Always runs\")"; }
      if (lang.id === "javascript" && k === "error-handling") { c.id = "error-handling-js"; c.title = "Error Handling"; c.content = "JavaScript uses try/catch/finally for exception handling. throw can throw any value (not just Error objects). Error types: TypeError, RangeError, ReferenceError, SyntaxError. Promise rejections use .catch() or try with await. Error.cause chains errors."; c.code = "try {\n  const data = JSON.parse(input);\n  if (!data.name) throw new TypeError(\"Missing name\");\n} catch (err) {\n  if (err instanceof SyntaxError) {\n    console.error(\"Invalid JSON\");\n  } else {\n    console.error(err.message);\n  }\n} finally {\n  console.log(\"Cleanup\");\n}\n\n// Async\nasync function fetch() {\n  try { return await riskyCall(); }\n  catch (e) { console.error(e); }\n}"; }
      if (lang.id === "go" && k === "error-handling") { c.id = "error-handling-go"; c.title = "Error Handling"; c.content = "Go uses explicit error returns instead of exceptions. Functions return (value, error) tuples. Check err != nil after every call. The errors package lets you wrap errors for context. Go 1.13 added errors.Is() and errors.As() for unwrapping. Panic is reserved for truly unrecoverable errors."; c.code = "file, err := os.Open(\"data.txt\")\nif err != nil {\n    return fmt.Errorf(\"opening file: %w\", err)\n}\ndefer file.Close()\n\ntype ValidationError struct {\n    Field   string\n    Message string\n}\nfunc (e *ValidationError) Error() string {\n    return fmt.Sprintf(\"%s: %s\", e.Field, e.Message)\n}"; }
      if (lang.id === "sql" && k === "arrays") return null;
      if (lang.id === "assembly" && k === "arrays") return null;
      if (lang.id === "assembly" && k === "strings") return null;
      return c;
    }).filter(Boolean);
    var unique = (LANG_SPECIFIC_CONCEPTS[lang.id] || []).slice();
    lang.concepts = shared.concat(unique);

    // Merge subtopics into each concept
    if (typeof SHARED_SUBTOPICS !== "undefined" || typeof LANG_UNIQUE_SUBTOPICS !== "undefined") {
      lang.concepts.forEach(function(c) {
        var subs = null;
        // Check unique subtopics first (language-specific)
        if (LANG_UNIQUE_SUBTOPICS && LANG_UNIQUE_SUBTOPICS[lang.id] && LANG_UNIQUE_SUBTOPICS[lang.id][c.id]) {
          subs = LANG_UNIQUE_SUBTOPICS[lang.id][c.id];
        }
        // Fall back to shared subtopics
        if (!subs && SHARED_SUBTOPICS && SHARED_SUBTOPICS[c.id]) {
          subs = SHARED_SUBTOPICS[c.id];
        }
        if (subs) {
          c.subtopics = subs.map(function(s) {
            return { id: s.id, title: s.title, content: s.content, code: s.code };
          });
        }
      });
    }
  });
}
