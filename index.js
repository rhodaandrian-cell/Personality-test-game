// Import readline
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Quiz categories and questions
const categories = [
  {
    name: "Work",
    questions: [
      {
        question: "In a team meeting, you usually...",
        choices: [
          { text: "Lead the discussion", type: "Leader" },
          { text: "Observe quietly", type: "Observer" },
          { text: "Support others' ideas", type: "Helper" },
          { text: "Make everyone laugh", type: "Entertainer" }
        ]
      },
      {
        question: "When faced with a tight deadline, you...",
        choices: [
          { text: "Plan everything carefully", type: "Leader" },
          { text: "Wait to see how things unfold", type: "Observer" },
          { text: "Help team members finish tasks", type: "Helper" },
          { text: "Stay calm and joke around", type: "Entertainer" }
        ]
      }
    ]
  },
  {
    name: "Social",
    questions: [
      {
        question: "At a party, you are most likely to...",
        choices: [
          { text: "Start conversations with everyone", type: "Leader" },
          { text: "Watch people and analyze", type: "Observer" },
          { text: "Help people feel included", type: "Helper" },
          { text: "Be the life of the party", type: "Entertainer" }
        ]
      },
      {
        question: "When meeting new people, you...",
        choices: [
          { text: "Take the lead in introductions", type: "Leader" },
          { text: "Observe before speaking", type: "Observer" },
          { text: "Offer help or support", type: "Helper" },
          { text: "Crack jokes to break the ice", type: "Entertainer" }
        ]
      }
    ]
  }
];

// Quiz state
let currentQuestionIndex = 0;
let personalityScores = { Leader: 0, Observer: 0, Helper: 0, Entertainer: 0 };
let currentQuestions = [];

// Shuffle helper
function shuffleArray(array) {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

// Choose category
function chooseCategory() {
  console.log("Choose a category:");
  categories.forEach((cat, i) => console.log(`${i + 1}. ${cat.name}`));

  rl.question("Enter category number: ", (answer) => {
    const selectedIndex = parseInt(answer) - 1;
    if (selectedIndex >= 0 && selectedIndex < categories.length) {
      currentQuestions = shuffleArray(categories[selectedIndex].questions);
      startQuiz();
    } else {
      console.log("Invalid choice, try again.");
      chooseCategory();
    }
  });
}

// Start quiz
function startQuiz() {
  console.log(" Welcome to the Personality CLI Quiz!");
  console.log("You have 10 seconds per question. Choose the option that fits you best.\n");

  currentQuestionIndex = 0;
  personalityScores = { Leader: 0, Observer: 0, Helper: 0, Entertainer: 0 };

  showQuestion(currentQuestionIndex);
}

// Show a question
function showQuestion(index) {
  const q = currentQuestions[index];
  console.log("\n" + q.question);
  q.choices.forEach((choice, i) => console.log(`${i + 1}. ${choice.text}`));

  const timer = setTimeout(() => {
    console.log("Time's up!");
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
      showQuestion(currentQuestionIndex);
    } else {
      showResult();
    }
  }, 10000);

  rl.question("Your answer (number): ", (answer) => {
    clearTimeout(timer);
    const userAnswer = parseInt(answer) - 1;

    if (userAnswer >= 0 && userAnswer < q.choices.length) {
      const selectedType = q.choices[userAnswer].type;
      personalityScores[selectedType]++;
    } else {
      console.log("Invalid choice, no points awarded.");
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
      showQuestion(currentQuestionIndex);
    } else {
      showResult();
    }
  });
}

// Show result
function showResult() {
  const result = Object.keys(personalityScores).reduce((a, b) =>
    personalityScores[a] >= personalityScores[b] ? a : b
  );

  console.log(`Your personality type is: ${result}`);
  console.log("Your scores:", personalityScores);

  rl.question("Do you want to try another category? (y/n): ", (answer) => {
    if (answer.toLowerCase() === "y") {
      chooseCategory();
    } else {
      console.log("Thanks for playing! Goodbye ... Now you know your personality :)");
      rl.close();
    }
  });
}

// Start the program
chooseCategory();

