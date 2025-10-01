import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About: React.FC = () => {
  return (
    <>
      <Navbar />
      <main style={{ padding: "2rem" }}>
        <h1>À propos de moi</h1>
        <p>Je suis un développeur passionné, spécialisé en React, Node.js et Next.js.</p>
      </main>
      <Footer />
    </>
  );
};

export default About;

