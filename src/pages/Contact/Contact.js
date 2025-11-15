import React, { useRef } from "react";
import Header from "../../components/shared/Header/Header";
import { IoIosMail } from "react-icons/io";
import { FaInstagram, FaFacebookF, FaYoutube, FaTwitter } from "react-icons/fa";
import "./Contact.css";
import FirstToKnow from "../../components/shared/FirstToKnow/FirstToKnow";
import Footer from "../../components/shared/Footer/Footer";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef(); // Përdor useRef për të lidhur formën

  const sendEmail = (e) => {
    e.preventDefault(); // Parandalon rifreskimin e faqes
    emailjs
      .sendForm(
        "service_z4763dn", // Service ID
        "template_4gifmo8", // Template ID
        form.current, // Referenca e formës
        "VJWEhcP0futJ86Y3a" // Public Key
      )
      .then(
        (result) => {
          alert("Message sent successfully!"); // Mesazh suksesi
          form.current.reset(); // Pastron formën pas dërgimit
        },
        (error) => {
          alert("Failed to send message. Please try again later."); // Mesazh gabimi
        }
      );
  };

  return (
    <div className="contact-wrapper">
      <Header />

      <div className="contact-page">
        <div className="contact-header">
          <h1>Contact</h1>
          <p>
            Porttitor in nibh id aliquet quam aliquam aliquet pulvinar integer
            dolor quis elementum, dui cursus nisi, nunc viverra nulla fringilla.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-mail">
            <h2>
              <IoIosMail /> MAIL ME
            </h2>
            <p>mail@example.com</p>
            <p>info@example.com</p>
          </div>

          <div className="contact-form">
            {/* Forma e përditësuar me tag të mbyllur */}
            <form ref={form} onSubmit={sendEmail}>
              <h2>Send a Message</h2>
              <p>
                Ultrices dui maecenas quisque cras dui sed porttitor aliquam
                morbi libero egestas lacus sed.
              </p>
              <input
                type="text"
                placeholder="Full Name"
                name="to_name"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                name="to_email"
                required
              />
              <input
                type="text"
                placeholder="Subject"
                name="to_subject"
                required
              />
              <textarea
                placeholder="Your Message"
                name="message"
                required
              ></textarea>
              <button className="contact-btn" type="submit">
                Send Message
              </button>
            </form>
          </div>

          <div className="contact-icons">
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaYoutube />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>
      <FirstToKnow />
      <Footer />
    </div>
  );
};

export default Contact;
