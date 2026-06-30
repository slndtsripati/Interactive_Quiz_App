// Quiz categories with display info
export const categories = [
  { id: "js", name: "JavaScript", icon: "JS", color: "#f7df1e" },
  { id: "html", name: "HTML", icon: "H", color: "#e34f26" },
  { id: "css", name: "CSS", icon: "C", color: "#1572b6" },
  { id: "python", name: "Python", icon: "P", color: "#3776ab" },
  { id: "general", name: "General", icon: "G", color: "#7c3aed" }
];

// Complete question bank — each has category, difficulty, options, and correct answer index
export const questions = [
  {
    category: "JavaScript",
    difficulty: "Easy",
    question: "What is JavaScript primarily used for?",
    options: ["Styling web pages", "Adding interactivity to websites", "Database management", "Server hardware control"],
    answer: 1
  },
  {
    category: "JavaScript",
    difficulty: "Easy",
    question: "Which keyword is used to declare a variable?",
    options: ["int", "let", "echo", "new"],
    answer: 1
  },
  {
    category: "JavaScript",
    difficulty: "Easy",
    question: "Which symbol is used for single-line comments?",
    options: ["//", "##", "<!--", "**"],
    answer: 0
  },
  {
    category: "JavaScript",
    difficulty: "Medium",
    question: "What does NaN stand for?",
    options: ["Not a Number", "Null and Null", "Named Node", "No Assignment"],
    answer: 0
  },
  {
    category: "JavaScript",
    difficulty: "Medium",
    question: "Which method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  },
  {
    category: "HTML",
    difficulty: "Easy",
    question: "Which tag creates a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: 0
  },
  {
    category: "HTML",
    difficulty: "Easy",
    question: "Which attribute specifies the image source?",
    options: ["href", "src", "alt", "link"],
    answer: 1
  },
  {
    category: "HTML",
    difficulty: "Easy",
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Markup Language"],
    answer: 0
  },
  {
    category: "HTML",
    difficulty: "Medium",
    question: "Which tag is used for an unordered list?",
    options: ["<ol>", "<list>", "<ul>", "<li>"],
    answer: 2
  },
  {
    category: "HTML",
    difficulty: "Medium",
    question: "Which tag creates a line break?",
    options: ["<lb>", "<break>", "<br>", "<newline>"],
    answer: 2
  },
  {
    category: "CSS",
    difficulty: "Easy",
    question: "What does CSS stand for?",
    options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"],
    answer: 0
  },
  {
    category: "CSS",
    difficulty: "Easy",
    question: "Which property changes the text color?",
    options: ["font-color", "text-color", "color", "foreground"],
    answer: 2
  },
  {
    category: "CSS",
    difficulty: "Medium",
    question: "Which property makes a layout flexible?",
    options: ["display: block", "display: flex", "display: grid", "display: inline"],
    answer: 1
  },
  {
    category: "CSS",
    difficulty: "Medium",
    question: "Which selector targets all elements?",
    options: [".", "#", "*", "&"],
    answer: 2
  },
  {
    category: "CSS",
    difficulty: "Medium",
    question: "Which property adds space inside an element?",
    options: ["margin", "padding", "border", "gap"],
    answer: 1
  },
  {
    category: "Python",
    difficulty: "Easy",
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "def", "define", "func"],
    answer: 1
  },
  {
    category: "Python",
    difficulty: "Easy",
    question: "How do you print output in Python?",
    options: ["console.log()", "print()", "echo()", "output()"],
    answer: 1
  },
  {
    category: "Python",
    difficulty: "Medium",
    question: "Which data type is immutable in Python?",
    options: ["List", "Dictionary", "Tuple", "Set"],
    answer: 2
  },
  {
    category: "General",
    difficulty: "Easy",
    question: "What does URL stand for?",
    options: ["Universal Resource Locator", "Uniform Resource Locator", "Unified Resource Link", "Universal Reference Link"],
    answer: 1
  },
  {
    category: "General",
    difficulty: "Medium",
    question: "What is the main function of an operating system?",
    options: ["Browse the internet", "Manage hardware and software resources", "Edit documents", "Play media files"],
    answer: 1
  }
];

// Pre-built quiz templates shown on the dashboard carousel
export const quizTemplates = [
  { id: 1, title: "Web Fundamentals", category: "HTML", difficulty: "Easy", questions: 8, plays: 234, rating: 4.5 },
  { id: 2, title: "JavaScript Pro", category: "JavaScript", difficulty: "Hard", questions: 12, plays: 156, rating: 4.8 },
  { id: 3, title: "CSS Mastery", category: "CSS", difficulty: "Medium", questions: 10, plays: 89, rating: 4.2 },
  { id: 4, title: "Python Basics", category: "Python", difficulty: "Easy", questions: 6, plays: 312, rating: 4.6 },
  { id: 5, title: "Tech Trivia", category: "General", difficulty: "Medium", questions: 15, plays: 445, rating: 4.3 },
  { id: 6, title: "Advanced JS", category: "JavaScript", difficulty: "Hard", questions: 15, plays: 67, rating: 4.9 }
];
