import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/PrijetctCard";

const Projects: React.FC = () => {
  return (
    <>
      <Navbar />
      <main style={{ padding: "2rem" }}>
        <h1>Mes Projets</h1>
        <div style={{ display: "flex", gap: "1rem" }}>
          <ProjectCard title="Projet 1" description="Un super projet avec Next.js" image="/projet1.png" />
          <ProjectCard title="Projet 2" description="Un projet mobile avec React Native" image="/projet2.png" />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Projects;
