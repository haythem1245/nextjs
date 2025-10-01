import React from "react";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, image }) => {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "1rem", width: "250px" }}>
      <Image src={image} alt={title} width={200} height={120} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ProjectCard;
