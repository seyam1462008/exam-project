// SSC Questions
export const sscQuestions = [
  {
    id: 1,
    question: "বাংলাদেশের স্বাধীনতা দিবস কবে?",
    options: ["২১ মার্চ", "২৬ মার্চ", "১৬ ডিসেম্বর", "১৪ এপ্রিল"],
    correct: 1,
    subject: "সাধারণ জ্ঞান"
  },
  {
    id: 2,
    question: "পদ্মা সেতুর দৈর্ঘ্য কত কিমি?",
    options: ["৪.৮ কিমি", "৫.৫ কিমি", "৬.১৫ কিমি", "৭.২ কিমি"],
    correct: 2,
    subject: "সাধারণ জ্ঞান"
  },
  {
    id: 3,
    question: "x + y = 10 এবং x - y = 4 হলে x এর মান কত?",
    options: ["৫", "৬", "৭", "৮"],
    correct: 2,
    subject: "গণিত"
  },
  {
    id: 4,
    question: "'Book' এর বাংলা অর্থ কী?",
    options: ["খাতা", "বই", "কলম", "টেবিল"],
    correct: 1,
    subject: "ইংরেজি"
  },
  {
    id: 5,
    question: "পানির রাসায়নিক সংকেত কী?",
    options: ["CO₂", "H₂O", "NaCl", "O₂"],
    correct: 1,
    subject: "বিজ্ঞান"
  }
];

// HSC Questions
export const hscQuestions = [
  {
    id: 1,
    question: "বাংলাদেশের জাতীয় কবি কে?",
    options: ["রবীন্দ্রনাথ ঠাকুর", "কাজী নজরুল ইসলাম", "জসীম উদদীন", "শামসুর রাহমান"],
    correct: 1,
    subject: "বাংলা"
  },
  {
    id: 2,
    question: "ত্রিভুজের তিন কোণের সমষ্তি কত?",
    options: ["৯০°", "১৮০°", "২৭০°", "৩৬০°"],
    correct: 1,
    subject: "গণিত"
  },
  {
    id: 3,
    question: "Newton's first law is also known as?",
    options: ["Law of acceleration", "Law of inertia", "Law of action-reaction", "Law of gravity"],
    correct: 1,
    subject: "পদার্থবিজ্ঞান"
  },
  {
    id: 4,
    question: "DNA এর পূর্ণরূপ কী?",
    options: ["Deoxyribonucleic Acid", "Dioxinucleic Acid", "Deoxyribose Nucleic Alkali", "None"],
    correct: 0,
    subject: "জীববিজ্ঞান"
  },
  {
    id: 5,
    question: "বাংলাদেশের সর্বোচ্চ শৃঙ্গ কোনটি?",
    options: ["কেওক্রাডং", "তাজিংডং", "এভারেস্ট", "নীলগিরি"],
    correct: 1,
    subject: "সাধারণ জ্ঞান"
  }
];

// Admission Questions (DU)
export const admissionQuestions = [
  {
    id: 1,
    question: "ঢাকা বিশ্ববিদ্যালয় প্রতিষ্ঠিত হয় কবে?",
    options: ["১৯১১", "১৯২১", "১৯৩১", "১৯৪৭"],
    correct: 1,
    subject: "সাধারণ জ্ঞান"
  },
  {
    id: 2,
    question: "lim(x→0) sinx/x = ?",
    options: ["0", "1", "∞", "undefined"],
    correct: 1,
    subject: "গণিত"
  },
  {
    id: 3,
    question: "Which one is a verb?",
    options: ["Beautiful", "Quickly", "Run", "Happiness"],
    correct: 2,
    subject: "ইংরেজি"
  },
  {
    id: 4,
    question: "পরমাণুর নিউক্লিয়াসে কী থাকে?",
    options: ["শুধু প্রোটন", "প্রোটন ও নিউট্রন", "শুধু ইলেকট্রন", "নিউট্রন ও ইলেকট্রন"],
    correct: 1,
    subject: "পদার্থবিজ্ঞান"
  },
  {
    id: 5,
    question: "বাংলাদেশের মোট আসন সংখ্যা কত?",
    options: ["৩০০", "৩৫০", "৩০০+৫০", "৪০০"],
    correct: 2,
    subject: "নাগরিক শিক্ষা"
  }
];

