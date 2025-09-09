import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <div>
      <Navbar />

      <section className="container py-5">
        <h2 className="text-center mb-4"><b>Contact Us</b></h2>
        <div className="row justify-content-center g-4">

          {/* Form */}
          <div className="col-md-6">
            <div className="p-4 border rounded shadow-sm" style={{ backgroundColor: "#f8f9fa" }}>
              <h5 className="mb-3"><b>Send Us a Message</b></h5>
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Your Name" />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" placeholder="Your Email" />
                </div>
                <div className="mb-3">
                  <textarea className="form-control" rows="4" placeholder="Your Message"></textarea>
                </div>
                <button type="submit" className="btn btn-success w-100">Send Message</button>
              </form>
            </div>
          </div>

          {/* Keep in Touch */}
          <div className="col-md-6 d-flex flex-column align-items-start justify-content-center bg-light">
            <h5 className="mb-3 text-success"><b>Keep in Touch</b></h5>
            <p>Follow us on social media and stay updated with our latest offers!</p>
            <div className="d-flex gap-3 mt-3">
              <a href="https://www.facebook.com/PapaJohns/" target="_blank" rel="noreferrer" className="fs-4 text-success"><i className="fab fa-facebook"></i></a>
              <a href="https://www.instagram.com/papajohns/" target="_blank" rel="noreferrer" className="fs-4 text-success"><i className="fab fa-instagram"></i></a>
              <a href="https://twitter.com/PapaJohns" target="_blank" rel="noreferrer" className="fs-4 text-success"><i className="fab fa-twitter"></i></a>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;