import ProjectsSection from "../ProjectsSection";

export default function ProjectsSectionExample() {
  const projects = [
    {
      title: "Study Guide Blog Website",
      description:
        "'Study Guide' is your go-to resource for academic support, study strategies, and college life tips. From mastering tough subjects and exam prep to improving productivity and career planning, we help students navigate college with confidence. Learn smarter, grow faster, and make the most of your college journey.",
      technologies: ["Web Development", "Content Management", "UI/UX Design"],
    },
    {
      title: "Car Price Prediction Model",
      description:
        "Developed a machine learning model to predict used car prices based on features like brand, model year, mileage, and condition. Utilized regression algorithms and feature engineering to achieve high prediction accuracy, helping buyers and sellers make informed decisions.",
      technologies: ["Python", "Scikit-Learn", "Pandas", "Data Visualization"],
    },
    {
      title: "Heart Disease Prediction System",
      description:
        "Built a predictive analytics system using machine learning to assess heart disease risk based on medical parameters. Implemented classification algorithms to identify high-risk patients, supporting early intervention and preventive healthcare strategies.",
      technologies: [
        "Machine Learning",
        "Python",
        "Classification",
        "Healthcare Analytics",
      ],
    },
  ];

  return <ProjectsSection projects={projects} />;
}
