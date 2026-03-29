import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <main className="page-shell">
      <h1>Contact</h1>
      <p>
        Have a question about product availability or need help with your order?
        Reach out and our team will get back to you shortly.
      </p>

      <section className="contact-details">
        <div>
          <h2>Email</h2>
          <p>support@ShOPhuB.com</p>
        </div>
        <div>
          <h2>Phone</h2>
          <p>+91 98765 43210</p>
        </div>
        <div>
          <h2>Working hours</h2>
          <p>Mon - Fri, 9:00 AM - 6:00 PM IST</p>
        </div>
      </section>
    </main>
  );
};

export default Contact;
