import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Trip from "../components/Trip";
import ServiceDetails from "../components/ServiceDetails"; // Imported here!
import Footer from "../components/Footer";

function Service() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroImg="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1968"
        title="Our Services"
        btnClass="hide"
      />
      <Trip />
      <ServiceDetails /> {/* Mounted directly here */}
      <Footer />
    </>
  );
}

export default Service;