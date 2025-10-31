import ExperienceSection from "../ExperienceSection";

export default function ExperienceSectionExample() {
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

  return <ExperienceSection experiences={experiences} />;
}
