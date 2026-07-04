import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import AboutUs from "../components/AboutUs"; // Imported here!

function About() {
  return (
    <>
      <Navbar />
      <Hero 
        cName="hero-mid" 
        heroImg="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021" 
        title="About Us" 
        btnClass="hide"
      />
      <AboutUs /> {/* Injected directly here */}
      <Footer />
    </>
  );
}

export default About;