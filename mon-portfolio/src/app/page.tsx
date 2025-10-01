import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
   <>
      <Navbar/>
      <main style={{ textAlign: "center", padding: "2rem" }}>
        <h1>Bienvenue sur mon Portfolio</h1>
        <Image src="/profile.jpg" alt="Photo de profil" width={150} height={150} style={{ borderRadius: "50%" }} />
        <p>Je suis développeur Full Stack passionné par le web moderne 🚀</p>
      </main>
      <Footer />
    </>
    
  );
}
