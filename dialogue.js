let dialogue = {
  start: {
    text: "Do you trust me?",
    options: [
      {choice:"Yes", next: "yesPath" },
      {choice: "No", next: "noPath" }
    ]
  },

  yesPath: {
    text: "Good.",
    options: [
      {choice: "So where am i, and who are you?", next: "CuriousPath"},
      {choice: "So what do we do now", next: "confusedPath"}
    ]
  },

  noPath: {
    text: "That is unfortunate.",
    options: [
      {choice: "Im sorry, i just don't know you", next: "apologeticPath"},
      {choice: "Can you just tell me where i am?", next: "annoyedPath"}
    ]
  },

  annoyedPath: {
    text: "Idk mate somewhere in the future"
  }
};