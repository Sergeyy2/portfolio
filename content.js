/*
 * YOUR PORTFOLIO CONTENT
 * Replace the sample text below when you're ready. Keep the quotes and commas.
 * Leave email, github, image, and link URLs empty until you have real ones.
 * Image paths are relative to index.html, e.g. "assets/my-game.jpg".
 */
window.portfolio = {
  name: "Your Name",
  introduction:
    "I build games on Roblox and explore questions through research. Here’s a closer look at my projects and what I learn along the way.",
  about: {
    heading: "A space for your story, beyond the projects.",
    description:
      "Add a short introduction about yourself, what sparked your interest in game development and research, and what you hope to explore at university.",
    interests: ["Game development", "Research", "Creative problem-solving"],
    note: "Your background, interests, and next chapter — in your own words.",
  },
  contact: {
    description: "For questions about my projects, research, or university application.",
    email: "",
    github: "",
  },
  // Change to false once you've replaced the placeholder project content.
  showWorkInProgressNote: true,
  projects: [
    {
      id: "game-one",
      number: "01",
      category: "Game development",
      platform: "Roblox",
      title: "Roblox game 01",
      summary: "Your first game, the world you created, and the experience you designed for players.",
      theme: "sage",
      placeholderImage: "assets/game-one.svg",
      image: "",
      imageAlt: "",
      imageCaption: "Game screenshot coming soon",
      status: "Project details coming soon",
      metadata: [
        { label: "My role", value: "To be added" },
        { label: "Timeline", value: "To be added" },
        { label: "Tools", value: "To be added" },
      ],
      sections: [
        { title: "The idea", text: "Introduce your game: what players do, who it is for, and why you wanted to create it." },
        { title: "My contribution", text: "Describe what you personally designed, programmed, or built. If you worked with a team, explain your specific responsibilities." },
        { title: "A challenge I solved", text: "Share one concrete challenge, how you approached it, and why you chose that solution." },
        { title: "Results & reflection", text: "Add the outcome, any verified player feedback or metrics, and what you learned. Explain what you would improve next." },
      ],
      links: [
        { label: "Play on Roblox", url: "" },
        { label: "View code", url: "" },
      ],
    },
    {
      id: "game-two",
      number: "02",
      category: "Game development",
      platform: "Roblox",
      title: "Roblox game 02",
      summary: "Another playable idea. A space to share a different challenge and the skills you developed.",
      theme: "sand",
      placeholderImage: "assets/game-two.svg",
      image: "",
      imageAlt: "",
      imageCaption: "Game screenshot coming soon",
      status: "Project details coming soon",
      metadata: [
        { label: "My role", value: "To be added" },
        { label: "Timeline", value: "To be added" },
        { label: "Tools", value: "To be added" },
      ],
      sections: [
        { title: "The idea", text: "Introduce your second game and what makes its gameplay or design different from your first project." },
        { title: "My contribution", text: "Describe the systems, mechanics, environments, or other elements you created yourself. Credit any collaborators." },
        { title: "A challenge I solved", text: "Explain a technical or design challenge and how you tested and improved your solution." },
        { title: "Results & reflection", text: "Share the outcome, evidence of impact if available, and how this project helped you grow as a developer." },
      ],
      links: [
        { label: "Play on Roblox", url: "" },
        { label: "View code", url: "" },
      ],
    },
    {
      id: "research",
      number: "03",
      category: "Research",
      platform: "Research project",
      title: "A question worth exploring",
      summary: "Your research topic, the question that started it, and the insights you discovered along the way.",
      theme: "blue",
      placeholderImage: "assets/research.svg",
      image: "",
      imageAlt: "",
      imageCaption: "Research visual coming soon",
      status: "Project details coming soon",
      metadata: [
        { label: "Research area", value: "To be added" },
        { label: "Timeline", value: "To be added" },
        { label: "My role", value: "To be added" },
      ],
      sections: [
        { title: "The research question", text: "State your main question and explain why it matters. Add a little context for a reader who is new to the subject." },
        { title: "Methods & my contribution", text: "Explain how you investigated the question, what sources or data you used, and which work was your own. Credit any supervisors or collaborators." },
        { title: "Findings & limitations", text: "Summarize your findings using evidence. Be clear about the limitations of your methods and conclusions." },
        { title: "What I learned", text: "Reflect on what the research taught you and which questions you would explore next." },
      ],
      links: [
        { label: "Read the paper", url: "" },
        { label: "Supporting materials", url: "" },
      ],
    },
  ],
};
