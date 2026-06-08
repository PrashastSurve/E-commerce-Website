import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact-page">
        <h1>Contact Us</h1>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea
            rows="5"
            placeholder="Enter your message"
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Contact;