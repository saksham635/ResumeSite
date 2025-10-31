import SkillsSection from "../SkillsSection";

export default function SkillsSectionExample() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python", "R", "SQL"],
    },
    {
      category: "Machine Learning & AI",
      skills: [
        "Supervised Learning",
        "Unsupervised Learning",
        "Deep Learning",
        "Neural Networks",
      ],
    },
    {
      category: "Data Analysis & Visualization",
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-Learn"],
    },
    {
      category: "Soft Skills",
      skills: [
        "Communication",
        "Critical Thinking",
        "Problem Solving",
        "Interpersonal Skills",
      ],
    },
    {
      category: "Tools & Technologies",
      skills: ["Data Analytics", "Web Development", "Research"],
    },
  ];

  return <SkillsSection skillCategories={skillCategories} />;
}
