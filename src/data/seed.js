export const users = [
  { id: "admin1", name: "Prof. Ahmed", role: "admin" },
  { id: "admin2", name: "Prof. Sara", role: "admin" },
  { id: "student1", name: "Ali Khan", role: "student" },
  { id: "student2", name: "Fatima Noor", role: "student" },
  { id: "student3", name: "Usman Tariq", role: "student" },
  { id: "student4", name: "Ayesha Malik", role: "student" },
  { id: "student5", name: "Bilal Hussain", role: "student" },
];

export const seedAssignments = [
  {
    id: "a1",
    title: "React Components Practice",
    description: "Build reusable card and button components.",
    dueDate: "2026-12-28",
    driveLink: "https://drive.google.com/",
    createdBy: "admin1",
    assignedTo: ["student1", "student2", "student3", "student4", "student5"],
    submissions: { student1: true, student2: false, student3: true, student4: false, student5: false },
  },
  {
    id: "a2",
    title: "Tailwind Layout Assignment",
    description: "Create a responsive dashboard layout.",
    dueDate: "2026-12-30",
    driveLink: "https://drive.google.com/",
    createdBy: "admin2",
    assignedTo: ["student1", "student3"],
    submissions: { student1: false, student3: false },
  },
];