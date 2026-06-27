window.COURSE_DATA = {
  id: "starter-formula-course",
  title: "Energy Change Quest",
  section: "Section 1, Unit 1",
  unitTitle: "Understand the Formula",
  sourcePolicy: "source-faithful",
  mascotName: "Mika",
  coachLine: "Do not memorize first. Predict, test, then explain.",
  learningScience: ["retrieval-practice", "spaced-review", "interleaving", "worked-examples", "self-explanation", "dual-coding", "cognitive-load-control", "transfer"],
  sound: {
    enabledByDefault: true,
    correctHz: 740,
    incorrectHz: 180,
    navigateHz: 440
  },
  glossary: {
    "Kinetic energy": "Energy an object has because it moves.",
    "Mass": "How much matter is in an object, measured in kilograms in the formula.",
    "Velocity": "Speed with direction. In this formula, velocity is squared.",
    "Squared": "Multiplied by itself, so doubling velocity makes four times the kinetic energy."
  },
  competencies: [
    { id: "terms", label: "Terms", masteryThreshold: 2 },
    { id: "formula", label: "Formula meaning", masteryThreshold: 2 },
    { id: "process", label: "Worked process", masteryThreshold: 2 },
    { id: "transfer", label: "Transfer", masteryThreshold: 1 }
  ],
  sourceCoverage: [
    { id: "SRC-001", type: "definition", source: "fixture line 1", text: "Kinetic energy is energy of motion.", coveredBy: ["guide-terms", "yes-no-motion", "match-terms"] },
    { id: "SRC-002", type: "formula", source: "fixture line 2", text: "KE = 1/2 mv^2.", coveredBy: ["guide-terms", "formula-check", "worked-order", "energy-sim"] },
    { id: "SRC-003", type: "example", source: "fixture line 3", text: "A faster object has much more kinetic energy.", coveredBy: ["energy-sim", "self-explain-speed", "transfer-explain"] },
    { id: "SRC-004", type: "process", source: "fixture line 4", text: "Substitute mass and velocity, square velocity, multiply.", coveredBy: ["worked-order"] },
    { id: "SRC-005", type: "edge-case", source: "fixture line 5", text: "Velocity matters more than mass because it is squared.", coveredBy: ["formula-check", "energy-sim", "boss-question", "transfer-explain"] }
  ],
  chapters: [
    {
      id: "chapter-1",
      title: "Formula Foundations",
      pages: ["guide-terms", "match-terms", "yes-no-motion"]
    },
    {
      id: "chapter-2",
      title: "Use and Test",
      pages: ["formula-check", "worked-order", "energy-sim"]
    },
    {
      id: "chapter-3",
      title: "Explain and Transfer",
      pages: ["boss-question", "self-explain-speed", "transfer-explain"]
    }
  ],
  activities: [
    {
      id: "guide-terms", type: "guide", title: "Build the meaning", objective: "Connect each word in the formula to a physical idea.", minutes: 3, xp: 10, competencyId: "terms", bloomLevel: "understand", priorKnowledge: "You have seen speed and weight in everyday life.", transferPrompt: "Find a moving object nearby and name its mass and velocity idea.", sourceRefs: ["SRC-001", "SRC-002"], prompt: "Tap terms before continuing.",
      body: [{ text: "Kinetic energy", term: "Kinetic energy" }, { text: " uses " }, { text: "mass", term: "Mass" }, { text: " and " }, { text: "velocity", term: "Velocity" }, { text: ". v is " }, { text: "squared", term: "Squared" }, { text: ", so speed matters a lot." }],
      correctFeedback: "Good. The symbols now have meaning, not just letters."
    },
    {
      id: "match-terms", type: "matching", title: "Match formula parts", objective: "Pair each term with its job.", minutes: 3, xp: 15, competencyId: "terms", bloomLevel: "remember", priorKnowledge: "Use the term popup meanings.", transferPrompt: "Use these meanings when reading a new energy problem.", sourceRefs: ["SRC-001", "SRC-002"], prompt: "Select all matching pairs.",
      pairs: [{ left: "m", right: "mass" }, { left: "v", right: "velocity" }, { left: "v^2", right: "velocity times itself" }],
      correctFeedback: "Matched. Now the formula is readable.", incorrectFeedback: "Check the symbol meanings again."
    },
    {
      id: "yes-no-motion", type: "yes-no", title: "Fast recall", objective: "Retrieve the definition before more formula work.", minutes: 1, xp: 10, competencyId: "terms", bloomLevel: "remember", priorKnowledge: "Kinetic energy means energy of motion.", transferPrompt: "Name one object that has kinetic energy right now.", sourceRefs: ["SRC-001"], prompt: "Does a moving ball have kinetic energy?",
      options: [{ text: "Yes", correct: true }, { text: "No", correct: false }],
      correctFeedback: "Yes. Motion is the defining idea.", incorrectFeedback: "Kinetic energy is energy of motion."
    },
    {
      id: "formula-check", type: "true-false", title: "Misconception check", objective: "Catch the common mistake about velocity.", minutes: 2, xp: 10, competencyId: "formula", bloomLevel: "understand", priorKnowledge: "Velocity is squared in the source formula.", transferPrompt: "Predict what happens if velocity doubles.", sourceRefs: ["SRC-002", "SRC-005"], prompt: "Doubling velocity only doubles kinetic energy.", expected: false,
      correctFeedback: "Right. Because velocity is squared, doubling it makes four times the energy.", incorrectFeedback: "Look at v^2: doubled velocity is multiplied by itself."
    },
    {
      id: "worked-order", type: "ordering", title: "Order the worked example", objective: "Use the formula in the right sequence.", minutes: 4, xp: 20, competencyId: "process", bloomLevel: "apply", priorKnowledge: "You know what m, v and v^2 mean.", transferPrompt: "Use the same order with new numbers.", sourceRefs: ["SRC-002", "SRC-004"], prompt: "Click the steps in order.",
      items: ["Write KE = 1/2 mv^2.", "Substitute mass and velocity.", "Square the velocity.", "Multiply by mass and one half."],
      correctFeedback: "That sequence prevents most formula mistakes.", incorrectFeedback: "Square velocity before the final multiplication."
    },
    {
      id: "energy-sim", type: "simulation", title: "Change the model", objective: "See which variable changes energy most.", minutes: 5, xp: 25, competencyId: "formula", bloomLevel: "analyze", priorKnowledge: "Mass is linear; velocity is squared.", transferPrompt: "Predict the highest energy option before clicking.", sourceRefs: ["SRC-002", "SRC-003", "SRC-005"], prompt: "Pick the hotspot that represents the variable with squared influence.",
      simulation: { hotspots: [{ label: "Mass", correct: false, hint: "Mass matters, but it is not squared." }, { label: "Velocity", correct: true, hint: "Velocity is squared, so it dominates changes." }, { label: "One half", correct: false, hint: "The constant scales every result equally." }] },
      correctFeedback: "Yes. Squared velocity is the big lever.", incorrectFeedback: "Find the part marked with the exponent."
    },
    {
      id: "boss-question", type: "multiple-choice", title: "Boss question", objective: "Choose the best explanation.", minutes: 3, xp: 20, competencyId: "formula", bloomLevel: "evaluate", priorKnowledge: "Use the simulation result.", transferPrompt: "Explain why road speed changes crash energy so strongly.", sourceRefs: ["SRC-005"], prompt: "Why does velocity often matter more than mass for kinetic energy changes?",
      options: [{ text: "Because mass is ignored.", correct: false }, { text: "Because velocity is squared.", correct: true }, { text: "Because one half removes mass.", correct: false }, { text: "Because velocity is always bigger than mass.", correct: false }],
      correctFeedback: "Exactly. The exponent changes the relationship.", incorrectFeedback: "The key source detail is v^2."
    },
    {
      id: "self-explain-speed", type: "self-explanation", title: "Explain the speed effect", objective: "Explain the example in your own words.", minutes: 3, xp: 20, competencyId: "transfer", bloomLevel: "analyze", priorKnowledge: "The simulation showed velocity has squared influence.", transferPrompt: "Use the same reasoning for a skateboard, bike or car.", sourceRefs: ["SRC-003", "SRC-005"], prompt: "Why can a faster object gain much more kinetic energy than a slower one?", minLength: 55, sentenceStarters: ["A faster object gains much more kinetic energy because..."],
      correctFeedback: "Good. Explaining the exponent is the point.", incorrectFeedback: "Mention that velocity is squared, not just added."
    },
    {
      id: "transfer-explain", type: "transfer", title: "Explain a new case", objective: "Transfer the source idea to a fresh example.", minutes: 4, xp: 25, competencyId: "transfer", bloomLevel: "create", priorKnowledge: "You have used terms, sequence and simulation.", transferPrompt: "Use your own example with a bicycle, ball or car.", sourceRefs: ["SRC-003", "SRC-005"], prompt: "Explain why a small fast object can have surprising kinetic energy.", minLength: 60, sentenceStarters: ["A small fast object can have high energy because..."],
      correctFeedback: "That explanation shows transfer, not surface memorization.", incorrectFeedback: "Include velocity squared and compare it with mass."
    }
  ]
};
