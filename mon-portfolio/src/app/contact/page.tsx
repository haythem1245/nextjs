import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact: React.FC = () => {
  return (
    <>
      <Navbar />
      <main style={{ padding: "2rem" }}>
        <h1>Contactez-moi</h1>
        <p>Email : <a href="mailto:monemail@example.com">monemail@example.com</a></p>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
