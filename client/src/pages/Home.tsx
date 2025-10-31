import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import SummarySection from "@/components/SummarySection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import LanguagesSection from "@/components/LanguagesSection";
import Footer from "@/components/Footer";
import profilePhoto from "@assets/photo_1761936488801.jpg";

export default function Home() {
  const handleDownloadResume = () => {
    console.log("Download resume triggered");
    window.open("/attached_assets/saksham resume new (1)_1761936273088.pdf", "_blank");
  };

  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python", "R", "HTML", "CSS"],
    },
    {
      category: "Machine Learning & AI",
      skills: [
        "Supervised Learning",
        "Unsupervised Learning",
        "Deep Learning",
        "Neural Networks",
        "TensorFlow",
        "Keras",
        "Predictive Analytics",
        "Classification & Regression",
      ],
    },
    {
      category: "Data Analysis & Visualization",
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-Learn", "Data Preprocessing", "Feature Engineering"],
    },
    {
      category: "Technical Skills",
      skills: [
        "Model Development & Training",
        "Model Evaluation & Deployment",
        "Data Visualization",
        "Algorithm Optimization",
        "Web Development",
      ],
    },
    {
      category: "Soft Skills",
      skills: [
        "Project Management",
        "Team Leadership",
        "Communication",
        "Critical Thinking",
        "Problem Solving",
        "Stakeholder Management",
        "Mentoring & Teaching",
        "Time Management",
        "Collaboration",
      ],
    },
  ];

  const experiences = [
    {
      title: "Project Manager",
      company: "NOVA INFO TECHNOLOGIES",
      location: "India",
      startDate: "Present",
      endDate: "Present",
      current: true,
      responsibilities: [
        "Leading cross-functional teams to deliver data-driven software solutions and AI/ML projects",
        "Coordinating project timelines, resource allocation, and stakeholder communication to ensure successful project delivery",
        "Implementing agile methodologies and best practices to optimize team productivity and project outcomes",
      ],
    },
    {
      title: "Data Science Intern",
      company: "NIELIT Ropar",
      location: "Ropar, Punjab",
      startDate: "Ongoing",
      endDate: "Ongoing",
      current: true,
      responsibilities: [
        "Conducting comprehensive research on emerging data science topics and machine learning algorithms",
        "Supporting administrative functions and contributing to data analysis projects for organizational initiatives",
        "Mentoring and teaching students on data science fundamentals, Python programming, and statistical analysis techniques",
        "Collaborating with senior researchers on real-world data science applications and industry case studies",
      ],
    },
    {
      title: "Service Advisor",
      company: "Renault Showroom",
      location: "Jalandhar, Punjab",
      startDate: "Jul 2022",
      endDate: "Aug 2022",
      current: false,
      responsibilities: [
        "Delivered exceptional customer service by accurately diagnosing vehicle issues, offering clear repair solutions, and resolving concerns with transparency—building long-term customer trust",
        "Enhanced operational efficiency by 15% through effective collaboration with technicians, streamlined workflows, and optimized scheduling and resource allocation",
        "Maintained advanced knowledge of Renault systems and service protocols to ensure precise diagnostics and high service reliability",
      ],
    },
  ];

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

  const education = [
    {
      degree: "B.Tech. (Artificial Intelligence & Machine Learning)",
      institution: "DAV Institute of Engineering & Technology",
      location: "Jalandhar, Punjab",
      startDate: "Mar 2022",
      endDate: "Present",
      grade: "CGPA: 7.8",
    },
    {
      degree: "Diploma (Automobile Engineering)",
      institution: "Mehr Chand Polytechnic College",
      location: "Jalandhar, Punjab",
      startDate: "Mar 2021",
      endDate: "Oct 2023",
      grade: "CGPA: 8.0",
    },
    {
      degree: "12th Grade",
      institution: "Amarnath Hindu High School",
      location: "Kapurthala, Punjab",
      startDate: "Mar 2021",
      endDate: "Jun 2022",
      grade: "Percentage: 84%",
    },
    {
      degree: "10th Grade",
      institution: "LJN.DAV Model School",
      location: "Jalandhar, Punjab",
      startDate: "Mar 2019",
      endDate: "Jul 2020",
      grade: "Percentage: 75%",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation onDownloadResume={handleDownloadResume} />

      <HeroSection
        name="Saksham"
        title="AI/ML Engineer"
        email="saksham635automobile@gmail.com"
        phone="620783462"
        location="Jalandhar, Punjab, India"
        linkedinUrl="https://linkedin.com"
        photoUrl={profilePhoto}
        onDownloadResume={handleDownloadResume}
      />

      <SummarySection
        summary="Final-year B.Tech student specializing in Artificial Intelligence and Machine Learning, with a strong foundation in data analysis, data visualization, model development, and model training. Proficient in Python, TensorFlow, Scikit-learn, Pandas, NumPy, and Matplotlib, with additional experience in web development using HTML and CSS. Holds a Diploma in Automobile Engineering and hands-on industry experience at Renault, blending practical engineering knowledge with advanced computational skills. Passionate about applying machine learning algorithms, deep learning techniques, and predictive analytics to design data-driven solutions that enhance decision-making and efficiency. Skilled in data preprocessing, feature engineering, model evaluation, and deployment, with a strong interest in developing AI systems for automation and intelligent insights."
      />

      <SkillsSection skillCategories={skillCategories} />

      <ExperienceSection experiences={experiences} />

      <ProjectsSection projects={projects} />

      <EducationSection education={education} />

      <LanguagesSection languages={["English", "Hindi", "Punjabi"]} />

      <Footer
        name="Saksham"
        email="saksham635automobile@gmail.com"
        phone="620783462"
        location="Jalandhar, Punjab, India"
        linkedinUrl="https://linkedin.com"
      />
    </div>
  );
}
