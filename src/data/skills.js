// level: 1 = Learning, 2 = Familiar, 3 = Comfortable
// ✏️ Change the numbers to match your honest level. Use `key` for items that need translation.
export const skillGroups = [
  { id: "languages", icon: "Code2", items: [
    { name: "C++", level: 2 }, { name: "Java", level: 2 }, { name: "JavaScript", level: 1 },
  ]},
  { id: "frontend", icon: "Layout", items: [
    { name: "HTML", level: 2 }, { name: "CSS", level: 2 },
  ]},
  { id: "database", icon: "Database", items: [
    { name: "MySQL", level: 2 }, { name: "JDBC", level: 1 },
  ]},
  { id: "tools", icon: "Wrench", items: [
    { name: "Visual Studio Code", level: 3 }, { name: "MySQL Workbench", level: 2 },
    { name: "Git", level: 1 }, { name: "GitHub", level: 1 },
  ]},
  { id: "cs", icon: "Cpu", items: [
    { key: "oop", level: 2 }, { key: "dataStructures", level: 1 }, { key: "dbDesign", level: 2 },
  ]},
];