// Exam categories and metadata
export const examCategories = [
  {
    id: 'ssc',
    name: 'SSC পরীক্ষা',
    icon: '📚',
    description: 'মাধ্যমিক স্কুল সার্টিফিকেট প্রস্তুতি',
    subjects: ['বাংলা', 'ইংরেজি', 'গণিত', 'বিজ্ঞান', 'সাধারণ জ্ঞান'],
    totalExams: 15
  },
  {
    id: 'hsc',
    name: 'HSC পরীক্ষা',
    icon: '🎓',
    description: 'উচ্চ মাধ্যমিক সার্টিফিকেট প্রস্তুতি',
    subjects: ['বাংলা', 'ইংরেজি', 'গণিত', 'পদার্থবিজ্ঞান', 'রসায়ন', 'জীববিজ্ঞান'],
    totalExams: 20
  },
  {
    id: 'admission',
    name: 'ভর্তি পরীক্ষা',
    icon: '🏛️',
    description: 'বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি',
    subjects: ['বাংলা', 'ইংরেজি', 'গণিত', 'পদার্থবিজ্ঞান', 'রসায়ন', 'সাধারণ জ্ঞান'],
    totalExams: 25
  },
  {
    id: 'job',
    name: 'চাকরির পরীক্ষা',
    icon: '💼',
    description: 'সরকারি ও বেসরকারি চাকরি প্রস্তুতি',
    subjects: ['বাংলা', 'ইংরেজি', 'গণিত', 'সাধারণ জ্ঞান', 'কম্পিউটার'],
    totalExams: 30
  }
];

// Sample exams for each category
export const exams = {
  ssc: [
    { id: 'ssc-bn-1', title: 'SSC বাংলা মডেল টেস্ট', subject: 'বাংলা', questions: 25, time: 30, difficulty: 'মাঝারি' },
    { id: 'ssc-en-1', title: 'SSC English Model Test', subject: 'ইংরেজি', questions: 25, time: 30, difficulty: 'মাঝারি' },
    { id: 'ssc-math-1', title: 'SSC গণিত মডেল টেস্ট', subject: 'গণিত', questions: 25, time: 30, difficulty: 'কঠিন' },
    { id: 'ssc-gk-1', title: 'SSC সাধারণ জ্ঞান টেস্ট', subject: 'সাধারণ জ্ঞান', questions: 20, time: 25, difficulty: 'সহজ' }
  ],
  hsc: [
    { id: 'hsc-bn-1', title: 'HSC বাংলা মডেল টেস্ট', subject: 'বাংলা', questions: 30, time: 35, difficulty: 'মাঝারি' },
    { id: 'hsc-en-1', title: 'HSC English Model Test', subject: 'ইংরেজি', questions: 30, time: 35, difficulty: 'মাঝারি' },
    { id: 'hsc-math-1', title: 'HSC উচ্চতর গণিত টেস্ট', subject: 'গণিত', questions: 30, time: 40, difficulty: 'কঠিন' },
    { id: 'hsc-phy-1', title: 'HSC পদার্থবিজ্ঞান টেস্ট', subject: 'পদার্থবিজ্ঞান', questions: 25, time: 30, difficulty: 'কঠিন' }
  ],
  admission: [
    { id: 'du-a-1', title: 'ঢাকা বিশ্ববিদ্যালয় A ইউনিট মডেল', subject: 'বিজ্ঞান', questions: 60, time: 60, difficulty: 'কঠিন' },
    { id: 'du-c-1', title: 'ঢাকা বিশ্ববিদ্যালয় C ইউনিট মডেল', subject: 'ব্যবসায়', questions: 60, time: 60, difficulty: 'কঠিন' },
    { id: 'cu-1', title: 'চট্টগ্রাম বিশ্ববিদ্যালয় মডেল', subject: 'সকল', questions: 60, time: 60, difficulty: 'কঠিন' },
    { id: 'ju-1', title: 'জাহাঙ্গীরনগর বিশ্ববিদ্যালয় মডেল', subject: 'সকল', questions: 60, time: 60, difficulty: 'কঠিন' }
  ],
  job: [
    { id: 'bcs-1', title: 'BCS প্রিলিমিনারি মডেল', subject: 'সকল', questions: 100, time: 60, difficulty: 'কঠিন' },
    { id: 'bank-1', title: 'ব্যাংক নিয়োগ মডেল', subject: 'গণিত+ইংরেজি', questions: 80, time: 60, difficulty: 'মাঝারি' },
    { id: 'govt-1', title: 'সরকারি চাকরি মডেল', subject: 'সকল', questions: 70, time: 50, difficulty: 'মাঝারি' }
  ]
};
