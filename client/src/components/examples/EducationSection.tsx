import EducationSection from "../EducationSection";

export default function EducationSectionExample() {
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

  return <EducationSection education={education} />;
}
