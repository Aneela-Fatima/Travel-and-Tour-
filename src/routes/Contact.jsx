import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ContactForm from "../components/ContactForm"; // Imported here!
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroImg="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?q=80&w=2070"
        title="Contact"
        btnClass="hide"
      />
      <ContactForm /> {/* Injected directly here */}
      <Footer />
    </>
  );
}

export default Contact;