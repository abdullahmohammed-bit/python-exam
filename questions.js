// ============================================================================
//  EXAM CONFIG + QUESTION BANK
//
//  EXAM_CONFIG - change these numbers, nothing else:
//    durationMinutes       -> exam time limit (teacher decided: 50)
//    numQuestions          -> how many questions each student draws (40)
//    difficultyMix         -> target share of easy / medium / hard questions in
//                             every draw (0.6 / 0.35 / 0.05 = 24 / 14 / 2 of 40).
//                             Set it to null to drop difficulty and spread the
//                             draw over the course sections only.
//    showScore             -> true: student sees their score on the done
//                             screen right after submitting; false hides it
//    idleThresholdSeconds  -> no-activity time that counts as idle
//    endpointUrl           -> Google Apps Script web app URL (see README.md)
//    sections              -> OPTIONAL. Leave null and the bank is split into
//                             8 equal video ranges automatically. Or set your
//                             own, e.g. [{name:"Basics",from:1,to:20}, ...]
//
//  BANK - the question list. Replace this whole array with the converted
//  playlist bank (run: python3 json_to_bankjs.py python_question_bank_*.json
//  and paste the output here, or load it as a second file - see exam.html).
//  The small sample below just keeps the site working standalone.
//
//  Each question: id, video_number, video_title, question, code (or null),
//  type ("multiple_choice" | "true_false"), options, correct_answer,
//  correct_index, difficulty, explanation, timestamp, source_basis.
// ============================================================================

const EXAM_CONFIG = {
  titleAr: "امتحان بايثون",
  titleEn: "Python Exam",
  durationMinutes: 50,
  numQuestions: 40,
  difficultyMix: { easy: 0.6, medium: 0.35, hard: 0.05 },
  showScore: true,
  idleThresholdSeconds: 30,
  endpointUrl: "https://script.google.com/macros/s/AKfycbx2e3FXlJRG3fodZeLU_KT1IG0FUQRBJfOPLqK4jGl-Ue2aleRmpTLmTrKGgk1rPTkmaA/exec",
  // Must be exactly the same text as SUBMIT_TOKEN in Code.gs.txt. The script
  // refuses any submission that does not carry it. It is not a secret (the
  // page is public); it only stops posts that never loaded this page.
  submitToken: "db8726cfe6f8d1627e645c3d",
  sections: null
};

