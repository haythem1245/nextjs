import Link from "next/link";
import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav style={{ padding: "1rem", background: "#f0f0f0" }}>
      <Link href="/">Accueil</Link> |{" "}
      <Link href="/about">À propos</Link> |{" "}
      <Link href="/projects">Projets</Link> |{" "}
      <Link href="/contact">Contact</Link>
    </nav>
  );
};

export default Navbar;
