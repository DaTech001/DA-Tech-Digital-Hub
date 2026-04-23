import { useEffect } from "react";
import ProjectsSection from "../components/ProjectsSection";

const Project = () => {
  useEffect(() => {
    document.title = "DA-Tech Digital Hub - Our Projects";
  }, []);

  return (
    <div className="min-h-screen py-16">
      <ProjectsSection />
    </div>
  );
};
9
export default Project;