const BANK = [
  { id: "s1", video_number: 1, video_title: "Introduction", video_url: "",
    question: "Python is a compiled language.", code: null,
    type: "true_false", options: ["True", "False"], correct_answer: "False",
    correct_index: 1, difficulty: "easy", explanation: "Python is interpreted.",
    timestamp: null, source_basis: "sample" },
  { id: "s2", video_number: 1, video_title: "Introduction", video_url: "",
    question: "Which file extension do Python files use?", code: null,
    type: "multiple_choice", options: [".py", ".pt", ".pyt", ".pn"],
    correct_answer: ".py", correct_index: 0, difficulty: "easy",
    explanation: "Python source files end in .py.", timestamp: null, source_basis: "sample" },
  { id: "s3", video_number: 2, video_title: "Variables", video_url: "",
    question: "What does this print?",
    code: "x = 5\ny = '3'\nprint(str(x) + y)",
    type: "multiple_choice", options: ["8", "53", "Error", "5 3"],
    correct_answer: "53", correct_index: 1, difficulty: "easy",
    explanation: "str(5) + '3' concatenates to '53'.", timestamp: null, source_basis: "sample" },
  { id: "s4", video_number: 2, video_title: "Variables", video_url: "",
    question: "Variable names in Python can start with a number.", code: null,
    type: "true_false", options: ["True", "False"], correct_answer: "False",
    correct_index: 1, difficulty: "easy", explanation: "Names must start with a letter or underscore.",
    timestamp: null, source_basis: "sample" },
  { id: "s5", video_number: 3, video_title: "Strings", video_url: "",
    question: "What does this print?",
    code: "s = 'Elzero'\nprint(s[1:4])",
    type: "multiple_choice", options: ["Elz", "lze", "lzer", "Elze"],
    correct_answer: "lze", correct_index: 1, difficulty: "medium",
    explanation: "Slice [1:4] takes indexes 1, 2, 3.", timestamp: null, source_basis: "sample" },
  { id: "s6", video_number: 3, video_title: "Strings", video_url: "",
    question: "What is the output?",
    code: "print('A' * 3)",
    type: "multiple_choice", options: ["AAA", "A3", "Error", "A A A"],
    correct_answer: "AAA", correct_index: 0, difficulty: "easy",
    explanation: "String repetition.", timestamp: null, source_basis: "sample" },
  { id: "s7", video_number: 4, video_title: "Numbers", video_url: "",
    question: "What does this print?",
    code: "print(7 // 2)",
    type: "multiple_choice", options: ["3.5", "3", "4", "Error"],
    correct_answer: "3", correct_index: 1, difficulty: "easy",
    explanation: "// is floor division.", timestamp: null, source_basis: "sample" },
  { id: "s8", video_number: 4, video_title: "Numbers", video_url: "",
    question: "In Python 3, 10 / 5 returns 2 (an int).", code: null,
    type: "true_false", options: ["True", "False"], correct_answer: "False",
    correct_index: 1, difficulty: "easy", explanation: "It returns 2.0 (float).",
    timestamp: null, source_basis: "sample" },
  { id: "s9", video_number: 5, video_title: "Lists", video_url: "",
    question: "What does this print?",
    code: "a = [1, 2, 3]\na.append(4)\nprint(len(a))",
    type: "multiple_choice", options: ["3", "4", "Error", "None"],
    correct_answer: "4", correct_index: 1, difficulty: "easy",
    explanation: "append adds one item.", timestamp: null, source_basis: "sample" },
  { id: "s10", video_number: 5, video_title: "Lists", video_url: "",
    question: "What is the output?",
    code: "a = [1, 2, 3, 4]\nprint(a[-1])",
    type: "multiple_choice", options: ["1", "4", "-1", "Error"],
    correct_answer: "4", correct_index: 1, difficulty: "easy",
    explanation: "Index -1 is the last item.", timestamp: null, source_basis: "sample" },
  { id: "s11", video_number: 6, video_title: "Loops", video_url: "",
    question: "What does this print?",
    code: "for i in range(3):\n    print(i, end=' ')",
    type: "multiple_choice", options: ["0 1 2", "1 2 3", "0 1 2 3", "Error"],
    correct_answer: "0 1 2", correct_index: 0, difficulty: "easy",
    explanation: "range(3) yields 0, 1, 2.", timestamp: null, source_basis: "sample" },
  { id: "s12", video_number: 6, video_title: "Loops", video_url: "",
    question: "break exits only the innermost loop.", code: null,
    type: "true_false", options: ["True", "False"], correct_answer: "True",
    correct_index: 0, difficulty: "medium", explanation: "break leaves the loop it sits in.",
    timestamp: null, source_basis: "sample" },
  { id: "s13", video_number: 7, video_title: "Functions", video_url: "",
    question: "What does this print?",
    code: "def f(a, b=2):\n    return a * b\nprint(f(3))",
    type: "multiple_choice", options: ["5", "6", "9", "Error"],
    correct_answer: "6", correct_index: 1, difficulty: "medium",
    explanation: "b defaults to 2, so 3*2 = 6.", timestamp: null, source_basis: "sample" },
  { id: "s14", video_number: 7, video_title: "Functions", video_url: "",
    question: "A function without a return statement returns 0.", code: null,
    type: "true_false", options: ["True", "False"], correct_answer: "False",
    correct_index: 1, difficulty: "easy", explanation: "It returns None.",
    timestamp: null, source_basis: "sample" },
  { id: "s15", video_number: 8, video_title: "Dictionaries", video_url: "",
    question: "What does this print?",
    code: "d = {'a': 1, 'b': 2}\nprint(d.get('c', 9))",
    type: "multiple_choice", options: ["None", "Error", "9", "1"],
    correct_answer: "9", correct_index: 2, difficulty: "medium",
    explanation: "get returns the default for a missing key.", timestamp: null, source_basis: "sample" },
  { id: "s16", video_number: 8, video_title: "Dictionaries", video_url: "",
    question: "Dictionary keys can repeat.", code: null,
    type: "true_false", options: ["True", "False"], correct_answer: "False",
    correct_index: 1, difficulty: "easy", explanation: "Keys are unique; later values overwrite.",
    timestamp: null, source_basis: "sample" }
];
