export type Gradient = {
  name: string;
  value: string;
};

export const gradients: Gradient[] = [
  {
    name: "Sunset",
    value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    name: "Ocean",
    value: "linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)",
  },
  {
    name: "Ember",
    value: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    name: "Forest",
    value: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
  },
  {
    name: "Midnight",
    value: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
  },
  {
    name: "Peach",
    value: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
  },
];

export type CodeTheme = {
  name: string;
  hljs: string;
  bg: string;
  text: string;
  titleBar: string;
  dots: [string, string, string];
};

export const codeThemes: CodeTheme[] = [
  {
    name: "One Dark",
    hljs: "atom-one-dark",
    bg: "#282c34",
    text: "#abb2bf",
    titleBar: "#21252b",
    dots: ["#ff5f57", "#febc2e", "#28c840"],
  },
  {
    name: "GitHub Dark",
    hljs: "github-dark",
    bg: "#0d1117",
    text: "#c9d1d9",
    titleBar: "#161b22",
    dots: ["#ff5f57", "#febc2e", "#28c840"],
  },
  {
    name: "Nord",
    hljs: "nord",
    bg: "#2e3440",
    text: "#d8dee9",
    titleBar: "#272c36",
    dots: ["#ff5f57", "#febc2e", "#28c840"],
  },
  {
    name: "Dracula",
    hljs: "dracula",
    bg: "#282a36",
    text: "#f8f8f2",
    titleBar: "#21222c",
    dots: ["#ff5f57", "#febc2e", "#28c840"],
  },
];
