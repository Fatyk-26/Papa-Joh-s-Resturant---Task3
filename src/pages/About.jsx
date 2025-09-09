
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../css/style.css";
import "bootstrap/dist/css/bootstrap.min.css";

const About = () => {
  return (
    <>
      <Navbar />

      {/* First Section */}
      <section className="text-center py-5 bg-light">
        <div className="container">
          <h1 className="section-title"><b>About Papa John's</b></h1>
          <p>
            We know the more you put onto something, the more you get out. So, from the first Papa John's pizza, made in a broom closet in Indiana USA - to now more than 5,000 locations in 45 countries and territories around the world - we've always used better ingredients to make better pizza.
          </p>
        </div>
      </section>

      {/* Story Sections */}
      <section className="story-section py-5">
        <div className="container">
          <h2 className="section-title mb-4"><b>Our Story</b></h2>
          <div className="row g-4">
            {[
              { img: "images/f1.jpg", title: "Humble Beginnings", text: "Started in a small kitchen, our passion for quality pizza grew worldwide." },
              { img: "images/f4.png", title: "Our Mission", text: "Deliver fresh ingredients and love in every slice. Every customer matters." },
              { img: "images/f3.jpg", title: "Global Presence", text: "From one store to thousands worldwide, our pizza reaches every corner." },
              { img: "images/f2.jpg", title: "Customer Focus", text: "Contact-free delivery, fresh ingredients, and service that feels like family." },
            ].map((item, index) => (
              <div className="col-md-3" key={index}>
                <div className="card story-card shadow-sm text-center">
                  <img src={item.img} className="card-img-top" alt={item.title} height="300px" />
                  <div className="card-body story-text">
                    <h5 style={{ color: "#2c742f" }}><b>{item.title}</b></h5>
                    <p>{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="container py-5">
        <h2 className="text-center mb-5"><b>Our Values</b></h2>
        <div className="row g-4 text-center">
          {[
            { icon: "fas fa-briefcase", title: "The Way We Work", text: "Diversity, equality, inclusion and teamwork." },
            { icon: "fas fa-handshake", title: "Do The Right Thing", text: "Integrity, character and community." },
            { icon: "fas fa-users", title: "People First", text: "Customer and team member focus." },
            { icon: "fas fa-lightbulb", title: "Innovate To Win", text: "Think differently and lead change." },
          ].map((item, index) => (
            <div className="col-md-3" key={index}>
              <div className="p-4 border rounded h-100">
                <i className={'${item.icon} fa-3x text-success mb-3'}></i>
                <h5><b>{item.title}</b></h5>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* App Download Section */}
      <section className="container-fluid text-white d-flex align-items-center" style={{ height: "100vh", backgroundColor: "rgb(45, 42, 42)" }}>
        <div className="row w-100 align-items-center">
          <div className="col-md-6 text-center">
            <img src="https://papajohns.sa/images/phones.png" alt="App Preview" style={{ height: "500px", width: "150%", marginLeft: "-280px" }} />
          </div>
          <div className="col-md-6 text-center text-md-start">
            <h2 className="mb-4" style={{ color: "#c6e182" }}><b>Download Our App</b></h2>
            <p className="mb-4">
              Order faster, track your delivery, and earn rewards with our mobile app.<br /> Available now on iOS and Android.
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-md-start">
              <a href="https://apps.apple.com/dz/app/papa-johns-ksa/id1575148917?l=ar" target="_blank" rel="noopener noreferrer">
                <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" style={{ height: "55px" }} />
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.papajohns.android&hl=en" target="_blank" rel="noopener noreferrer">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" style={{ height: "55px" }} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="container py-5">
        <h2 className="text-center mb-4"><b>Why Choose Papa John's?</b></h2>
        <div className="row text-center g-4">
          {[
            { title: "Call Us, Visit Us or Order Online", text: "Can’t wait to experience a Papa John’s restaurant? Visit us and order for dine in. Want to eat at home? No problem. Make an order in our Mobile App." },
            { title: "Ask For Contact-Free Delivery", text: "We can deliver your pizza with zero contact. Pre-pay online and we’ll leave your order at the door and move back so you can collect it." },
            { title: "Over 5,395 Stores Worldwide", text: "Yes, we’re global! Our American-style pizza is enjoyed by customers in Africa, Europe, Asia, North and South America." },
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="p-4 border rounded h-100">
                <h5 className="text-success mb-3"><b>{item.title}</b></h5>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;