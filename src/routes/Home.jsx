import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Destination from "../components/Destination";
import Trip from "../components/Trip";
import Footer from "../components/Footer"; // Imported!

function Home() {
  return (
    <>
      <Navbar />
      <Hero cName="hero" heroImg="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073" title="Your Journey Your Story" text="Choose Your Favorite Destination." buttonText="Travel Plan" url="/" btnClass="show"/>
      <Destination />
      <Trip />
      <Footer /> {/* Mounted! */}
    </>
  );
}
export default Home;